---
titulo: "Mac de 48 GB rodando modelo local acerta quase tanto quanto Claude e GPT em tarefas curtas, mas é até 45 vezes mais lento em documentos longos"
data: 2026-12-25T14:50:00-03:00
resumo: "Estudo compara três configurações locais num M4 Pro com sete modelos na nuvem em 56 tarefas: 55 de 56 acertos sem custo por requisição, mas 70 a 89 segundos para ler 32 mil tokens."
tags:
  - artigos
  - produtividade
  - finanças
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.39960
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Arman Sarvardin e Adiyet Yerlanuly, da Kazakh-British Technical University, no Cazaquistão, testaram se um computador de consumo serve como assistente de IA privado, sem mandar documentos para terceiros. O trabalho é um preprint, ainda sem revisão por pares.

Eles montaram um servidor local num Mac com chip M4 Pro e 48 GB de memória, usando o framework MLX da Apple e uma API compatível com a da OpenAI, acessível só pela própria máquina. Rodaram três configurações com modelos abertos de 35B parâmetros comprimidos em 4 bits e compararam com sete modelos na nuvem, entre eles Claude Opus 5.5, Sonnet 5.5, Haiku 5.5, GPT-6 Astra, GPT-6 Luna e DeepSeek V4.1 Flash. As 56 tarefas avaliadas cobriam matemática, conhecimento geral, seguir instruções, código, chamadas de ferramenta, extração de dados e busca em documentos longos.

A melhor configuração local acertou 55 de 56, contra 56 de 56 do Claude Opus 5.5 e do GPT-6 Astra. A primeira palavra da resposta saiu mais rápido no Mac (0,19 a 0,35 segundo, contra 0,86 a 2,30 na nuvem), mas a nuvem gerou texto de 1,6 a 6,1 vezes mais rápido. O gargalo é contexto longo: para responder sobre um documento de 32 mil tokens, o Mac levou de 70 a 89 segundos, contra 2,0 a 3,7 na nuvem. As sete rodadas na nuvem custaram US$ 1,81 no total, de US$ 0,003 (DeepSeek) a US$ 0,92 (GPT-6 Astra); o custo local de energia não foi medido.

Os próprios autores alertam que cada tarefa rodou uma vez só, que o teste é fácil para os melhores modelos e que a diferença de uma tarefa está dentro do ruído.

## O que muda para o seu negócio

- Para documentos sensíveis (contratos, dados de clientes) e perguntas curtas, um Mac com bastante memória já é uma opção sem enviar nada para fora.
- Tarefas em lote que podem rodar de madrugada, como triagem de chamados ou extração de notas fiscais, são candidatas naturais a rodar localmente.
- Para análise de relatórios longos, a nuvem ainda é muito mais prática.
- Compare custo real: modelos baratos na nuvem custaram centavos neste teste, então a vantagem local é mais de privacidade do que de economia.
