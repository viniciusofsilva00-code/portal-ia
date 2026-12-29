---
titulo: "Imagem de anúncio gerada olhando para os produtos concorrentes na mesma busca teve CTR 7,5% maior em teste no JD.com"
data: 2026-12-29T15:20:00-03:00
resumo: "Preprint da Sun Yat-sen e do JD.com gera imagens de anúncio levando em conta os produtos que costumam aparecer ao lado. Em teste A/B de 7 dias, o CTR foi de 8,41% para 9,04%."
tags:
  - artigos
  - marketing
  - e-commerce
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.44931
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Num resultado de busca de marketplace, o anúncio nunca aparece sozinho: ele disputa atenção com os produtos ao lado. Mesmo assim, as ferramentas de geração de imagem para anúncios costumam partir só do produto anunciado. Um grupo de 14 pesquisadores da Sun Yat-sen University e do JD.com, um dos maiores varejistas online da China, propõe considerar essa vizinhança. O preprint (ainda sem revisão por pares) foi aceito na conferência AAAI 2027.

Para cada produto, o sistema reúne os 128 itens que mais apareceram junto com ele nas buscas, o que cobre em média 94,56% dessas coexibições, e estima o peso de cada um. Um modelo de linguagem então planeja quais atributos destacar para diferenciar o produto dos vizinhos, e um modelo de difusão gera a imagem. O treino favorece imagens com maior CTR previsto. Os autores também montaram uma base, a ContextAd, com 14 dias de logs de anúncios do JD.com: cerca de 60 mil produtos, mais de 200 mil imagens, 7 milhões de associações entre produtos e 22 milhões de registros de clique.

No teste A/B de sete dias no JD.com, com 10 mil produtos e mais de 1 milhão de impressões, o CTR foi de 9,04%, contra 8,41% do método de referência sem contexto, uma alta relativa de 7,49%. Dar a lista de concorrentes direto ao GPT-Image rendeu 8,71% (+3,57%). Em avaliação offline, o método foi o melhor em destacar diferenças frente aos vizinhos, embora o GPT-Image tenha ficado à frente em métricas de qualidade estética. Outro achado: modelos multimodais fechados, sem treino específico, acertaram qual imagem teria mais cliques quase no nível do acaso.

## O que muda para o seu negócio

- Antes de criar o criativo, olhe o que aparece ao lado do seu produto na busca e destaque o que o diferencia desses vizinhos, não só o que ele tem de bom.
- Jogar a lista de concorrentes num gerador de imagem genérico já ajudou, mas rendeu cerca de metade do ganho do sistema treinado para isso.
- Não confie num chatbot para prever qual criativo vai ter mais cliques: no estudo, isso ficou perto do acaso. Teste A/B continua necessário.
- O resultado vem de um marketplace chinês e de uma semana de teste. Vale replicar no seu canal antes de generalizar.
