---
titulo: "Anthropic e Arm ampliam o Model Hardware Standard, padrão para agentes operarem robôs e sensores, e prometem abrir o código"
data: 2026-12-16T17:25:00-03:00
resumo: "Arm levou o MHS a frotas de dispositivos e a chips de baixo consumo; Infineon, NXP, Universal Robots, AWS e Oracle anunciam integração ou testes."
tags:
  - anthropic
  - agentes
  - open source
fontes:
  - nome: Anthropic News
    url: https://www.anthropic.com/news/model-hardware-standard-arm
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Anthropic publicou nesta quarta (16) uma atualização sobre o Model Hardware Standard (MHS), especificação em research preview que permite a agentes de IA operar dispositivos físicos por uma interface única, com limites de segurança definidos para cada aparelho. Segundo a empresa, o padrão já é usado em ciências da vida, manufatura avançada, robótica e aeroespacial.

No último ano, a Anthropic e o HHMI Janelia Research Campus trabalharam com a Arm, que a Anthropic descreve como co-desenvolvedora principal do MHS. A Arm fez duas extensões. A primeira leva o padrão de um único dispositivo para frotas: um agente autorizado consegue descobrir e operar vários aparelhos na rede, por exemplo coordenando robôs e câmeras de fabricantes diferentes no chão de fábrica. A segunda leva o MHS a dispositivos com pouca memória e energia; ele roda no chip de um sensor de temperatura, sem um computador intermediário.

A empresa lista parceiros em estágios diferentes. A Infineon está tornando seus chips compatíveis. A NXP estuda incluir o MHS no software que entrega a fabricantes. A Universal Robots já usou o padrão para que agentes programem seus braços robóticos respeitando os limites de segurança de cada um. A AWS vai adicionar suporte ao Strands Agents, seu toolkit open source de agentes, e a Oracle avalia o uso em data centers e laboratórios automatizados.

Anthropic, Arm e Janelia preparam a abertura do código do padrão, sem data definida.

## Por que importa

O MHS tenta fazer para hardware o que o MCP fez para ferramentas de software: uma interface comum, para não precisar de uma integração por fabricante. Com Arm, Infineon e NXP, o padrão chega a quem fabrica os chips, e não só a quem escreve os agentes. Ainda é um anúncio da própria Anthropic, em preview e sem código aberto. O que vai definir se ele vira padrão de verdade é a licença e a governança quando o código for publicado.
