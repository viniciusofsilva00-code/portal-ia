---
titulo: "Nvidia lança o Nemotron 3.5 Decision, modelo de decisão de 8 bilhões de parâmetros com pesos abertos, para concorrer com o Jev"
data: 2026-12-16T17:30:00-03:00
resumo: "Modelo pode ser baixado no Hugging Face e ajustado com dados próprios; Nvidia não divulgou benchmarks e cita SAP, ServiceNow e CrowdStrike como usuárias."
tags:
  - nvidia
  - modelos
  - open source
  - agentes
fontes:
  - nome: TechCrunch
    url: https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/
  - nome: Olhar Digital
    url: https://olhardigital.com.br/2026/12/16/inteligencia-artificial/nvidia-lanca-modelo-de-ia-que-toma-decisoes-sem-precisar-escrever-textos/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Nvidia lançou nesta terça (15) o Nemotron 3.5 Decision, seu primeiro modelo de decisão com pesos abertos. Modelos de decisão são substitutos rápidos e baratos de LLMs para tarefas simples e repetitivas, como estimar a probabilidade de um resultado, e costumam trabalhar junto com agentes. Em vez de gerar texto, devolvem uma probabilidade.

A categoria ganhou forma com o Jev, lançado em setembro pela TypeSafe AI, startup fundada por um ex-pesquisador da OpenAI. Segundo o TechCrunch, o Jev respondia pela maior parte das chamadas a modelos de decisão no AI Gateway da Vercel, e esses modelos eram cerca de um quarto de todas as requisições do gateway em novembro.

O modelo da Nvidia tem 8 bilhões de parâmetros e se diferencia do Jev em três pontos: os pesos estão no Hugging Face, ele pode receber pós-treino com dados do cliente e foi otimizado para rodar em GPUs da própria Nvidia. A empresa sugere usos como checagens de segurança antes de um agente agir e o repasse de decisões de baixa probabilidade a um modelo maior ou a uma pessoa. O modelo pode ser hospedado nas nuvens de Amazon, Google e Microsoft e está no OpenRouter, Baseten e Lambda.

A Nvidia cita como usuárias CrowdStrike, Docusign, Factory, Harvey, SAP, ServiceNow, Thoughtworks e Writer. A empresa não divulgou benchmarks nem a licença exata.

## Por que importa

Modelos de decisão viraram a peça barata do pipeline de agentes: o roteador que decide se a tarefa precisa de um modelo grande ou não. Com pesos abertos e 8B de parâmetros, dá para rodar localmente e ajustar com dados internos, algo que o Jev, fechado, não permite. Sem números publicados, porém, ainda não dá para comparar a qualidade, e a otimização para hardware Nvidia não é neutra.
