---
titulo: "20 mil entrevistados sintéticos feitos com LLM reproduzem pesquisa de confiança do consumidor com erro médio de 0,66 ponto, segundo a própria empresa"
data: 2026-12-17T13:56:00-03:00
resumo: "A DeepMimic comparou sua população sintética com a sondagem de julho de 2026 do CIS espanhol; o resultado é bom, mas excluiu as perguntas mais difíceis e foi avaliado pelos próprios autores."
tags:
  - artigos
  - marketing
  - consumidor
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.26238
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Jose Luis Florez e Veronica Lezana, ambos da DeepMimic, testaram se a plataforma da empresa, que cria populações de "entrevistados" baseados em LLM, cada um com uma história de vida gerada, consegue prever o resultado de uma pesquisa real sem ter visto os dados dela. O trabalho é um preprint, ainda sem revisão por pares.

O alvo foi a pesquisa de Confiança do Consumidor de julho de 2026 do Centro de Investigaciones Sociológicas (CIS) da Espanha, estudo 3575. A população sintética, de 20 mil respondentes, foi montada com margens de estatísticas oficiais (sexo, idade, região, situação de trabalho); cada pessoa foi questionada várias vezes, com ordem e redação das perguntas variadas, e as respostas foram agregadas. A comparação cobriu 22 variáveis e 124 categorias de resposta, sobre a situação econômica do domicílio, expectativas e perfil sociodemográfico.

Os números reportados: sobreposição média de 98,1% entre as distribuições, correlação de 0,999 entre as proporções previstas e observadas, erro absoluto médio de 0,66 ponto percentual, 95% das categorias a menos de 2 pontos e a resposta mais frequente acertada nas 22 variáveis. O pior caso foi a comparação da economia do domicílio com seis meses antes: 34,5% de "pior" no sintético contra 29,4% no CIS.

As ressalvas são dos próprios autores: as perguntas sobre economia nacional, emprego, preços e política foram excluídas (a amostra do CIS super-representa em 10 pontos o partido do governo), só 15 das 22 variáveis ficaram dentro do ruído esperado entre duas pesquisas reais, não há comparação com alternativas simples, como a rodada anterior da pesquisa, e os dois autores trabalham na empresa, o que o artigo declara como conflito de interesse. O modelo de linguagem usado não é informado.

## O que muda para o seu negócio

- Painéis sintéticos começam a servir para perguntas estáveis de perfil e hábito, como pré-teste de questionário ou rascunho de hipótese, não como substituto da pesquisa de campo.
- Peça ao fornecedor a comparação com uma linha de base ingênua (a pesquisa do ano anterior, por exemplo). Sem isso, 98% de acerto não diz quanto o LLM acrescenta.
- Desconfie em temas de opinião e política, justamente os que o estudo deixou de fora.
