---
titulo: "Agentes de IA entregam o plano de marketing em 99% das vezes, mas o melhor tira 0,23 num teste em que especialistas tiram 0,99"
data: 2026-12-16T17:45:00-03:00
resumo: "CMO-Bench testa 13 sistemas em 160 tarefas reais de campanha digital; o melhor tira 0,23 contra 0,99 de especialistas, e a maior parte dos erros é de julgamento comercial."
tags:
  - artigos
  - marketing
  - agentes
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.22656
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Pesquisadores de Tsinghua, Shanghai Jiao Tong, HKUST, Nanjing University of Aeronautics and Astronautics e da empresa Noumena AI criaram o CMO-Bench, um teste para medir se agentes de IA sabem tomar decisões de marketing digital, e não só produzir arquivos. O trabalho é um preprint, ainda sem revisão por pares.

O benchmark tem 160 tarefas em seis áreas (insights e estratégia, planejamento de mídia, marketing de influência, criação de conteúdo, operação de mídia e mensuração) e nas três fases de uma campanha: antes, durante e depois. As tarefas, as entregas de referência e os critérios de correção foram escritos por profissionais seniores de marketing, a partir de campanhas reais e do programa de certificação em compra e planejamento de mídia do IAB. Cada entrega é avaliada por 3.352 critérios do tipo sim/não, que aceitam caminhos alternativos válidos.

Foram 13 combinações de modelo e ambiente de agente, em 2.080 execuções. Quase tudo passou na checagem de entrega (99,4% produziram os arquivos pedidos), mas as notas ficaram entre 0,1272 (Grok-4.7 no Pi) e 0,2257 (Gemini-4-Carbon no Antigravity). A referência dos especialistas foi 0,9913.

Dos 36.402 critérios não cumpridos, cerca de 91% foram falhas de julgamento comercial: erros quantitativos, como números que não batem entre arquivos e verba fora do orçamento (34%), etapas operacionais esquecidas (33,3%) e falhas de posicionamento estratégico (23,7%). Erros de compliance foram 6,1%, e recusas por excesso de cautela, 3%. O desempenho cai em briefings com várias plataformas e em pastas com 15 arquivos ou mais. Gastar mais não resolveu: o Qwen4-Max fez 0,1792 com cerca de US$ 69, à frente de sistemas que custaram quatro vezes mais.

## O que muda para o seu negócio

- Um plano de mídia bem formatado feito por agente não prova nada: confira se os números fecham entre planilhas e se o orçamento foi respeitado.
- Use agentes para rascunho e operação, com revisão humana obrigatória em alocação de verba e posicionamento.
- Briefings mais enxutos, com menos arquivos e menos plataformas por tarefa, tendem a dar resultados melhores.
- O estudo usa ambientes offline e um padrão de certificação americano; os números absolutos podem variar no seu contexto.
