---
titulo: "Quando o cliente é um agente de IA, a curva de demanda deixa de seguir o preço"
data: 2026-12-09T20:00:00-03:00
resumo: "Estudo trocou 2.058 consumidores reais por agentes de IA numa pesquisa de preços de 40 produtos: os agentes compram mais e reagem ao preço de forma menos racional."
tags:
  - artigos
  - consumidor
  - agentes
  - marketing
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.11150
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Pesquisadores da Universidade de Antuérpia (Manon Reusens, Sofie Goethals, Nathalie Dens e David
Martens) fizeram uma pergunta que interessa a qualquer time de pricing: o que acontece com a
demanda quando quem decide a compra não é mais a pessoa, e sim um agente de IA agindo por ela?

Eles partiram de um estudo de preços real, com 40 produtos da base Twin-2k-500, e substituíram os
2.058 respondentes humanos por agentes baseados em LLMs. Depois compararam as curvas de demanda
dos dois grupos, no agregado e produto a produto. Para organizar o resultado, criaram uma
classificação das curvas em três tipos: **indiferente ao preço**, **não monotônica** (a demanda
sobe e desce conforme o preço muda) e **monotônica** (o comportamento clássico, em que preço maior
significa menos compra).

O achado principal: a demanda "agêntica" difere de forma sistemática da humana. Os agentes têm
**taxa de compra maior** e mostram mais comportamento economicamente irracional, com violações
mais fortes da regra básica de que a demanda cai quando o preço sobe. Os autores também testaram
como variações de prompt e a escolha do modelo mudam o resultado, e simularam um mercado
heterogêneo, com agentes configurados de formas diferentes convivendo.

É um preprint, ainda sem revisão por pares, e baseado em simulação: os agentes respondem a um
questionário de preços, não fazem compras reais em lojas.

## O que muda para o seu negócio

- Se uma parte das suas vendas passar a vir de agentes de compra, testes de preço feitos só com
  humanos podem não valer para esse canal. Vale separar o tráfego de agentes nas métricas assim
  que ele aparecer.
- A sensibilidade ao preço do agente depende do prompt e do modelo que o cliente usa, ou seja, de
  coisas que você não controla. Descrição de produto clara e estruturada tende a pesar mais.
- Pesquisas de mercado "sintéticas", com IA no lugar de respondentes, ganham mais um alerta: as
  curvas de demanda saem diferentes das humanas.
