---
titulo: "Agente de IA para varejo com inferência causal acha efeito de remarcação de preço que não sobrevive à checagem, e o juiz automático não percebe bugs"
data: 2026-12-12T01:20:00-03:00
resumo: "Estudo com dados de 45 lojas mostra que um agente pode dar recomendações de desconto que parecem sólidas, mas mudam conforme o método, e que notas de LLM-as-judge não pegaram erros reais."
tags:
  - artigos
  - vendas
  - agentes
  - e-commerce
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.15411
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Agentes de IA conectados a dados de negócio costumam responder com previsão, mas a pergunta do gerente geralmente é outra: "qual alavanca eu puxo e quanto?". Sourish Dey, da área de machine learning da SumUp, descreve num preprint publicado no arXiv em 9 de dezembro, ainda sem revisão por pares, um agente conversacional que usa inferência causal para responder esse tipo de pergunta e devolve a recomendação com o grau de confiança.

O teste foi feito com uma base pública de varejo derivada de uma competição do Kaggle de 2014 sobre vendas do Walmart: 421.570 linhas, 45 lojas e 81 departamentos. O foco foram duas alavancas de remarcação (markdowns). A primeira estimativa parecia boa: cerca de US$ 1.665 por semana de efeito médio para uma e US$ 3.068 para a outra, ambas estatisticamente significativas.

Só que nenhuma resistiu às checagens. Uma falhou num teste de efeitos fixos, que deu efeito próximo de zero (cerca de -US$ 113). A outra passou nesse teste, mas um estimador alternativo também a colocou indistinguível de zero. A conclusão do autor é que o resultado depende da especificação do modelo, não que exista um efeito validado.

O segundo achado incomoda quem usa LLM para avaliar LLM: as notas de "groundedness" dadas por um modelo juiz não mudaram com dois bugs reais nas ferramentas do agente. O agente usava o gpt-4o-mini e o juiz foi trocado depois pelo gpt-4o.

## O que muda para o seu negócio

- Desconfie de agente de BI que responde "aumente o desconto em X" com um número exato; peça a faixa de incerteza e checagens alternativas.
- Não use nota de LLM-as-judge como única garantia de qualidade; ela não detectou bugs reais aqui.
- Mantenha alguém da área na decisão final e um fluxo de aprovação antes de ligar qualquer recomendação ao sistema de preços.
- É um estudo de um só autor, com uma base pública; serve como alerta de método, não como prova sobre o efeito de descontos.
