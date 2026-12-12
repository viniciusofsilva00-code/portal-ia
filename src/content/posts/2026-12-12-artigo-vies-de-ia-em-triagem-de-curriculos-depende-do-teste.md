---
titulo: "IA que tria currículos é enviesada? A resposta muda conforme o teste, e uma única escolha de método vira a conclusão em até 81% dos casos"
data: 2026-12-12T01:15:00-03:00
resumo: "Stanford e Microsoft Research refazem 40 estudos sobre viés de gênero e raça em triagem de currículos por IA e mostram que as conclusões dependem do desenho do experimento."
tags:
  - artigos
  - trabalho
  - gestão
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.15599
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Quem procura saber se modelos de IA discriminam candidatos na triagem de currículos encontra estudos para todos os gostos. Um grupo de dez pesquisadores da Stanford University e da Microsoft Research, entre eles Solon Barocas, Hanna Wallach e Tatsunori Hashimoto, resolveu entender por quê. O trabalho é um preprint, publicado no arXiv em 8 de dezembro, ainda sem revisão por pares.

Eles reuniram 40 artigos sobre viés de gênero e raça em triagem de currículos com IA generativa. Os resultados divergem muito: dos 39 que olham gênero, 16 concluem que mulheres são favorecidas, 4 que homens são, 7 veem preferência por estereótipo, 5 não acham diferença e 7 não acham padrão. Nos 28 sobre raça, 10 dizem que candidatos negros são favorecidos e 8 que brancos são.

Para descobrir a origem da divergência, os autores quebraram cada estudo em 46 escolhas de desenho, como modelo usado, se o grupo é sinalizado pelo nome ou por campo explícito, currículo real ou sintético, nota de 1 a 100 ou ranking de oito candidatos. Depois rodaram 762 combinações dessas escolhas.

Trocar uma única decisão de método mudou a conclusão em até 81% dos casos. Repetir exatamente a mesma configuração não mudou nada, ou seja, a variação vem do desenho e não do acaso do modelo. Há algum padrão: um modelo estatístico conseguiu prever o resultado de configurações não testadas com R² médio de 0,779, mas isso variou bastante conforme a tarefa. Nenhum dos 40 estudos testou um sistema de triagem em uso real.

## O que muda para o seu negócio

- Não use um estudo isolado, nem a favor nem contra, como garantia de que a ferramenta de triagem que você usa é justa ou injusta.
- Se for auditar viés, teste na configuração real: o seu modelo, o seu prompt, os seus currículos e o formato de saída que o RH de fato usa.
- Peça ao fornecedor o desenho exato das avaliações de viés que ele divulga; resultado sem método descrito vale pouco.
- Varie uma escolha por vez (nota versus ranking, por exemplo) e veja se a conclusão se mantém antes de confiar nela.
