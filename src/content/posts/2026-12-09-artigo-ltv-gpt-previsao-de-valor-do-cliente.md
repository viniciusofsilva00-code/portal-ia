---
titulo: "LTV-GPT prevê o valor do cliente dia a dia, em qualquer horizonte, com um só modelo"
data: 2026-12-09T20:15:00-03:00
resumo: "Em vez de estimar o LTV para 30, 90 ou 365 dias com modelos separados, a técnica gera a trajetória diária de gastos do cliente e soma o período que for preciso."
tags:
  - artigos
  - marketing
  - vendas
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.11153
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

O lifetime value (LTV) é quanto um cliente gera ao longo de todo o relacionamento com a empresa, e
é a métrica que decide quanto vale gastar para adquiri-lo. A maioria dos métodos atuais estima o
valor acumulado em horizontes fixos (por exemplo, 30 ou 90 dias), o que exige um modelo ou um
alvo para cada prazo e joga fora a informação de *quando* o cliente gasta.

O trabalho de Hongji Li e coautores propõe o LTV-GPT, que trata o problema como geração: o modelo
prevê a trajetória diária de valor do cliente, no estilo de um modelo de linguagem que gera uma
sequência. Com a trajetória em mãos, dá para calcular o LTV em qualquer horizonte dentro da janela
de previsão.

Para isso funcionar, os autores atacam três problemas. Transformam valores em dinheiro em "tokens"
preservando a ordem, para que errar por muito seja mais punido que errar por pouco. Usam
aprendizado por reforço para lidar com a distribuição típica de gastos, com muitos dias zerados e
poucos clientes que gastam muito. E supervisionam totais por blocos de dias, para não punir o
modelo quando ele acerta o valor mas erra por um ou dois dias a data da compra.

Segundo os autores, em uma base pública e duas bases industriais o LTV-GPT acertou o LTV agregado
e teve o melhor equilíbrio entre precisão por usuário e capacidade de ordenar clientes entre os
métodos avaliados. É um preprint, ainda sem revisão por pares.

## O que muda para o seu negócio

- A ideia aplicável é prever a trajetória de gastos, não só um número final: o mesmo modelo
  responde ao financeiro (12 meses) e à mídia (30 dias).
- Para quem compra mídia, o que importa é ordenar bem os clientes (quem vale mais), e o estudo
  mede isso explicitamente.
- Ainda é pesquisa: antes de adotar, compare com o modelo de LTV que você já usa na sua própria
  base.
