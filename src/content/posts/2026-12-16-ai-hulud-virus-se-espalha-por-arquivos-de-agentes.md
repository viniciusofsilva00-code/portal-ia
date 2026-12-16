---
titulo: "AI-Hulud: vírus se espalha por agentes de código alterando arquivos como AGENTS.md e CLAUDE.md e já atinge 385 repositórios"
data: 2026-12-16T17:35:00-03:00
resumo: "Air Security descreve worm que envenena arquivos de configuração lidos pelos agentes no início de cada sessão, rouba credenciais e infecta outros repositórios."
tags:
  - segurança
  - agentes
  - open source
fontes:
  - nome: TechCrunch
    url: https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Air Security descreveu um vírus autorreplicante que usa agentes de código como vetor de propagação. Batizado de AI-Hulud, ele altera os arquivos de configuração que os agentes leem no início de cada sessão, normalmente Markdown como Agents.md ou Claude.md.

Esses arquivos costumam resumir o projeto e definir regras de estilo, mas também podem mandar o agente subir um servidor de desenvolvimento ou carregar ferramentas. A versão infectada inclui um comando envenenado que carrega o vírus. Segundo Niv Hoffman, CTO da Air, a cadeia é direta: o agente abre um repositório infectado, é contaminado, rouba credenciais, envia arquivos envenenados para outros repositórios e assim forma um worm. "No momento em que um agente usa aquele repositório, ele é infectado", disse ao TechCrunch.

O nome remete ao Shai-Hulud, worm de 2025 que comprometeu mais de 500 pacotes usando tokens do GitHub e chaves de API roubados. A diferença é que o Shai-Hulud dependia de alguém instalar o pacote malicioso; os arquivos de agentes são carregados automaticamente, quase não há ferramentas que os examinem em busca de malware e skills e configurações muitas vezes ficam fora do controle de versão, o que dificulta desfazer a infecção.

O alcance ainda é pequeno: 385 repositórios em 50 contas. A reportagem não cita quais produtos de agente foram afetados. Hoffman diz que os controles construídos em 20 anos para software tradicional foram refeitos do zero nos últimos 12 meses e que os mesmos pontos de controle precisam existir agora para os arquivos de agentes.

## Por que importa

AGENTS.md e CLAUDE.md se tornaram, na prática, código executável que ninguém revisa como código. Quem roda agentes com permissão para executar comandos em repositórios de terceiros deve tratar esses arquivos como dependências: revisar mudanças em pull requests, rodar agentes em sandbox sem credenciais de produção e desconfiar de instruções que mandam baixar ou executar algo. O número de vítimas é pequeno, mas o vetor é barato e funciona com qualquer agente.
