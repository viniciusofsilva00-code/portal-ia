---
titulo: "Sistema brasileiro com modelos abertos extrai dados de contratos com nota igual à de modelos de ponta e custo até 95% menor"
data: 2026-12-24T14:55:00-03:00
resumo: "Em 30 contratos sintéticos em português, o Contrix fez 90,19% contra até 89,81% do Opus 5.5, por US$ 0,20 contra até US$ 4,29; o autor é fundador da empresa e a amostra é pequena."
tags:
  - artigos
  - gestão
  - finanças
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.38005
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Ler contratos e aditivos para preencher prazos, multas, reajustes e valores é trabalho repetitivo que muita empresa quer automatizar. Um preprint publicado no arXiv em 22 de dezembro, ainda sem revisão por pares, compara quanto custa fazer isso com modelos de fronteira e com um sistema especializado. O autor, Wendell dos Santos Souza, é fundador da Atrix Core Tecnologia, que desenvolve o sistema testado, o Contrix.

O teste usa 30 contratos sintéticos em português do Brasil, 20 deles com aditivo, somando 80 páginas em 50 PDFs. Cada sistema precisa extrair 44 campos por caso, como identificação das partes, vigência, rescisão e multas, renovação, reajuste, valores e pagamento, indicando a cláusula de origem. O Contrix, que roda sobre modelos de pesos abertos (não nomeados), foi comparado com Claude Opus 5.5, Claude Sonnet 4.6 e GPT-6.2 Astra.

Na nota ponderada, o Contrix fez 90,19%, contra 89,81% do Opus 5.5, 89,58% do Astra e 89,13% do Sonnet 4.6. O custo estimado para o lote inteiro foi de US$ 0,20, contra US$ 1,88 a US$ 4,29 dos outros, de 89,6% a 95,4% menos.

O próprio autor lista as limitações: a diferença de nota não é estatisticamente significativa, a amostra é pequena e sintética, parte dos casos foi usada para ajustar o sistema, as respostas de referência não foram revisadas por especialistas e o custo não inclui desenvolvimento nem operação. Há ainda conflito de interesse declarado.

## O que muda para o seu negócio

- Para extração estruturada e repetitiva, modelos abertos com um fluxo bem montado podem empatar com os mais caros; vale testar antes de assumir que precisa do topo de linha.
- Monte seu próprio conjunto de teste com contratos reais da empresa: o resultado em 30 contratos sintéticos não garante desempenho em digitalizações ruins ou aditivos sucessivos.
- Trate o estudo como estudo de caso de fornecedor, não como avaliação independente.
