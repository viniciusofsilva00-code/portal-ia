---
titulo: "Pesquisador da Expedia descreve sistema que transforma 1,6 milhão de conversas comerciais em tabela e evita que o LLM invente números"
data: 2026-12-27T14:10:00-03:00
resumo: "Preprint descreve sistema em produção que extrai objeções, sentimento e tópicos de cada conversa antes da pergunta; 99,2% dos números nas respostas batem com estatísticas calculadas."
tags:
  - artigos
  - gestão
  - vendas
  - atendimento
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.40372
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Anantharaman Janakiraman, da Expedia Group, descreve num preprint (ainda sem revisão por pares) um sistema em produção numa "grande plataforma global de viagens online", sem nomear a empresa. O sistema responde perguntas de negócio sobre conversas entre gerentes de conta e parceiros de hospedagem. A base tinha 1.590.076 conversas em agosto de 2026, com metadados como região, segmento, tipo de propriedade, duração da chamada e oportunidades abertas.

A escolha central é não usar o RAG tradicional, que busca trechos de texto na hora da pergunta. O sistema roda, em lote e com antecedência, análises com formato fixo sobre cada conversa: sentimento, objeções, tópicos, problemas de suporte, oportunidades e uma nota composta, em 17 tipos de análise. O resultado vira colunas numa tabela versionada. Quando alguém pergunta, por exemplo, quais as principais objeções de preço de hotéis de luxo na Ásia-Pacífico depois de uma mudança de taxa, um LLM decide qual análise e quais filtros usar, um motor de dados calcula as estatísticas e outro LLM escreve a resposta a partir desses números.

Em 99 perguntas reais de usuários, o classificador escolheu a análise certa em 93,9% dos casos. Das 3.595 afirmações numéricas nas respostas, 99,2% batiam com estatísticas calculadas pelo motor. No teste de controle, comparando com os dados de outras perguntas, esse número caía para 40,7%. A resposta mediana levou 56 segundos.

O autor lista as limitações. A precisão da extração feita pelo LLM não foi medida, ninguém avaliou se as respostas foram úteis, não houve comparação com outra abordagem, as amostras são pequenas, os rótulos vêm de um único revisor e os dados são de uma empresa só.

## O que muda para o seu negócio

- Se você grava chamadas de vendas ou atendimento, vale testar a extração prévia de campos fixos (objeção, motivo de contato, sentimento) em vez de jogar transcrições num chat. Fica mais barato consultar e mais fácil de auditar.
- Peça que os números das respostas venham de uma consulta calculada, não do texto gerado pelo modelo. É o que sustenta os 99,2% do estudo.
- O que garante a resposta é a qualidade da extração, e o estudo não a mediu. Antes de confiar nos painéis, revise uma amostra à mão.
