---
titulo: "Distribuir benefícios de assinatura por engajamento de curto prazo rende 54% menos GMV que um modelo causal, em simulação"
data: 2026-12-26T13:50:00-03:00
resumo: "Preprint propõe alocar exibições de benefícios no e-commerce pelo efeito causal no GMV de 90 dias, e não por cliques; ganho medido em benchmark semissintético."
tags:
  - artigos
  - e-commerce
  - marketing
  - consumidor
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.38114
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Plataformas de e-commerce com programa de assinatura precisam decidir quais benefícios mostrar a cada membro (frete grátis, alerta de reposição, lembrete de carrinho, desconto em combustível, streaming, ofertas exclusivas, cashback) com espaço limitado de exibição. Na prática, a decisão costuma seguir o engajamento de curto prazo, embora o que interessa seja GMV e retenção ao longo de meses.

Keerthi Gopalakrishnan, Yiming Che, Parisa Kaghazgaran, Yokila Arora, Sushant Kumar e Kannan Achan propõem o RC-PTO, publicado como preprint no arXiv (ainda sem revisão por pares). A ideia: estimar, por segmento de cliente, quanto cada dose de uso de um benefício realmente causa de GMV futuro, inclusive quando exposição demais satura ou cansa o cliente, e só então otimizar a distribuição do orçamento. Uma camada extra protege contra o pior cenário, em vez de olhar só a média.

O teste é semissintético: 8 benefícios e 4 segmentos (novos, casuais, regulares e frequentes), com logs simulados e choques na hora de implantar. Com orçamento de 35% do máximo, maximizar engajamento recuperou 54,2% do ganho ideal de GMV de 90 dias, e um modelo de previsão correlacional, 60%. O modelo causal chegou a 83,5%, o que equivale a 54% mais ganho que o engajamento e 39% mais que a previsão correlacional. A camada robusta manteve a média (83,6%) e derrubou a probabilidade de ficar abaixo da meta de 0,56% para 0,20%.

Os próprios autores avisam que os números absolutos "should not be read as production estimates": não houve implantação real, e o próximo passo seria um teste A/B com grupo de controle.

## O que muda para o seu negócio

- Se você decide onde mostrar benefícios ou campanhas pelo CTR, há risco de premiar o que gera clique e não receita. Vale medir o efeito no GMV ou na retenção de 60 a 90 dias.
- Correlação não basta: o cliente mais engajado já compraria de qualquer jeito. Grupos de controle aleatórios (holdout) são o jeito barato de separar causa de coincidência.
- Exposição demais pode ter efeito negativo. Teste doses diferentes por segmento, não só "mostrar ou não mostrar".
- O ganho é de simulação. Trate como hipótese para testar, não como número esperado.
