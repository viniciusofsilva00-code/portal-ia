---
titulo: "AWS e Anthropic levam o Claude para dentro do data center do cliente pela primeira vez"
data: 2026-12-03T09:55:00-03:00
resumo: "Anunciado no re:Invent, o Claude passa a rodar on-premises via AWS AI Factories, com isolamento do Nitro v7 que, segundo a Amazon, impede AWS e Anthropic de ver prompts e saídas."
tags:
  - anthropic
  - amazon
  - infraestrutura
  - segurança
fontes:
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/
rascunho: false
editado_manualmente: false
origem: rotina
---

AWS e Anthropic anunciaram no re:Invent, em 2 de dezembro, que empresas vão poder rodar o Claude nos próprios data centers. É a primeira vez que a Anthropic permite esse tipo de implantação do seu modelo proprietário.

O veículo é o AWS AI Factories, que a TechCrunch descreve como uma versão atualizada da "nuvem privada": um sistema de IA totalmente gerenciado pela AWS, instalado nas dependências do cliente, com chips Trainium e/ou GPUs Nvidia, rede, armazenamento, bancos de dados e outros serviços da Amazon. O cliente entra com espaço e energia; a AWS fornece e opera o resto. O Claude fica acessível pelo Amazon Bedrock, e o Claude Managed Agents for Amazon Bedrock permite executar agentes baseados no modelo dentro dessa infraestrutura.

A peça que, segundo a Amazon, convenceu a Anthropic é o Nitro v7, nova geração do hardware de isolamento da AWS. A empresa afirma que ele impede tanto o provedor do modelo quanto a própria AWS de acessar prompts, saídas e arquivos enviados pelo cliente.

O anúncio não trouxe preços, datas de disponibilidade, versões específicas do Claude nem nomes de clientes; fala genericamente em organizações grandes, altamente reguladas e com requisitos de segurança mais rígidos.

## Por que importa

Até aqui, órgãos de governo, bancos e empresas de saúde que não podem mandar dados para a nuvem pública tinham basicamente uma opção: modelos de pesos abertos rodando em hardware próprio. A oferta coloca um modelo fechado de fronteira nesse mercado, que a TechCrunch descreve como cada vez mais tomado pelos modelos abertos. A garantia de que nem AWS nem Anthropic enxergam os dados depende de confiar no hardware Nitro; quem tem auditoria rigorosa vai querer ver como isso é atestado antes de mover cargas sensíveis.
