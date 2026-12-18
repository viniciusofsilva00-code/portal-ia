---
titulo: "Persona simulada por IA acerta cliques de anúncio de um produto, mas erra 16 vezes mais que uma regra simples ao trocar de produto"
data: 2026-12-18T13:30:00-03:00
resumo: "Estudo coreano com dados reais do Google Ads mostra que simulador de público com LLM funciona no cenário em que foi ajustado e desaba em produtos novos ou com prompt reescrito."
tags:
  - artigos
  - marketing
  - consumidor
  - e-commerce
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.27857
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Usar LLMs como "público sintético" para prever como segmentos de clientes reagem a um anúncio virou prática comum. Um preprint publicado em 17 de dezembro, ainda sem revisão por pares, testa se isso aguenta mudança de cenário. Os autores são Jiwoo Choi, In Ik Lee e Woo Sung Seo, da Dosan International, e Minho Lee e Yun Young Choi, da SolverX, ambas da Coreia do Sul.

Eles usaram resultados reais de campanhas de display no Google Ads para produtos novos (geleia, papinha de bebê e pipoca), com cerca de 750 mil a 1,2 milhão de impressões cada, divididas em cinco segmentos por idade, gênero, filhos e renda. Para cada impressão, o GPT-5-nano, vestindo uma persona, decidia se clicaria ou não. A configuração foi ajustada com a geleia em abril e congelada.

No mesmo produto, quatro meses depois, o simulador foi bem: erro médio 53% menor que a melhor alternativa sem LLM baseada em regras. Mas na papinha o erro foi cerca de 16 vezes o da regra simples (MAPE de 461%), e na pipoca, 1,8 vez o da alternativa sem LLM. Inverter uma única frase de comportamento no prompt ("jovens ignoram mais banners") inverteu a ordem dos segmentos. Reescrever o prompt com o mesmo sentido fez o erro variar de 24,1 a 82,5. Trocar o modelo pelo Gemini 2.5 Flash-Lite levou a uma taxa de clique prevista de 87%, contra 0,37% observada.

Os próprios autores lembram as limitações: uma configuração, dois produtos de teste, cinco personas e rodadas únicas, sem barras de erro.

## O que muda para o seu negócio

- Se usa público sintético para testar criativos, valide contra campanhas reais de **outros** produtos, não só do produto em que calibrou.
- Compare sempre com uma regra simples (média histórica por segmento); no estudo, ela venceu o LLM ao mudar de produto.
- Ordenar segmentos e acertar a taxa de clique são coisas diferentes: o simulador às vezes acertou a ordem e errou feio a escala.
- Trate prompt e modelo como parte do experimento: pequenas mudanças de texto ou de fornecedor mudaram o resultado.
