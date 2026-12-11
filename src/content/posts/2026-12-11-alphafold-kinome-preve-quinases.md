---
titulo: "DeepMind lança o AlphaFold Kinome e libera 150 milhões de previsões de quais quinases marcam cada proteína em seis espécies"
data: 2026-12-11T01:00:00-03:00
resumo: "Baseado no AlphaFold 3, o modelo põe a quinase certa, em geral, entre as 12 primeiras candidatas, contra 33 nas triagens com peptídeos; dados são gratuitos para pesquisa não comercial."
tags:
  - google
  - pesquisa
  - modelos
fontes:
  - nome: Google DeepMind
    url: https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google DeepMind apresentou o AlphaFold Kinome, modelo construído sobre o AlphaFold 3 que prevê qual quinase coloca um grupo fosfato em cada ponto de uma proteína. Essas marcações ligam e desligam proteínas e regulam crescimento, divisão celular e reparo de DNA. Segundo a DeepMind, para mais de 95% dos sítios de fosforilação conhecidos ainda não se sabe qual quinase é a responsável, e descobrir isso em laboratório é lento e caro.

A diferença em relação aos métodos atuais é que o modelo trabalha com a estrutura 3D da quinase, da proteína-alvo inteira e dos cofatores, e não só com fragmentos curtos (peptídeos). Nos testes com sítios humanos fora do treino, contra as 372 quinases de serina/treonina humanas ativas, a quinase correta ficou em geral entre as 12 primeiras previsões, contra as 33 primeiras nas triagens laboratoriais com peptídeos. Isso corta em cerca de dois terços a lista de candidatas a testar. Cada sítio recebe uma nota de confiança, e nos casos mais duvidosos o modelo recomenda não arriscar um palpite. Em levedura de fissão, espécie sem exemplos no treino, a quinase certa ficou na mediana em quarto lugar.

A validação experimental foi feita com o laboratório de Paul Nurse, no Francis Crick Institute: ao desligar a quinase Ark1 em células vivas de levedura, os alvos previstos perderam as marcações em minutos. Mais de 150 milhões de previsões para humano, camundongo, mosca-da-fruta, nematoide e duas leveduras estão no AlphaFold Database, com o EMBL-EBI, de graça para uso não comercial. Há também uma skill no plugin de biologia estrutural do Google Antigravity e um preprint.

## Por que importa

Para quem faz pesquisa em sinalização celular e desenvolvimento de inibidores de quinase, uma das classes mais exploradas em oncologia, reduzir a lista de candidatas antes do experimento economiza tempo e dinheiro. Assim como no AlphaFold original, o valor está no banco de previsões aberto, mais do que no modelo em si. Os resultados ainda são da própria DeepMind e estão em preprint, então a validação independente vai dizer quanto se sustenta.
