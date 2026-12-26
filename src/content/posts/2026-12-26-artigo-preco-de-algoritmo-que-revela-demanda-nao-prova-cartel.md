---
titulo: "Algoritmo de preço que copia o sinal do rival não prova cartel, mostra simulação com agentes que não conseguem conspirar"
data: 2026-12-26T13:50:00-03:00
resumo: "Preprint mostra que agentes de precificação míopes deixam os mesmos rastros que se atribuem a conluio algorítmico; autores pedem controles mais rígidos nos testes antitruste."
tags:
  - artigos
  - vendas
  - e-commerce
  - consumidor
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.37828
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Precificação dinâmica por algoritmo é comum no varejo online, e reguladores discutem quando ela vira conluio. Um dos argumentos usados: se o preço de um concorrente "vaza" informação sobre a demanda e o rival passa a reagir a isso, os algoritmos estariam se coordenando por sinais. Outro teste comum é embaralhar a informação e ver se o lucro cai.

Rohan Pandey e Shree Murthy, pesquisadores independentes, testaram esse raciocínio num preprint no arXiv (ainda sem revisão por pares). Eles simularam um mercado com duas empresas, cada uma com um agente de aprendizado por reforço definindo preços, em que só uma recebe um sinal ruidoso sobre a demanda. O pulo do gato é o grupo de controle: "gêmeos" com agentes que só ligam para o lucro imediato e, por construção, não conseguem sustentar conluio.

O resultado é que os gêmeos deixam os mesmos rastros, e até mais. O preço da empresa sem informação carrega 0,78 nats de informação sobre a demanda nos gêmeos contra 0,45 nos agentes pacientes, e os gêmeos ganham abaixo do nível competitivo (índice de conluio médio de -0,13). Trocar só o preço do rival visto pelo agente muda o índice de conluio em cerca de 0,02 ou menos. A vantagem de lucro da informação de um lado só caiu de 0,29 para 0,04 quando repetida com novas sementes.

Os autores reconhecem limites: um único tipo de demanda, duas empresas, uma família de algoritmos, treino não totalmente convergido e grande variação entre execuções.

## O que muda para o seu negócio

- Para quem usa precificação automática, o estudo indica que reagir ao preço do concorrente não é, por si, sinal de conluio, mas é uma simulação, não jurisprudência.
- Documente as regras e os dados que alimentam seu algoritmo de preço. Se houver questionamento, mostrar que ele responde a demanda e custos ajuda.
- Os autores alertam que dados privados não foram provados inofensivos: o efeito durante o aprendizado segue em aberto. Cuidado com ferramentas de preço compartilhadas entre concorrentes.
