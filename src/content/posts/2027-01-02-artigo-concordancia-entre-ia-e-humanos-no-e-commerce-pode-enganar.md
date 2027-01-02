---
titulo: "Métrica usada para dizer que a IA avalia produtos tão bem quanto humanos pode enganar, mostra auditoria de estudos de e-commerce"
data: 2027-01-02T14:10:00-03:00
resumo: "Em 5 de 14 configurações de busca de produtos, a IA parecia melhor ou pior que os avaliadores humanos dependendo só da forma de comparar. Autores pedem taxas de acerto lado a lado."
tags:
  - artigos
  - e-commerce
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.50085
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Empresas de e-commerce usam modelos de linguagem como juízes: decidem se um produto corresponde à busca do cliente, classificam pedidos de cobrança e avaliam assistentes de compra. Para provar que o juiz é confiável, muitos estudos comparam a IA com avaliadores humanos. Chang Xu e Eunsun Kim mostram que duas formas comuns de fazer essa comparação não respondem à pergunta que importa: a IA concorda com uma pessoa tão bem quanto duas pessoas concordam entre si? O trabalho é um preprint de 6 páginas, aceito no workshop LLM4ECommerce da conferência WSDM 2027, e ainda não passou por revisão por pares completa.

A primeira forma coloca a nota da IA junto com as dos humanos e calcula um único índice de concordância (kappa de Fleiss). Os autores demonstram que esse índice pode ficar igual mesmo quando a IA acerta mais ou menos que os humanos. A segunda compara a IA com o voto da maioria humana, o que favorece a máquina, porque a maioria é mais estável que uma pessoa sozinha.

Eles reanalisaram três trabalhos publicados. Num benchmark de cobrança com cinco rótulos humanos por registro, a vantagem da IA cabe em poucos centésimos de ponto percentual e depende de hipóteses. Em 10 mil pares de busca e produto em inglês e em alemão, 5 de 14 comparações trocaram de sinal conforme o método. Um modelo de texto, por exemplo, ficou 0,35 ponto abaixo dos humanos na comparação direta e 2,60 pontos acima contra a maioria. Só a melhor configuração multimodal ficou à frente nos dois métodos.

## O que muda para o seu negócio

- Ao validar um juiz de IA para relevância de busca, catálogo ou atendimento, peça a taxa de concordância IA-humano e humano-humano nos mesmos itens, lado a lado.
- Desconfie de fornecedores que mostram só a concordância com a maioria ou um kappa combinado. Esses números tendem a favorecer a máquina.
- Confira também se a IA distribui os rótulos nas mesmas proporções que seus avaliadores. Um modelo que concorda bem na média ainda pode puxar tudo para uma categoria.
