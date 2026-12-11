---
titulo: "Quando as duas concorrentes deixam um LLM definir preços, a margem sobe para perto da de monopólio"
data: 2026-12-11T01:02:00-03:00
resumo: "Em duopólios simulados, adotar um agente com Gemini foi o único equilíbrio, e os preços chegaram a 88% da margem de monopólio, contra 35% a 39% sem ele."
tags:
  - artigos
  - vendas
  - e-commerce
  - agentes
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.15329
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Martin Bichler, Philip Hierhager, Kassian Köck e Fabian Pieroth fizeram uma pergunta que qualquer varejista com repricer automático deveria fazer: se a concorrência também adotar um agente de precificação baseado em LLM, o que acontece com os preços? O trabalho é um preprint publicado no arXiv, ainda sem revisão por pares.

Os autores simularam mercados com duas empresas vendendo o mesmo produto e disputando por preço, rodada após rodada. Cada empresa podia escolher entre 12 algoritmos: quatro configurações de agentes com LLM (modelo, prompt de objetivo e formato do histórico) e oito métodos tradicionais ajustados, como repricers baseados em regras. Depois calcularam quais combinações seriam escolhas estáveis para as duas.

O resultado: a configuração com Gemini lendo o histórico período a período só aumenta o lucro de forma relevante quando substitui um repricer simples. Mas, se uma empresa usa, a melhor resposta da outra é usar também, e a adoção pelas duas foi o único equilíbrio do jogo estimado. Com essa opção disponível, os preços chegaram a 88% da margem de monopólio, contra 35% a 39% sem ela. Nas reamostragens, o agente aparece em algum equilíbrio em todas as réplicas, mas esse equilíbrio é o único em só 43% delas.

Os agentes também reagiram a cortes de preço forçados, ainda que de forma fraca, e só os que liam o histórico detalhado. Quando avisados de que o rival era o mesmo modelo, mantiveram o preço de monopólio até a última rodada em 57 de 60 execuções.

## O que muda para o seu negócio

- Se você usa repricer por regras em marketplace, um agente com LLM tende a render mais, principalmente se concorrentes também usam.
- Preços altos e estáveis sem combinação explícita são exatamente o que preocupa órgãos de defesa da concorrência; registre como o agente decide.
- O estudo é de simulação, com produto idêntico e só duas empresas; não espere o mesmo efeito em mercados com muitos vendedores e produtos diferenciados.
