---
titulo: "Agentes de IA no escritório acertam as ferramentas e erram com os colegas: o melhor resolveu só 38,7% das tarefas"
data: 2026-12-11T01:03:00-03:00
resumo: "Benchmark com uma administradora de imóveis simulada mostra que agentes não perguntam, não esperam resposta e não avisam o que fizeram."
tags:
  - artigos
  - agentes
  - produtividade
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.15271
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

A maior parte dos benchmarks de agentes mede se o modelo sabe usar as ferramentas. O Cooperation Bench, descrito num preprint publicado no arXiv (ainda sem revisão por pares) por um grupo de 29 autores, mede outra coisa: se o agente consegue trabalhar com outras pessoas. O conjunto de dados está publicado no Hugging Face sob a conta da Scale AI.

O cenário é uma administradora de imóveis simulada, com 11 serviços de escritório e 287 ferramentas. O agente assume as contas de um funcionário ausente e precisa terminar 75 tarefas (25 públicas e 50 privadas). Os colegas são simulados, levam alguns minutos para responder, e o tempo corre em velocidade real, com mensagens novas chegando no meio do trabalho. As execuções são longas: mediana de 217 chamadas de ferramenta, e a mais longa passou de 5.500.

Foram testados 22 modelos de 12 fornecedores, com três execuções por tarefa. O melhor resolveu de forma consistente apenas 38,7% das tarefas. Os autores agrupam as falhas em três tipos: o agente não pergunta, não espera a resposta ou não informa o que fez. Não perguntar foi a falha mais comum em 69 das 75 tarefas. Os dois primeiros colocados ficaram quase empatados, mas erram de jeitos diferentes: o Claude Fable 5.2 deixa mais de perguntar, e o GPT-6.2 Astra deixa mais de avisar.

## O que muda para o seu negócio

- Ao testar um agente para trabalho de back-office, inclua situações em que ele precisa consultar alguém; acertar a ferramenta não basta.
- Defina por escrito quando o agente deve parar e perguntar, e quem deve ser avisado ao final de cada tarefa.
- Escolha de modelo também é escolha de tipo de falha: um que não pergunta pede revisão antes da ação; um que não avisa pede trilha de auditoria.
- É uma empresa simulada com colegas simulados; o número absoluto vale menos do que o padrão de erro.
