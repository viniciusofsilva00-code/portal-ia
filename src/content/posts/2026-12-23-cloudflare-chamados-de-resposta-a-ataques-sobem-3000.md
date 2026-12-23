---
titulo: "Cloudflare diz que chamados à sua equipe de resposta a incidentes cresceram 3.000% em dezembro com ataques conduzidos por IA"
data: 2026-12-23T14:55:00-03:00
resumo: "Segundo a empresa, frameworks ofensivos com agentes atacam primeiro ambientes de staging, testes e QA; outras empresas de segurança estariam recusando vítimas por excesso de demanda."
tags:
  - segurança
  - agentes
  - mercado
fontes:
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Cloudflare afirmou em post no seu blog que os chamados à REACT, sua equipe de resposta a incidentes, aumentaram 3.000% desde 1º de dezembro. A empresa atribui o salto a ferramentas autônomas de ataque com IA, que chama de "agentic offensive frameworks" (AOFs), usadas por vários grupos, inclusive Estados-nação contra alvos governamentais. O número é da própria Cloudflare, que não respondeu ao TechCrunch quando questionada sobre dados mais detalhados, e a base de comparação não foi divulgada: a empresa não diz quantos clientes usam a REACT, criada em outubro de 2025.

O padrão descrito é o de ataques que procuram primeiro o ponto mais fraco da superfície exposta: ambientes de staging, desenvolvimento, teste e QA, que costumam ter menos monitoramento, patches atrasados e controle de acesso frouxo. As ferramentas testam técnicas em sequência ou percorrem listas enormes de credenciais até uma funcionar, algo que um atacante humano faria mais devagar.

O TechCrunch cita a Reuters para dizer que outras empresas de segurança também estão recusando vítimas por falta de capacidade de atendimento.

As recomendações da Cloudflare são básicas: inventariar todos os domínios, subdomínios e endpoints de API, incluindo shadow IT, domínios legados e propriedades recém-publicadas, e tratar ambientes não produtivos com a mesma segurança da produção. "Non-production systems need production-level security", diz o post.

## Por que importa

Um percentual sem base absoluta diz pouco, e vem de quem vende o serviço, mas o relato bate com o que o NCSC britânico e casos como o da Allstate já mostravam: a IA barateou a parte chata do ataque, que é varrer e tentar de novo. Quem mantém ambientes de homologação expostos com credenciais fracas está no topo da fila. E se as empresas de resposta já estão lotadas, ter um plano de incidente próprio deixou de ser opcional.
