---
titulo: "NYT diz que engenheiros da SpaceX destilaram o Claude para melhorar o Grok em código; Musk chama o peso disso de \"microscópico\""
data: 2026-12-31T15:15:00-03:00
resumo: "Segundo o New York Times, a SpaceX tentou juntar 1 milhão de respostas do Claude e parou em cerca de 100 mil, contornando bloqueios da Anthropic. Musk contesta a versão."
tags:
  - anthropic
  - modelos
  - segurança
fontes:
  - nome: The New York Times
    url: https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html
  - nome: Gizmodo
    url: https://gizmodo.com/elon-musks-spacex-secretly-used-claude-to-train-grok-report-2000859014
  - nome: Interesting Engineering
    url: https://interestingengineering.com/ai-robotics/elon-musk-spacex-anthropic-grok-code-theft
  - nome: Tecnoblog
    url: https://tecnoblog.net/noticias/grok-teria-sido-treinado-indevidamente-com-ia-da-anthropic/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O New York Times publicou na quarta-feira (30) uma reportagem, baseada em funcionários e ex-funcionários anônimos, segundo a qual engenheiros da SpaceX usaram saídas do Claude para treinar o Grok. A técnica é a destilação: um modelo aprende com as respostas de outro. O objetivo era melhorar o Grok em programação.

Segundo o relato reproduzido pelo Gizmodo, a meta era coletar 1 milhão de respostas do Claude em tarefas de código. Isso exigiria cerca de meio trilhão de tokens e custaria milhões de dólares. O projeto parou em aproximadamente 100 mil amostras. O jornal fala num jogo de "gato e rato": em janeiro, um executivo avisou que o acesso à Anthropic tinha sido cortado. Funcionários passaram então a usar contas pessoais e, quando estas também foram desativadas, serviços de terceiros como o Blackbox AI, para não disparar os alarmes da Anthropic. Os termos de uso da Anthropic proíbem treinar modelos com seus serviços sem autorização por escrito. Muitos funcionários teriam recuperado o acesso por volta de maio, quando a Anthropic fechou o contrato de US$ 1,25 bilhão por mês pelo data center Colossus 1.

Musk reagiu no X. Disse que foi ele quem suspendeu o acesso a serviços da Anthropic na SpaceX e na Tesla, por uma disputa sobre "dados contaminados", e que restaurou o acesso "em poucos dias". Afirmou que o Grok treina com mais de 130 trilhões de tokens e que "um número microscópico de exemplos de código da Anthropic é irrelevante". Também disse que a Tesla fechou um acordo de longo prazo com a Anthropic na semana anterior. Até agora a Anthropic não comentou publicamente a reportagem, e a SpaceX não fez comunicado oficial.

## Por que importa

Anthropic e OpenAI vêm acusando laboratórios chineses de destilação, e o governo Trump prometeu combater a extração de capacidades de modelos americanos. Se a reportagem estiver certa, a prática também acontece entre empresas americanas, e por meio de intermediários difíceis de bloquear. O argumento de Musk sobre volume é discutível: 100 mil exemplos de código escolhidos a dedo pesam bem mais em ajuste fino do que a proporção sobre o pré-treino sugere. Para quem vende API, o caso mostra o limite prático de proibir isso nos termos de uso.
