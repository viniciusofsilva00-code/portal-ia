---
titulo: "Anthropic também detectou e barrou tentativas de invasão perto da data do ataque ao Gemini, segundo a Reuters"
data: 2026-12-31T15:15:00-03:00
resumo: "Fonte ouvida pela Reuters diz que não houve acesso a código, dados ou pesos de modelos. FBI investiga o caso do Google, e a Mistral confirmou acesso indevido a ambientes do Vibe."
tags:
  - anthropic
  - segurança
  - google
fontes:
  - nome: Olhar Digital
    url: https://olhardigital.com.br/2026/12/30/seguranca/apos-ataque-ao-google-anthropic-barra-tentativas-de-invasao/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Anthropic identificou e bloqueou tentativas de invasão aos seus sistemas mais ou menos na mesma época do ataque em que o Google perdeu código do Gemini 4 Hydrogen e do Gemini 4 Carbon, em 24 e 25 de dezembro. A informação é da Reuters, segundo relato do Olhar Digital; a agência ouviu uma pessoa a par do assunto sem identificá-la. A Anthropic não fez declaração pública.

Segundo essa fonte, as tentativas envolviam acesso não autorizado "semelhante" ao que o Google detectou, mas não chegaram a código-fonte, dados de clientes e funcionários, modelos ou pesos. A Reuters não conseguiu ligar o caso da Anthropic ao do Google, e não se sabe se o autor é o mesmo.

O Olhar Digital reúne mais dois desdobramentos. O FBI estaria investigando o ataque ao Google, segundo outra reportagem, e não comentou. A francesa Mistral confirmou que terceiros acessaram ambientes de programação usados por clientes do agente Vibe. O problema atingiu um número limitado de ambientes criados em 3 e 4 de novembro, que podiam guardar código de projetos do GitHub, arquivos enviados, históricos de conversa e credenciais. A empresa diz não saber exatamente o que foi copiado. Ela revogou credenciais, desativou os ambientes e pediu que os clientes troquem seus dados de acesso. Ainda não há evidência de que os três casos sejam obra do mesmo grupo. OpenAI, Meta e SpaceX não responderam à Reuters.

## Por que importa

Três laboratórios relatando incidentes em poucas semanas confirmam que código e pesos de modelos de fronteira viraram alvo, com ou sem coordenação entre os ataques. Para clientes, o caso da Mistral é o mais concreto: ambientes de agentes de código guardam credenciais e repositórios, e quem usa esse tipo de serviço deveria tratá-los como infraestrutura sensível, com chaves de escopo restrito e rotação periódica.
