---
titulo: "Agentes de voz que transcrevem antes de decidir quase não percebem emoção e ruído; modelos que ouvem o áudio acertam 70%"
data: 2026-12-20T12:55:00-03:00
resumo: "Benchmark com 570 ligações reais de vendas e qualificação de leads mostra que acurácia sozinha engana: o modelo que mais acerta leva mais de 5 segundos por decisão."
tags:
  - artigos
  - atendimento
  - vendas
  - agentes
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.28106
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Pesquisadores da Tazo Labs e da Bolna montaram o DECIDE, um teste para medir como sistemas de IA tomam decisões durante ligações. O trabalho é um preprint, ainda sem revisão por pares.

A base vem de 570 ligações reais entre agentes de voz e pessoas, gravadas ao longo de 12 meses em cenários de qualificação de leads, recrutamento, indicação e vendas, cerca de 80% em inglês e 20% em hindi. Os autores recortaram trechos de 3 a 25 segundos e fizeram 4.867 perguntas sobre eles: qual a intenção do cliente, para onde encaminhar a conversa, qual ferramenta chamar, se é hora de falar ou esperar, e propriedades da voz, como emoção, número de pessoas falando e ruído.

Foram comparados 25 modelos em dois grupos: os que recebem o áudio direto e os que primeiro transcrevem a fala em texto, a arquitetura mais comum no mercado. Nas perguntas sobre a voz, os modelos de áudio acertaram em média 69,8%, e os de transcrição, 2,1%: o texto simplesmente não carrega essa informação. Nas perguntas sobre o conteúdo da conversa, os dois grupos empataram (63,5% contra 63,2%). Na escolha de ferramenta, ninguém foi bem: 45,4% e 41,4%.

O modelo mais preciso, Gemini 2.5 Flash (77,83%), levou 5,4 segundos por decisão, tempo inviável numa ligação. O primeiro colocado na métrica que combina acurácia, latência e custo foi o modelo da própria Tazo, com 74,34% em 474 ms, o que pede cautela: a base completa é privada e o teste foi feito por quem também tem um dos modelos avaliados.

## O que muda para o seu negócio

- Se o seu agente de voz transcreve tudo antes de decidir, ele não percebe irritação, hesitação ou uma segunda pessoa na linha. Avalie se isso importa no seu fluxo de vendas ou atendimento.
- Escolha de ferramenta (agendar, transferir, consultar) acertou menos da metade das vezes: mantenha confirmação ou fallback humano nesses pontos.
- Ao comparar fornecedores, peça latência e custo junto com a acurácia.
