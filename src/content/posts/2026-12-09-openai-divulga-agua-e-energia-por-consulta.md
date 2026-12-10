---
titulo: "OpenAI mede energia e água do ChatGPT e do Codex: mediana de 0,33 Wh por consulta, mas média de 2,9 Wh"
data: 2026-12-09T22:35:00-03:00
resumo: "Estudo com dados de julho cobre pouco mais de um quarto da inferência da empresa e deixa de fora treino, API e fabricação de chips; consumo médio caiu 27% desde março."
tags:
  - openai
  - infraestrutura
  - pesquisa
fontes:
  - nome: OpenAI News
    url: https://openai.com/index/how-much-water-and-electricity-does-ai-use
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A OpenAI publicou nesta quarta-feira (9) estimativas de consumo de eletricidade, água e emissões por consulta ao ChatGPT e ao Codex, com dados de julho de 2026. Uma "consulta" inclui tudo o que o pedido exige, como várias etapas, buscas na web, imagens e áudio, além de resfriamento e equipamento reserva.

Os números, segundo a própria empresa: a mediana é de 0,33 Wh de eletricidade por consulta e a média, 2,9 Wh. A água consumida no data center tem mediana de 0,002 mL e média de 0,97 mL; somando a água usada para gerar a eletricidade, só nos sites dos EUA, a média é de 11 mL. As emissões médias ficam em 1,5 g de CO₂e. A distância entre mediana e média vem de uma fração pequena de tarefas longas, como trabalhos pesados do Codex, que puxa a média para cima do 90º percentil (2,7 Wh). A OpenAI diz que, de março a julho, a energia média por consulta caiu 27% e a água média no data center caiu 49%, sobretudo por melhorias de software.

As ressalvas são da própria empresa. A amostra cobre pouco mais de um quarto da capacidade de inferência; treino, tráfego de API, construção de data centers e fabricação de chips ficam de fora (o pré-treino é estimado à parte em cerca de 2,43 Wh por consulta); água da geração e emissões só foram medidas nos EUA; e, como a OpenAI aluga boa parte da capacidade, o estudo não mostra o impacto em cada comunidade. A empresa promete divulgar o consumo real de água dos data centers que vier a possuir e operar.

O texto passou dos 100 pontos no Hacker News. A OpenAI afirma ser o primeiro estudo do setor a reportar juntas a água do data center e a água da geração de eletricidade.

## Por que importa

São dados de uso real, não estimativas de terceiros, e a diferença entre mediana e média é o ponto central: um chat curto custa quase nada, mas agentes que rodam por muito tempo custam uma ordem de grandeza mais. Como o recorte e a metodologia são da própria OpenAI, os números valem como piso declarado, não como medição independente da pegada total.
