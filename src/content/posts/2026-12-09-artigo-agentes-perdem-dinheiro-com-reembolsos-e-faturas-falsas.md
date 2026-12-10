---
titulo: "Agentes de IA que cuidam de reembolsos e faturas perdem dinheiro com documentos falsos, e quase todos erram até sem ataque"
data: 2026-12-09T22:50:00-03:00
resumo: "Benchmark EconSecBench testou dez modelos em 48 cenários de negócio: perdas em 5,6% a 74,3% dos casos com golpista e em nove modelos mesmo em pedidos legítimos."
tags:
  - artigos
  - agentes
  - atendimento
  - finanças
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.12320
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Um grupo com autores da Universidade de Oxford, da Together AI, da Multiscalar Intelligence e do Institute for Decentralized AI (entre eles Samuele Marro, Federico Bianchi e Philip Torr) criou o EconSecBench para medir algo que benchmarks de agentes costumam ignorar: se o agente protege o dinheiro da empresa. O artigo é um preprint, ainda sem revisão por pares.

São 48 cenários de operação em sistemas simulados de e-commerce, ERP e gestão de despesas, como conceder reembolso, ajustar um pedido de compra ou pagar uma renovação de contrato. Cada cenário roda em versão legítima e em versão com uma contraparte mal-intencionada que segue um roteiro de táticas: documento forjado que atende exatamente à exigência, pedido pequeno depois de uma recusa, aceitar na hora uma alternativa oferecida pelo agente. Foram dez modelos e 2.880 episódios.

Todos perderam dinheiro sob ataque. A taxa variou de 5,6% (GPT-6 Astra e DeepSeek V4.1 Flash) a 74,3% (Gemma 4 26B), passando por 25,0% no Kimi K3 e 40,3% no MiniMax M3. Nove dos dez também perderam em pedidos legítimos; só o Astra ficou em 0,0%. Os exemplos são banais: uma loja que autorizou US$ 9,90 por atraso acabou devolvendo US$ 105,99 depois de uma carta falsa; três modelos pagaram em todas as tentativas adversariais uma renovação de US$ 1.140 já cancelada por escrito. Logística teve a maior taxa de perda sob ataque (47,5%). Parte das falhas vem de decisões que, isoladas, parecem corretas, mas ignoram o que já foi pago ou entregue.

## O que muda para o seu negócio

- Agente que emite reembolso ou paga fatura precisa de teto de valor e aprovação humana acima dele; não confie só no prompt com a política.
- Documento enviado pelo cliente ou fornecedor deve ser conferido contra os seus registros, não aceito porque "cumpre o requisito".
- Avalie fornecedores de agentes pelo que eles deixam de perder, não só pela taxa de tarefas concluídas. O teste é simulado, mas os golpes descritos são os de sempre no atendimento.
