---
titulo: "Google lança o Gemini Titanium, modelo de ciberdefesa restrito a parceiros aprovados, a US$ 6/US$ 30 por milhão de tokens"
data: 2026-12-16T17:10:00-03:00
resumo: "Modelo de segurança do Google sai só para o novo nível Fairwind Beacon; a empresa diz que ele achou 140 falhas inéditas no Chrome e que pesquisadores acharam mais de 100 zero-days em 48 horas."
tags:
  - google
  - segurança
  - modelos
  - preços
fontes:
  - nome: Google AI (The Keyword)
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
  - nome: Google DeepMind
    url: https://deepmind.google/blog/advancing-frontier-cyber-defense-with-gemini-titanium/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google anunciou nesta quarta (16) o Gemini Titanium, modelo voltado para ciberdefesa construído sobre a pilha de segurança do Gemini 4. O acesso fica restrito ao Fairwind Beacon, novo nível do programa Fairwind com verificação mais rígida, aberto a operadores de infraestrutura crítica, governos aliados e fornecedores autorizados de red team e pesquisa de segurança. O preço na API é de US$ 6 por milhão de tokens de entrada e US$ 30 por milhão de saída.

O Google lista sete capacidades: descoberta de vulnerabilidades, exploração, pentest, correção, engenharia reversa de malware, apoio a operações de segurança e red teaming de IA. As três últimas, diz a empresa, não eram treinadas nos Gemini anteriores.

Todos os números vêm do próprio Google e dos parceiros. No Chrome, com o CodeMender, o Titanium teria achado 5 vezes mais vulnerabilidades verificadas que modelos concorrentes da mesma classe, incluindo 140 inéditas. Na Mandiant, reconstruiu 99,05% de um programa byte a byte, contra menos de 1% do modelo anterior. Cinco pesquisadores e grupos que tiveram 48 horas com o modelo relataram mais de 100 zero-days em sistemas críticos, que estão em divulgação responsável. Nos benchmarks, a empresa cita 92,2% de pass@1 no SEC-bench Pro e 63,5% de execuções arbitrárias de código no Chrome no ExploitBench PLUS.

Testaram o modelo CrowdStrike, Palo Alto Networks, SentinelOne, Zscaler, Fortinet, Snowflake e outros. A Wiz vai usá-lo no Red Agent. Proteções contra CBRN e anti-destilação continuam ativas, e os controles contra uso ofensivo podem ser ajustados para testes autorizados.

## Por que importa

Depois do GPT-6 Cyber no Daybreak, da OpenAI, o Google adota o mesmo modelo: capacidade ofensiva real liberada só para clientes verificados. O preço publicado coloca o Titanium na faixa de um modelo premium, não de um produto de nicho. Os números impressionam, mas nenhum foi auditado de forma independente. O dado mais relevante é o volume de zero-days em 48 horas, porque indica quanto trabalho de correção vem pela frente para quem mantém software crítico.
