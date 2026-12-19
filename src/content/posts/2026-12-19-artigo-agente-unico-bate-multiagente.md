---
titulo: "Com modelos atuais, um agente único bem ajustado empata ou vence sistemas multiagente e sai até três vezes mais barato"
data: 2026-12-19T12:45:00-03:00
resumo: "Comparação controlada de Cambridge e Google Cloud em automação de negócios, código e pesquisa: multiagente só ganhou com modelos mais antigos e em um caso no Gemini 3.8 Flash."
tags:
  - artigos
  - agentes
  - produtividade
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.28759
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Vale a pena montar um time de agentes, com coordenador e subagentes especializados, ou é melhor caprichar num agente só? Pesquisadores da University of Cambridge e do Google Cloud AI Research (Max Ruiz Luyten, Rahul Duggal, Tomas Pfister, Mihaela van der Schaar e Jinsung Yoon) testaram isso em um preprint, ainda sem revisão por pares.

O método foi dar o mesmo orçamento de computação aos dois lados. Otimizadores automáticos geraram e ajustaram agentes únicos e sistemas multiagente, escolhidos numa base de validação e medidos depois em tarefas separadas. As tarefas incluíram automação de negócios (AutomationBench), correção de código (SWE-bench Lite) e pesquisa ampla na web (WideSearch), com Claude Sonnet 4.6 e 5, Gemini 3.8 Flash e Qwen3-235B.

Nos modelos mais novos, o agente único empatou ou venceu todos os multiagentes, com custo até três vezes menor e latência mediana até três vezes menor. Na automação de negócios com Sonnet 5, o agente único fez 37,5% contra 33,2%. No WideSearch, 49,5% a US$ 3,14 por tarefa, contra 43,9% a US$ 8,94 do multiagente otimizado. Quando o otimizador podia montar qualquer um dos dois, quase sempre devolvia um agente único.

As exceções existem. Com Gemini 3.8 Flash na automação de negócios, o multiagente venceu por 56,0% a 47,2%. E em modelos mais fracos ou antigos, subagentes com contexto limpo ajudaram a contornar paradas precoces em tarefas longas. A recomendação dos autores é otimizar primeiro um agente único e só adicionar agentes quando uma comparação controlada mostrar ganho.

## O que muda para o seu negócio

- Antes de contratar ou montar uma arquitetura com vários agentes, peça uma comparação com um agente único bem ajustado, com o mesmo orçamento.
- Meça custo por tarefa e tempo de resposta, não só a taxa de acerto: foi aí que a diferença apareceu mais.
- O resultado depende do modelo. Ao trocar de fornecedor ou de versão, refaça o teste em vez de herdar a arquitetura antiga.
- O estudo usa benchmarks, não operações reais de uma empresa; trate como ponto de partida para o seu próprio teste.
