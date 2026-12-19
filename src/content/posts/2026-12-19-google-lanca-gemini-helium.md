---
titulo: "Google lança o Gemini Helium a US$ 1,50/US$ 7,50 por milhão de tokens e tira o Hydrogen do posto de modelo rápido cinco semanas depois"
data: 2026-12-19T12:40:00-03:00
resumo: "Modelo para alto volume e subagentes tem contexto de 1 milhão de tokens, chega ao app, à API e ao AI Studio e, segundo o Google, supera o Hydrogen com menos tokens."
tags:
  - google
  - modelos
  - preços
  - agentes
fontes:
  - nome: Google (The Keyword)
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  - nome: Ars Technica (IA)
    url: https://arstechnica.com/ai/2026/12/google-drops-ai-version-numbers-announces-gemini-helium-as-new-lightweight-option/
  - nome: Tecnoblog (IA)
    url: https://tecnoblog.net/noticias/gemini-helium-google-troca-modelo-de-ia-padrao-apos-apenas-cinco-semanas/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google anunciou em 18 de dezembro o Gemini Helium, modelo voltado a velocidade e volume: subagentes em paralelo, roteamento e tarefas do dia a dia. O preço é de US$ 1,50 por milhão de tokens de entrada e US$ 7,50 por milhão de saída, com janela de contexto de 1 milhão de tokens. Ele toma o lugar do Hydrogen, apresentado há cerca de cinco semanas, e o anúncio já se refere aos modelos sem o "4" no nome, o que a Ars Technica destacou como o fim dos números de versão.

Os números são todos do próprio Google, no texto assinado por Koray Kavukcuoglu. No nível de raciocínio padrão, o Helium empataria com a pontuação máxima do Hydrogen usando mais de 40% menos tokens de saída. No Artificial Analysis Intelligence Index v5.1 marca 55, contra 50 do Hydrogen; no HLE-Diamond, 64,7% contra 58,8%; no GraphWalks de contexto longo, 86,8% contra 58,5%. No Arena Agent Arena Index, o custo mediano por tarefa cai de US$ 2,42 para US$ 1,25. A taxa de ataques de injeção de prompt bem-sucedidos no Gray Swan IPI 2.0 vai de 3,7% para 1,3%.

O modelo está no app Gemini para todos (no plano gratuito, via seleção automática), é o padrão do novo agente do Gemini e chega à API, ao Google AI Studio, ao Antigravity e ao Gemini Enterprise. Na Busca, aparece no Modo IA para assinantes do Google AI Pro e Ultra. O Google também trouxe de volta o nível de raciocínio "minimal" na API, para tarefas que antes iam para os Flash antigos.

## Por que importa

Para quem roda agentes em produção, o modelo barato é o que mais pesa na conta, porque é ele que executa as dezenas de subtarefas que o modelo grande delega. A troca em cinco semanas mostra o ritmo: quem fixa um modelo em produção precisa de avaliações próprias e automatizadas para decidir se migra, em vez de confiar nos benchmarks do fornecedor.
