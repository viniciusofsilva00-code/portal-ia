// Funções puras da coleta de artigos do arXiv (aba "Artigos"): consulta à API,
// leitura do Atom e pontuação de relevância para negócios, marketing e gestão.
// Usado por scripts/coletar-artigos.mjs; testado em scripts/arxiv.test.mjs.

const CATEGORIAS = ['cs.AI', 'cs.CL', 'cs.LG', 'cs.CY', 'cs.HC', 'cs.IR', 'cs.MA', 'econ.GN', 'q-fin.GN'];
const TERMOS_CONSULTA = [
  'marketing', 'business', 'enterprise', 'firms', 'customer', 'consumer', 'advertising',
  'e-commerce', 'retail', 'pricing', 'sales', 'productivity', 'workforce', 'organization', 'management',
];

// Tema → expressões. Cada expressão encontrada vale 1 ponto no resumo e 2 no título.
export const TEMAS = {
  marketing: [
    /\bmarketing\b/i, /\badverti[sz]\w*/i, /\bbrands?\b/i, /\bcampaigns?\b/i, /\bpersuasi\w*/i,
    /\bconsumers?\b/i, /\bcustomers?\b/i, /\bchurn\b/i, /\blifetime value\b/i, /\bsegmentation\b/i,
    /\bSEO\b/, /\bgenerative engine optimi[sz]ation\b/i, /\bLLM recommendations?\b/i,
  ],
  vendas_ecommerce: [
    /\be-?commerce\b/i, /\bretail\w*/i, /\bpricing\b/i, /\bsales\b/i, /\bshopping\b/i,
    /\bdemand\b/i, /\bmarketplaces?\b/i, /\bcommerce\b/i, /\bconversion rates?\b/i,
  ],
  gestao_empresas: [
    /\bbusiness\w*/i, /\benterprises?\b/i, /\bfirms?\b/i, /\bcompan(y|ies)\b/i, /\borgani[sz]ational\b/i,
    /\bmanagers?\b/i, /\bmanagement\b/i, /\bstrateg(y|ic)\b/i, /\bdecision[- ]making\b/i, /\bstartups?\b/i,
    /\bSMEs?\b/, /\bROI\b/, /\bcorporate\b/i,
  ],
  trabalho_produtividade: [
    /\bproductivity\b/i, /\bworkforce\b/i, /\blabou?r market\b/i, /\bemployment\b/i, /\bworkers?\b/i,
    /\badoption\b/i, /\bautomation\b/i, /\bjobs?\b/i, /\bwork(place|flows?)\b/i,
  ],
  atendimento: [/\bcustomer (service|support)\b/i, /\bcall cent(er|re)s?\b/i, /\bhelp ?desk\b/i, /\bchatbots?\b/i],
  financas: [/\bfinanc\w*/i, /\baccounting\b/i, /\baudit\w*/i, /\binvoices?\b/i, /\bprocurement\b/i, /\beconom(y|ic|ics)\b/i],
};

export const NOTA_MINIMA = 3;

export function montarUrlConsulta(max = 150) {
  const cats = CATEGORIAS.map((c) => `cat:${c}`).join(' OR ');
  const termos = TERMOS_CONSULTA.map((t) => `abs:${t.includes('-') ? `"${t}"` : t}`).join(' OR ');
  const u = new URL('https://export.arxiv.org/api/query');
  u.searchParams.set('search_query', `(${cats}) AND (${termos})`);
  u.searchParams.set('sortBy', 'submittedDate');
  u.searchParams.set('sortOrder', 'descending');
  u.searchParams.set('max_results', String(max));
  return u.toString();
}

export function urlCanonicaArxiv(u = '') {
  const m = String(u).match(/arxiv\.org\/(?:abs|pdf)\/([^?#\s]+?)(?:v\d+)?(?:\.pdf)?$/i);
  return m ? `https://arxiv.org/abs/${m[1]}` : String(u).trim();
}

function texto(s = '') {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(bloco, nome) {
  const m = bloco.match(new RegExp(`<${nome}[^>]*>([\\s\\S]*?)</${nome}>`));
  return m ? texto(m[1]) : '';
}

export function parsearAtom(xml = '') {
  const entradas = [];
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const b = m[1];
    const quando = Date.parse(tag(b, 'published'));
    entradas.push({
      titulo: tag(b, 'title'),
      resumo: tag(b, 'summary'),
      url: urlCanonicaArxiv(tag(b, 'id')),
      data: Number.isNaN(quando) ? '' : new Date(quando).toISOString(),
      autores: [...b.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>/g)].map((a) => texto(a[1])),
      categorias: [...b.matchAll(/<category[^>]*term="([^"]+)"/g)].map((c) => c[1]),
    });
  }
  return entradas;
}

export function pontuarNegocios({ titulo = '', resumo = '' }) {
  let nota = 0;
  const temas = [];
  for (const [tema, exprs] of Object.entries(TEMAS)) {
    let notaTema = 0;
    for (const re of exprs) {
      if (re.test(titulo)) notaTema += 2;
      else if (re.test(resumo)) notaTema += 1;
    }
    if (notaTema > 0) temas.push(tema);
    nota += notaTema;
  }
  return { nota, temas };
}

export function selecionarArtigos(entradas, { agora = Date.now(), janelaHoras = 96, jaPublicadas = new Set(), max = 25, notaMinima = NOTA_MINIMA } = {}) {
  const limite = agora - janelaHoras * 3600 * 1000;
  const vistos = new Set();
  const out = [];
  for (const e of entradas) {
    const quando = Date.parse(e.data);
    if (Number.isNaN(quando) || quando < limite || quando > agora + 3600_000) continue;
    const url = urlCanonicaArxiv(e.url);
    if (jaPublicadas.has(url) || vistos.has(url)) continue;
    vistos.add(url);
    const { nota, temas } = pontuarNegocios(e);
    if (nota < notaMinima) continue;
    out.push({ ...e, url, nota_negocios: nota, temas });
  }
  out.sort((a, b) => b.nota_negocios - a.nota_negocios || b.data.localeCompare(a.data));
  return out.slice(0, max);
}
