---
titulo: "JD.com usa um LLM para simular como anunciantes reagiriam a um reembolso e mais que dobra a precisão em achar quem só aumenta a verba com incentivo"
data: 2026-12-13T01:18:00-03:00
resumo: "Com 1,07 milhão de registros, o método CUPA superou modelos tradicionais de uplift em até 137%, mas todos os testes são offline e não há resultado de receita em produção."
tags:
  - artigos
  - marketing
  - vendas
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.16098
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Dar desconto ou bônus para quem compraria de qualquer jeito é dinheiro jogado fora. Os modelos de uplift tentam resolver isso estimando quem muda de comportamento por causa do incentivo. Um preprint publicado no arXiv em 10 de dezembro, ainda sem revisão por pares, aplica a ideia num caso menos estudado: incentivos para anunciantes, não para consumidores. Os autores são da JD.com e da Jilin University.

A plataforma de anúncios manda um pop-up sugerindo que o anunciante aumente o orçamento e oferece um reembolso condicionado ao gasto. O difícil é que só 4,56% adotam a sugestão, e nunca se sabe o que o mesmo anunciante teria feito sem a oferta.

O método, chamado CUPA, usa um LLM (Qwen3-8B, rodando offline) como simulador. Para cada anunciante, o modelo recebe o mesmo perfil (histórico de orçamento, gasto, cliques, lances, adoção anterior) em dois cenários, com e sem reembolso, e estima a chance de adoção em 24 horas. A diferença vira um palpite inicial de efeito, que depois é corrigido com técnicas estatísticas que usam o que de fato aconteceu.

Em 1.074.601 registros reais, o CUPA mais que dobrou a métrica principal de ordenação (AUUC de 0,1485 contra 0,0627 do melhor concorrente, um Causal Forest, ou +136,8%). Entre os 10% de anunciantes mais bem ranqueados, o ganho foi de 91,2%. Os autores admitem limites: não houve teste A/B, não há números de receita ou custo do reembolso em produção, o incentivo era só sim ou não e o LLM pode ter vieses que ordenem mal alguns grupos.

## O que muda para o seu negócio

- Se você distribui cupons, cashback ou bônus a clientes ou parceiros, vale medir o efeito incremental, não a taxa de resgate.
- Usar um LLM para "imaginar" a reação do cliente com e sem oferta é uma ideia testável, desde que o resultado seja corrigido com dados reais.
- Antes de adotar, rode um teste A/B próprio: o estudo não mostra ganho de receita em produção.
