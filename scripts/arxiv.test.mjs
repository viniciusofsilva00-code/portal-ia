import { test } from 'node:test';
import assert from 'node:assert/strict';
import { montarUrlConsulta, parsearAtom, pontuarNegocios, selecionarArtigos, urlCanonicaArxiv } from './arxiv.mjs';

const XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xmlns:arxiv="http://arxiv.org/schemas/atom">
  <title>ArXiv Query</title>
  <entry>
    <id>http://arxiv.org/abs/2612.01234v2</id>
    <published>2026-12-08T17:30:17Z</published>
    <title>Agentic Demand Curves: When Large
      Language Models Become Consumers</title>
    <summary>  We study how LLM shopping agents change pricing &amp; demand for e-commerce firms.
    </summary>
    <author><name>Ana Silva</name></author>
    <author><name>Bob Lee</name></author>
    <arxiv:primary_category term="econ.GN"/>
    <category term="econ.GN"/><category term="cs.AI"/>
  </entry>
  <entry>
    <id>http://arxiv.org/abs/2612.09999v1</id>
    <published>2026-12-01T10:00:00Z</published>
    <title>Pruning sparse transformers</title>
    <summary>A method to prune weights.</summary>
    <author><name>C. D.</name></author>
    <category term="cs.LG"/>
  </entry>
</feed>`;

test('parsearAtom extrai campos e limpa espaços e entidades', () => {
  const [a, b] = parsearAtom(XML);
  assert.equal(a.titulo, 'Agentic Demand Curves: When Large Language Models Become Consumers');
  assert.equal(a.resumo, 'We study how LLM shopping agents change pricing & demand for e-commerce firms.');
  assert.equal(a.url, 'https://arxiv.org/abs/2612.01234');
  assert.equal(a.data, '2026-12-08T17:30:17.000Z');
  assert.deepEqual(a.autores, ['Ana Silva', 'Bob Lee']);
  assert.deepEqual(a.categorias, ['econ.GN', 'cs.AI']);
  assert.equal(b.url, 'https://arxiv.org/abs/2612.09999');
});

test('urlCanonicaArxiv remove versão e normaliza para https', () => {
  assert.equal(urlCanonicaArxiv('http://arxiv.org/abs/2612.01234v3'), 'https://arxiv.org/abs/2612.01234');
  assert.equal(urlCanonicaArxiv('https://arxiv.org/pdf/2612.01234v1'), 'https://arxiv.org/abs/2612.01234');
  assert.equal(urlCanonicaArxiv('https://exemplo.com/x'), 'https://exemplo.com/x');
});

test('pontuarNegocios dá nota maior a temas de negócio e peso dobrado no título', () => {
  const neg = pontuarNegocios({ titulo: 'Customer lifetime value prediction with LLMs', resumo: 'Marketing teams and retail firms.' });
  const tec = pontuarNegocios({ titulo: 'Pruning sparse transformers', resumo: 'A method to prune weights.' });
  assert.ok(neg.nota >= 4, `nota ${neg.nota}`);
  assert.ok(neg.temas.includes('marketing'));
  assert.equal(tec.nota, 0);
  assert.deepEqual(tec.temas, []);
});

test('selecionarArtigos filtra janela, já publicados e nota mínima, ordenando por nota', () => {
  const agora = Date.parse('2026-12-09T10:00:00Z');
  const entradas = [
    { titulo: 'Marketing agents for retail customers', resumo: 'business', url: 'https://arxiv.org/abs/1', data: '2026-12-08T10:00:00Z' },
    { titulo: 'Enterprise adoption', resumo: 'firms and productivity', url: 'https://arxiv.org/abs/2', data: '2026-12-08T09:00:00Z' },
    { titulo: 'Marketing antigo', resumo: 'customer business', url: 'https://arxiv.org/abs/3', data: '2026-11-20T10:00:00Z' },
    { titulo: 'Marketing já publicado', resumo: 'customer business', url: 'https://arxiv.org/abs/4', data: '2026-12-08T10:00:00Z' },
    { titulo: 'Pruning', resumo: 'weights', url: 'https://arxiv.org/abs/5', data: '2026-12-08T10:00:00Z' },
  ];
  const r = selecionarArtigos(entradas, { agora, janelaHoras: 96, jaPublicadas: new Set(['https://arxiv.org/abs/4']), max: 10 });
  assert.deepEqual(r.map((x) => x.url), ['https://arxiv.org/abs/1', 'https://arxiv.org/abs/2']);
  assert.ok(r[0].nota_negocios >= r[1].nota_negocios);
  assert.ok(Array.isArray(r[0].temas));
});

test('selecionarArtigos respeita o máximo', () => {
  const agora = Date.parse('2026-12-09T10:00:00Z');
  const entradas = Array.from({ length: 5 }, (_, i) => ({
    titulo: `Marketing and sales ${i}`, resumo: 'customer business', url: `https://arxiv.org/abs/${i}`, data: '2026-12-08T10:00:00Z',
  }));
  assert.equal(selecionarArtigos(entradas, { agora, janelaHoras: 96, jaPublicadas: new Set(), max: 3 }).length, 3);
});

test('montarUrlConsulta usa a API do arXiv ordenada por submissão', () => {
  const u = new URL(montarUrlConsulta(100));
  assert.equal(u.host, 'export.arxiv.org');
  assert.equal(u.searchParams.get('sortBy'), 'submittedDate');
  assert.equal(u.searchParams.get('max_results'), '100');
  assert.match(u.searchParams.get('search_query'), /cat:cs\.AI/);
  assert.match(u.searchParams.get('search_query'), /abs:marketing/);
});
