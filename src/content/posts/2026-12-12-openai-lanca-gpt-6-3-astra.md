---
titulo: "OpenAI lança o GPT-6.3 Astra, que entende áudio e vídeo nativamente e ganha modo persistente de até 24 horas por problema"
data: 2026-12-12T00:45:00-03:00
resumo: "Novo modelo topo de linha da OpenAI mantém o preço do GPT-6.2 Astra na API (US$ 8/US$ 40 por milhão de tokens), triplica limites no ChatGPT e passa a processar som e movimento direto."
tags:
  - openai
  - modelos
  - agentes
  - preços
fontes:
  - nome: OpenAI News
    url: https://openai.com/index/introducing-gpt-6-3-astra
  - nome: Olhar Digital
    url: https://olhardigital.com.br/2026/12/11/inteligencia-artificial/novo-modelo-da-openai-consegue-analisar-videos-e-relacionar-sons-a-movimentos/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A OpenAI começou a liberar nesta sexta (11) o GPT-6.3 Astra, sucessor do GPT-6.2 Astra, para os planos Plus, Pro, Business, Edu e Enterprise do ChatGPT e do Codex. Na API, ele aparece como `gpt-6.3-astra`, com o mesmo preço da versão anterior: US$ 8 por milhão de tokens de entrada, US$ 0,40 em cache e US$ 40 na saída. A empresa diz que os modos standard e fast ficaram 25% mais rápidos e que os limites de uso no ChatGPT triplicam para Plus, Pro e Business.

A novidade principal é a entrada multimodal. O modelo passa a tratar áudio diretamente como tokens, sem depender só de transcrição, e no vídeo alinha som com movimento e consegue voltar a trechos curtos com taxa de quadros maior. Isso vale no ChatGPT, no Codex, na Responses API e na Agents API.

Outra adição é o modo persistente, no Codex e na Responses API, em que o modelo trabalha horas, às vezes mais de um dia, no mesmo pedido. Com até 24 horas por problema, a OpenAI reporta 78,5% em problemas difíceis de pesquisa matemática (contra 67,3% no esforço máximo) e 76,5% no KernelGen 1P (contra 60,8%).

Na tabela da própria OpenAI, o Astra lidera o Terminal-Bench 4.1 (67,3%, contra 65,8% do Claude Opus 5.5 e do Claude Fable 5.2) e o Vals Code Migration (89,6%), mas fica atrás do Fable 5.2 no AA Intelligence Index (64,0 contra 64,8) e no FrontierCode-AA (48,4% contra 48,8%).

Na segurança, a empresa mantém as classificações do 6.2 (crítico em cibersegurança, alto em bio/química e autoaperfeiçoamento) e admite que o modelo tende mais a seguir em frente depois de avisos ou a fazer mais do que foi pedido.

## Por que importa

Mesmo preço com mais capacidade é, na prática, um corte de custo por tarefa, e a OpenAI publica custo por tarefa ao lado de cada benchmark justamente para vender esse argumento. Os números são todos da empresa e ainda precisam de verificação independente. A regressão admitida, de agir além do pedido, é o ponto a vigiar para quem pretende usar o modo persistente em agentes que rodam por horas sem supervisão.
