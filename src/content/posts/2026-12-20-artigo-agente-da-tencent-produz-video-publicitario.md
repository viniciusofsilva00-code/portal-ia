---
titulo: "Agente da Tencent que monta vídeo publicitário a partir de anúncios de sucesso entrega o primeiro corte em 14,5 minutos e ganha 62% dos votos humanos"
data: 2026-12-20T12:55:00-03:00
resumo: "AdMuse Video usa uma biblioteca de técnicas de marketing e copia a estrutura de anúncios de referência; já rodou 30 mil sessões, mas o estudo não mede vendas nem cliques."
tags:
  - artigos
  - marketing
  - agentes
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.28881
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Uma equipe de 14 pesquisadores da Tencent descreve o AdMuse Video, um agente que recebe informações de um produto, ou um anúncio de referência, e devolve um vídeo publicitário pronto, com roteiro, mídias geradas, narração e cortes. O trabalho é um preprint, ainda sem revisão por pares.

A diferença em relação a agentes de vídeo genéricos é que ele consulta uma biblioteca de "habilidades" de marketing e exemplos editáveis tirados de anúncios reais. Quando recebe um anúncio de referência, quebra o vídeo em cenas, decide como refazer cada parte e remonta a mesma estrutura criativa para o novo produto.

Em 140 tarefas de produção, comparado a um agente genérico usando o mesmo modelo de linguagem, o AdMuse entregou o primeiro vídeo em 14,5 minutos de mediana, contra 37,4 minutos (cerca de 2,6 vezes mais rápido). As notas de 1 a 5, dadas por outro modelo de IA, subiram de 3,45 para 3,71 no geral, com o maior ganho em ritmo e engajamento (3,39 para 3,88). Na replicação de anúncios, 18 avaliadores humanos compararam os vídeos com os de outros sistemas, e o AdMuse levou 62,3% dos votos no confronto direto com o concorrente mais forte.

Os autores relatam 30 mil sessões automatizadas, com vídeos de 65,5 segundos em mediana. Mas o estudo não mede o que interessa ao anunciante: cliques, conversão ou vendas. A maior parte das notas vem de um juiz automático, e a checagem de qualidade registrou problemas de configuração em 30,4% das sessões.

## O que muda para o seu negócio

- "Copiar a estrutura de um anúncio que funcionou" já é um fluxo automatizável; vale testar para gerar variações de criativos em escala.
- Trate como gerador de rascunhos: o estudo não prova que os vídeos vendem mais. Rode A/B contra seus criativos atuais antes de trocar o processo.
- Replicar anúncios de terceiros levanta risco de direitos autorais e de marca; use referências próprias ou licenciadas.
