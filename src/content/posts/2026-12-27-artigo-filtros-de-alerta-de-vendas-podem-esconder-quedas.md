---
titulo: "Filtros que reduzem alertas de queda de vendas podem esconder problemas reais, e só o cooldown ajudou de forma consistente"
data: 2026-12-27T14:10:00-03:00
resumo: "Preprint testa filtros de alerta sobre séries de vendas do M5: em produtos de baixo volume, um detector CUSUM achou 42,7% das quedas contra no máximo 4,6% dos detectores de um dia."
tags:
  - artigos
  - e-commerce
  - vendas
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.40700
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Quem monitora vendas diárias com alertas automáticos costuma colocar filtros para não receber a mesma notificação várias vezes. Muhammad Awais Akram e Muhammad Sufiyan Aasim, da Bahria University (Paquistão), investigam num preprint (ainda sem revisão por pares) se esses filtros acabam escondendo problemas de verdade.

Os autores usaram 200 séries de vendas diárias de baixo volume e 50 de alto volume da base M5, de varejo, e inseriram falhas artificiais, como quedas, picos e interrupções. Testaram seis detectores, entre eles z-score móvel, SARIMA, faixas Poisson e um CUSUM Poisson, combinados com quatro filtros: volume mínimo, só quedas, bloqueio de alerta na direção oposta e cooldown, que silencia novos alertas por três dias. Para comparar de forma justa, todos foram calibrados para no máximo três alertas a cada 100 dias de monitoramento.

O cooldown foi o único filtro que aumentou a detecção em pelo menos 5 pontos percentuais, com ganho de até 9,6 pontos nas séries de alto volume. Avisar só de quedas piorou a detecção no conjunto geral de falhas, mas ajudou a achar quedas em produtos de baixo volume. O resultado mais forte é sobre os detectores: sem filtro, o CUSUM Poisson identificou 42,7% das quedas em séries de baixo volume, contra no máximo 4,6% dos cinco detectores que olham um dia de cada vez. O CUSUM foi melhor em quedas prolongadas e perdeu a maioria das quedas de um dia só.

Num teste com segmentos do GA4, os limiares calibrados no M5 geraram de 4,3 a 12,9 alertas por 100 dias nos segmentos de baixo volume, contra a meta de 3. Entre Natal e Ano-Novo, que eram 18% dos dias, caíram de 28% a 31,8% dos alertas de queda.

## O que muda para o seu negócio

- Para produtos ou campanhas de baixo volume, um detector acumulado como o CUSUM pega quedas lentas que alertas de um dia não veem.
- Prefira cooldown a filtros mais agressivos se o problema é excesso de notificação.
- Recalibre os limiares nos seus próprios dados. Os do M5 não funcionaram no GA4, principalmente em datas sazonais.
- As falhas do estudo são sintéticas e os dados vêm de uma base só. Use como ponto de partida, não como regra.
