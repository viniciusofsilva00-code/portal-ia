---
titulo: "Triagem por IA que concorda demais com o recrutador pode escolher candidatos piores que um sorteio"
data: 2026-12-14T00:55:00-03:00
resumo: "Pesquisadores de Emory e NYU mostram, com 799 mil candidaturas, que treinar o filtro para imitar o avaliador humano pode piorar a seleção final em cerca de 26% dos casos."
tags:
  - artigos
  - trabalho
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.17588
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Muitas empresas usam um funil em duas etapas para contratar, conceder crédito ou escolher fornecedores: um algoritmo faz a pré-seleção e um especialista humano decide entre os finalistas. O jeito habitual de treinar e avaliar esse filtro é medir quanto ele concorda com o especialista. Um preprint publicado no arXiv em 10 de dezembro, ainda sem revisão por pares, mostra que essa lógica tem uma armadilha.

Os autores, Prasanna Parasurama (Goizueta Business School, Emory University) e Panos Ipeirotis (Stern School of Business, NYU), montaram um modelo matemático do funil e provaram que existe um limite: quando a concordância entre filtro e humano passa de certo ponto, a seleção final pode ficar pior do que se a pré-seleção fosse aleatória, mesmo que os dois, isoladamente, acertem bem. A explicação é simples. Se o filtro erra nos mesmos casos que o humano, ele entrega justamente os candidatos fracos que o humano também não vai perceber. Com pré-seleção aleatória, os erros são independentes e o especialista ainda consegue barrar parte deles.

Para testar, eles usaram dados de um fornecedor de software de recrutamento cobrindo oito empresas de tecnologia dos EUA: cerca de 799 mil candidaturas em 3.608 vagas, com as decisões de recrutadores e de gestores. Em 355 vagas reservadas para teste, a probabilidade estimada de o filtro piorar a qualidade dos contratados em relação ao sorteio foi, em média, de 26%, sob premissas conservadoras.

Os autores apontam como causas comuns treinar o filtro com as decisões humanas como alvo, usar as mesmas informações que o avaliador olha e deixar o avaliador se ancorar na nota do algoritmo. Somar ruído à nota não resolve.

## O que muda para o seu negócio

- Não use "concorda com nosso time em X%" como principal métrica de um filtro de candidatos, leads ou crédito; concordância alta pode esconder erros em comum.
- Reserve uma pequena amostra aleatória que passe direto ao avaliador humano e compare os resultados com os do funil filtrado.
- Prefira treinar o filtro com desfechos reais (desempenho, conversão, inadimplência) e com dados diferentes dos que o avaliador já vê.
- O estudo é de contratação em empresas de tecnologia americanas; o mecanismo vale para outros funis, mas a taxa de 26% não se transfere automaticamente.
