---
titulo: "Comparar modelos de conversão cedo demais faz o time descartar o melhor, e a culpa é da conversão que ainda não chegou"
data: 2026-12-11T01:04:00-03:00
resumo: "Com dados da Criteo, a avaliação feita um dia depois rejeitou o modelo melhor em todas as 8 janelas; uma regra de decisão simples reduziu o erro de 25% para 2,5%."
tags:
  - artigos
  - marketing
  - e-commerce
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.13650
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Times de mídia e de e-commerce costumam comparar modelos de taxa de conversão com os cliques mais recentes. O problema é que parte dessas conversões ainda não aconteceu: o cliente clicou ontem e pode comprar daqui a uma semana. Zhe Dong mostra, num preprint publicado no arXiv (ainda sem revisão por pares), que esse atraso distorce a comparação de forma sistemática.

Usando dados públicos da Criteo, com conversões acompanhadas por 30 dias, ele comparou uma rede treinada para lidar com conversões atrasadas a um modelo comum. Com todos os dados maduros, a rede foi melhor nas 8 janelas de teste. Avaliada um dia depois de cada janela, porém, foi rejeitada em todas as 8. O motivo: a comparação precoce favorece o modelo que prevê, em média, probabilidades mais baixas para as conversões ainda pendentes.

Duas correções conhecidas (ponderar pela chance de a conversão ainda não ter sido observada e imputar os rótulos que faltam) removem boa parte do viés, mas falham em certas condições dos dados reais, e o erro restante pesa mais com tráfego maior. O autor propõe uma regra simples: só declarar vencedor quando as duas correções concordam e a diferença supera uma margem de segurança. No Criteo com rótulos de 7 dias, a regra errou em 2,5% das comparações, só entre modelos quase empatados, contra 25% da comparação direta. Num histórico de 21 semanas de um e-commerce, nunca errou e decidiu em média 1,4 dia antes da alternativa igualmente segura.

## O que muda para o seu negócio

- Se o seu ciclo de compra tem dias de atraso, desconfie de qualquer comparação de modelo ou campanha feita com dados das últimas 24 horas.
- Peça ao time de dados para mostrar o resultado também depois que a janela de conversão fechar.
- Mudanças fortes na sazonalidade ainda podem enganar a regra, como o próprio autor reconhece.
