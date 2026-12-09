---
titulo: "Existe uma marca \"padrão\" na resposta do chatbot? Depende muito de como se pergunta"
data: 2026-12-09T20:05:00-03:00
resumo: "Estudo com perguntas reais de consumidores mostra que a marca citada primeiro pela IA muda conforme a frase, o contexto e o modelo; não há um vencedor universal por categoria."
tags:
  - artigos
  - marketing
  - consumidor
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.11509
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Quando se pede a um modelo de linguagem um número "aleatório" entre 1 e 20, ele costuma responder
17. Benjamin Tannenbaum partiu dessa curiosidade para uma pergunta de marketing: existe um
equivalente para marcas? Ou seja, cada categoria de produto tem uma marca que a IA sempre cita
primeiro?

O estudo tem três partes. Num piloto com a interface de consumidor, o autor repetiu perguntas reais
de usuários, entre elas quatro sobre perfume masculino. Nas duas formulações mais amplas, a Chanel
apareceu em primeiro lugar em 100% das respostas; em "perfume para um encontro" quem liderou foi
Yves Saint Laurent, e em "perfume para o verão na faculdade", Versace. Nas perguntas de
continuação, a primeira marca se manteve, mas o resto do top 3 mudou bastante.

Para medir em escala, ele analisou 796 respostas de monitoramento a quatro prompts, em três
versões de modelo. A marca mais frequente ficou com mediana de só 33,3% das respostas, e apenas
25% das combinações de prompt e modelo passaram de 50%. A concordância sobre a primeira marca caiu
de 20,8% (mesmo prompt, mesmo modelo) para 9,6% entre modelos diferentes e 2,4% entre prompts
diferentes no mesmo modelo.

A conclusão do autor é que as associações dependem da frase, do contexto e do modelo, e não existe
um "vencedor da categoria". Ele mesmo ressalta que busca, personalização e versão do modelo não
foram controladas no piloto, então não dá para afirmar viés injusto nem atribuir o resultado aos
dados de treino. É um preprint, ainda sem revisão por pares.

## O que muda para o seu negócio

- Monitorar "como a IA fala da minha marca" com um único prompt engana. Use várias formulações,
  ligadas a ocasiões de uso (encontro, verão, presente), e mais de um modelo.
- Ocasiões e contextos específicos parecem ter líderes próprios: é ali que uma marca menor pode
  disputar espaço nas respostas.
- Repita a medição ao longo do tempo: a marca líder só se manteve igual nas duas metades do período
  em 58,3% dos casos.
