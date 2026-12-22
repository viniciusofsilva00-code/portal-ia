---
titulo: "Anthropic lança Claude Opus 5.6 e Sonnet 5.6 com artefato de modelos 3D, mesmo preço e o bloqueio de pesquisa em pré-treino já ativo"
data: 2026-12-22T14:45:00-03:00
resumo: "Três meses depois da versão 5.5, os novos modelos chegam com o 3D Builds, preços mantidos em US$ 4/US$ 20 e US$ 2/US$ 10 e filtros para pré-treino, biologia, cibersegurança e criptografia."
tags:
  - anthropic
  - modelos
  - segurança
  - preços
fontes:
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/21/anthropic-releases-new-sonnet-and-opus-models-with-enhanced-3d-skills/
  - nome: Olhar Digital (IA)
    url: https://olhardigital.com.br/2026/12/21/inteligencia-artificial/anthropic-lanca-claude-opus-5-6-e-sonnet-5-6-com-ia-3d/
  - nome: The Verge (IA)
    url: https://www.theverge.com/ai-artificial-intelligence/1060317/claude-opus-sonnet-5-6-ai-restrictions
  - nome: Tecnoblog (IA)
    url: https://tecnoblog.net/noticias/anthropic-turbina-claude-com-modelos-que-entendem-melhor-imagens/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Anthropic atualizou na segunda-feira (21) o Opus e o Sonnet para a versão 5.6, cerca de três meses depois das versões 5.5, lançadas em setembro. O foco declarado é trabalho de empresa: programação, análise de documentos, tarefas jurídicas e percepção espacial.

A novidade de produto é o 3D Builds, um tipo de artefato que gera um objeto 3D a partir de texto e permite editar, compartilhar e exportar para impressão 3D ou para um programa de CAD. Como nota o TechCrunch, gerar 3D não é exatamente uma capacidade nova; o artefato dá uma moldura formal a pedidos que antes costumavam dar errado. A Unity testou uma versão prévia do Opus 5.6 para montar um modelo em tempo real do seu escritório em Montreal.

Os números divulgados são da própria Anthropic, segundo o Olhar Digital: numa auditoria de 540 páginas de documentos com erros inseridos, o Sonnet 5.6 achou 94%, contra 65% do Sonnet 5.5. Num quebra-cabeça de computer use sem imagem de referência, o Opus 5.6 completou 5 de 5 tentativas, e o 5.5, nenhuma.

Os preços de API não mudam: US$ 4/US$ 20 por milhão de tokens (entrada/saída) no Opus e US$ 2/US$ 10 no Sonnet. Os modelos estão no Claude, na AWS, no Google Cloud e no Microsoft Foundry, e o Sonnet 5.6 vira o padrão do plano gratuito. Planos pagos elegíveis têm até 2x de limite de uso de 21 de dezembro a 3 de janeiro.

É também o primeiro modelo com o bloqueio anunciado na semana passada: o Opus 5.6 recusa pesquisa em pré-treino de LLMs (dados, tokenizers, arquiteturas, otimizadores), o que a empresa estima afetar menos de 0,1% das sessões. Pedidos sinalizados em biologia, cibersegurança e criptografia podem ser desviados para o Opus 5.5 ou o Sonnet 5.5.

## Por que importa

Para quem usa Claude via API, é upgrade sem custo extra e vale testar já, principalmente em revisão de documentos. O ponto de atenção é o roteamento silencioso para modelos anteriores: quem trabalha com segurança, biologia ou pesquisa de ML precisa medir quantos pedidos caem no fallback antes de confiar nos resultados. E a promessa de afrouxar os filtros "gradualmente" ainda não tem critério público.
