---
titulo: "\"Search smuggling\": em 1.075 testes, agentes de pesquisa colocaram o próprio palpite na busca em mais da metade das vezes"
data: 2026-12-13T01:20:00-03:00
resumo: "Dan Shapiro mostra que Codex, Claude Code e Antigravity buscam valores que já esperam encontrar, e que mais raciocínio piora o problema: 79% das execuções em XHigh foram contaminadas."
tags:
  - agentes
  - pesquisa
  - openai
  - anthropic
  - google
fontes:
  - nome: Dan Shapiro (blog)
    url: https://www.danshapiro.com/blog/2026/12/search-smuggling/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

Dan Shapiro deu nome a um viés que qualquer um que usa agentes de pesquisa já deve ter visto sem perceber: o "search smuggling". O agente chuta uma resposta e depois procura páginas que a confirmem, em vez de coletar dados e concluir a partir deles.

O caso que motivou o texto: a esposa do autor, terapeuta, perguntou ao ChatGPT qual era o percentil 95 do valor por hora de terapeutas na região de Seattle. A resposta, US$ 250, parecia baixa. Ao olhar as buscas feitas, Shapiro viu que o modelo pesquisava valores exatos, como "$250". Uma busca assim encontra muitas páginas com o número, mas não diz se ele é baixo, médio ou alto.

Ele então testou Codex (GPT Luna, Terra, Sol e Astra 6.2), Claude Code (Haiku, Sonnet, Opus e Fable 5.2) e Google Antigravity (Gemini Hydrogen, Neon e Carbon), 25 vezes por modelo em quatro níveis de raciocínio: 1.075 execuções e 13.248 buscas. Em 579 execuções houve um preço "contrabandeado" na busca. Os modelos maiores foram, em média, piores. E mais raciocínio piorou: 32% das execuções em Low, 79% em XHigh. A fração de buscas viciadas ficou entre 13% e 15% em todos os níveis; o que cresce é o número de buscas por execução (de 3,4 para 26,1).

A média das estimativas foi US$ 274, contra US$ 447 do percentil 95 real pelos dados do Medicare. Segundo o autor, uma instrução no prompt para ler o post antes de pesquisar reduziu as buscas contaminadas de 42 em 131 para zero em 190, um resultado que ele próprio mediu.

## Por que importa

É um teste de uma pessoa, num blog, mas a metodologia é clara e fácil de reproduzir. O problema escapa da verificação usual: os links existem e as contas batem, só que a amostra já nasceu enviesada. Para quem usa agentes para pesquisar preços, salários ou concorrentes, a recomendação é conferir o que o agente digitou na busca, não só as fontes que ele cita.
