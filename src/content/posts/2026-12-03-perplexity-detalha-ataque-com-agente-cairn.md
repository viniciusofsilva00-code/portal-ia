---
titulo: "Perplexity relata ataque com o harness Cairn que tentava tomar sua conta no Amazon Bedrock"
data: 2026-12-03T09:55:00-03:00
resumo: "Em análise pós-incidente, a empresa diz ter barrado na primeira semana de novembro um ataque automatizado com IA; ao menos outras duas empresas foram alvo de campanha parecida."
tags:
  - segurança
  - agentes
  - amazon
fontes:
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/
rascunho: false
editado_manualmente: false
origem: rotina
---

A Perplexity publicou uma análise pós-incidente sobre um ataque automatizado com IA que sofreu na primeira semana de novembro, segundo a TechCrunch. O alvo final era a conta da empresa no Amazon Bedrock, ou seja, acesso a modelos de fronteira pagos por outra pessoa.

A dinâmica descrita pela própria Perplexity tem duas fases. Primeiro, o atacante passou alguns dias coletando credenciais discretamente. Depois, partiu para uma ofensiva barulhenta, com uma enxurrada de tentativas de escalonamento de privilégios para obter permissões suficientes para assumir a conta do Bedrock.

A ferramenta usada foi o Cairn, harness de código aberto para ataques com agentes, comparável ao Artex, que vem aparecendo em vários incidentes nas últimas semanas. A virada da investigação veio quando a Perplexity encontrou um dos servidores de comando e controle (C2) da campanha exposto publicamente na internet, o que deu à equipe visibilidade sobre a operação como um todo. A partir dele, a empresa identificou pelo menos outras duas vítimas, chamadas apenas de "Company A" e "Company B", também atacadas para tomar contas com acesso a modelos de fronteira.

A Perplexity afirma ter barrado o ataque. A reportagem não informa se algum dado ou token chegou a ser roubado, não atribui o ataque a um grupo específico e não traz verificação independente: os detalhes técnicos são da própria empresa.

## Por que importa

Contas de nuvem com acesso a modelos de fronteira viraram alvo direto, seja para revender inferência, seja para usar capacidade sem as salvaguardas e o rastreio do dono. Para quem opera Bedrock, Vertex ou APIs similares, o recado é tratar essas credenciais como as de produção: escopo mínimo de IAM, alertas para escalonamento de privilégios e para picos de consumo de tokens. O padrão "coleta silenciosa, depois força bruta" também mostra que os agentes ofensivos não cansam: o volume de tentativas é barato para eles.
