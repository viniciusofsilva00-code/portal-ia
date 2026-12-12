---
titulo: "DeepMind mostra dois modelos que redirecionam energia na rede de transmissão e cortam sobrecargas em até 31% em simulação"
data: 2026-12-12T01:00:00-03:00
resumo: "CANOS-PST e CANOS-Switch controlam transformadores defasadores e chaves de subestação em milissegundos; resultados vêm de redes sintéticas e ainda não estão em operação."
tags:
  - google
  - pesquisa
  - infraestrutura
fontes:
  - nome: Google DeepMind
    url: https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google DeepMind apresentou em 11 de dezembro dois modelos de machine learning para aliviar congestionamento em linhas de transmissão: o CANOS-PST, que controla transformadores defasadores (que ajustam quanto de energia passa por cada linha), e o CANOS-Switch, que abre e fecha chaves em subestações para mudar a topologia da rede.

O problema atacado é conhecido: muitas vezes há geração suficiente, mas não há capacidade de transmissão para levar a energia aonde ela é consumida. A saída usual é mudar o despacho das usinas, o que custa caro. O post cita custos de congestionamento acima de US$ 17 bilhões nos EUA em 2025 e estimativa de 8,9 bilhões de euros na Europa em 2024. Otimizadores tradicionais de redirecionamento existem, mas são lentos demais para uso prático.

Os dois modelos combinam uma graph neural network com um resolvedor diferenciável de fluxo de potência, para que as saídas respeitem a física da rede. Segundo a DeepMind, em redes sintéticas baseadas em dados de transmissão dos EUA e da competição ARPA-E Grid Optimization, o CANOS-PST cortou 31% das sobrecargas numa rede com mais de mil subestações e 29 transformadores, empatando com um otimizador tradicional, mas de duas a três ordens de grandeza mais rápido. O CANOS-Switch reduziu sobrecargas em 21% com 15 chaves, contra 10% de um solver aproximado rápido e 20% de um otimizador preciso e lento.

A própria DeepMind diz que falta muito para uso real: os modelos não estão em operação, nenhum operador parceiro é citado e não há anúncio de liberação de código. Os dois trabalhos estão descritos em preprints no arXiv.

## Por que importa

Resolver em milissegundos o que hoje leva tempo demais para entrar no ciclo de operação é o tipo de ganho que muda o que o operador consegue fazer no dia a dia. A expansão de data centers de IA está pressionando justamente a transmissão, então o tema vai além da pesquisa acadêmica. Mas por enquanto são resultados de simulação; a validação com operadores de verdade é que vai dizer se a ideia se sustenta.
