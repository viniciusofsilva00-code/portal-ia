// Etapa 1b da rotina diária: busca na API do arXiv artigos de IA ligados a negócios,
// marketing e gestão, pontua a relevância e grava tmp/artigos.json para a curadoria.
// Falha aqui não interrompe a rotina: grava lista vazia e registra em tmp/falhas.json.
//
// Variáveis de ambiente:
//   JANELA_ARTIGOS_HORAS  janela de submissão (padrão 96: cobre o fim de semana do arXiv)
//   MAX_ARTIGOS           máximo de candidatos gravados (padrão 25)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { montarUrlConsulta, parsearAtom, selecionarArtigos, urlCanonicaArxiv } from './arxiv.mjs';

const JANELA = Number(process.env.JANELA_ARTIGOS_HORAS || 96);
const MAX = Number(process.env.MAX_ARTIGOS || 25);
const UA = 'Mozilla/5.0 (compatible; PortalIA/1.0; +https://github.com/viniciusofsilva00-code/portal-ia)';

async function lerJson(caminho, padrao) {
  try {
    return JSON.parse(await readFile(caminho, 'utf8'));
  } catch {
    return padrao;
  }
}

async function baixar(url) {
  let erro;
  for (let t = 1; t <= 3; t++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(40_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.text();
    } catch (e) {
      erro = e;
      // A API do arXiv pede pelo menos 3 s entre requisições.
      if (t < 3) await new Promise((res) => setTimeout(res, 5000));
    }
  }
  throw erro;
}

async function main() {
  await mkdir('tmp', { recursive: true });
  const publicados = await lerJson('data/publicados.json', { itens: [] });
  const jaPublicadas = new Set(
    (publicados.itens || []).flatMap((i) => [i.url, ...(i.urls || [])]).filter(Boolean).map(urlCanonicaArxiv),
  );

  let candidatos = [];
  let erro = null;
  try {
    const xml = await baixar(montarUrlConsulta(500));
    const entradas = parsearAtom(xml);
    candidatos = selecionarArtigos(entradas, { janelaHoras: JANELA, jaPublicadas, max: MAX });
    console.log(`arXiv: ${entradas.length} artigos lidos, ${candidatos.length} candidatos de negócios (janela ${JANELA}h)`);
    for (const c of candidatos.slice(0, 10)) console.log(`  [${c.nota_negocios}] ${c.titulo}`);
  } catch (e) {
    erro = String(e?.cause?.code || e?.message || e);
    console.log(`✗ arXiv (artigos): ${erro}`);
  }

  await writeFile(
    'tmp/artigos.json',
    JSON.stringify({ gerado_em: new Date().toISOString(), janela_horas: JANELA, total: candidatos.length, candidatos }, null, 2),
  );
  if (erro) {
    const falhas = await lerJson('tmp/falhas.json', []);
    falhas.push({ fonte: 'arXiv (artigos de negócios)', url: 'https://export.arxiv.org/api/query', erro });
    await writeFile('tmp/falhas.json', JSON.stringify(falhas, null, 2));
  }
  if (process.env.GITHUB_OUTPUT) {
    await writeFile(process.env.GITHUB_OUTPUT, `artigos=${candidatos.length}\n`, { flag: 'a' });
  }
}

main().catch(async (e) => {
  console.error(e);
  // Garante o arquivo para a curadoria mesmo se algo inesperado quebrar.
  await mkdir('tmp', { recursive: true }).catch(() => {});
  await writeFile('tmp/artigos.json', JSON.stringify({ total: 0, candidatos: [], erro: String(e?.message || e) })).catch(() => {});
  process.exit(1);
});
