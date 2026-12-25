---
titulo: "Licença de código que exclui o Claude ainda pesa pouco nas compras das empresas, mas pode mudar o jogo se entrar nos scanners de compliance"
data: 2026-12-25T15:47:00-03:00
resumo: "Estudo mede a adoção da MIT + NO CLAUDE: 24,7 mil arquivos citam a licença, mas só 32 pacotes publicados; o risco para clientes do Claude vem da padronização em políticas internas."
tags:
  - artigos
  - gestão
  - finanças
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.40448
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Genliang Zhu e Chu Wang (Accentrust e Georgia Tech/UIUC), Ziyuan Wang (Duke) e Xiaobo Chen (UMass Amherst) analisaram a MIT + NO CLAUDE (MITNC-1.0), licença lançada dias atrás como resposta ao bloqueio de pesquisa em pré-treino anunciado pela Anthropic. É um preprint, ainda sem revisão por pares, e os autores declaram não ter financiamento nem conflito de interesse.

A licença é a MIT comum, exceto por uma cláusula que nega permissão à Anthropic, às suas afiliadas e aos sistemas que ela opera, como Claude, Claude Code e os crawlers da empresa, inclusive para treinar pesos ou montar benchmarks a partir do código. Usuários independentes continuam liberados, mas a menção ao Claude Code deixa dúvida sobre quem programa com a ferramenta. Por excluir alguém pelo nome, a licença não é open source pela definição da OSI e é incompatível com GPLv3.

Os autores compararam o texto com nove licenças restritivas anteriores, quatro políticas de compras (Google, GitLab, Snowflake e Digital Public Goods) e dados do GitHub coletados em 23 de dezembro. O repositório tinha cerca de 23,4 mil estrelas e 24.736 arquivos citavam a licença, mas só 32 pacotes publicados no npm, PyPI e crates.io a declaravam na versão mais recente, o maior com perto de 3.800 downloads semanais. Dos repositórios analisados, 823 de 893 já existiam antes da licença: a adoção vem de projetos pequenos que trocaram de licença.

Num modelo de custo ilustrativo, com 20 componentes por fluxo de trabalho, manter duas rotas de fornecedor passa a compensar quando cerca de 2% dos componentes carregam a licença e são tratados como restrição, e trocar de fornecedor, em torno de 8%. A conclusão é que o efeito tende a ser limitado enquanto a licença for rara e só cresceria se fosse padronizada em scanners e políticas internas.

## O que muda para o seu negócio

- Se o time usa Claude Code, vale rodar um inventário de licenças das dependências e configurar regras de bloqueio para pastas com código MITNC.
- A rota de contratação importa: Claude via AWS Bedrock, Google Cloud ou Microsoft Foundry muda quem opera o modelo, e os autores tratam isso como questão em aberto, não como garantia.
- Observe se ferramentas de compliance de licenças passarem a marcar a MITNC por padrão: é aí que o custo de manter o Claude mudaria.
- O estudo não tem dados de vendas nem de decisões de compra; os limiares são ilustrativos, não uma previsão.
