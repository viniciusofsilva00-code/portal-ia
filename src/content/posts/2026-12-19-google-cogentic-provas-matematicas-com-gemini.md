---
titulo: "Google Research mostra o Cogentic, sistema multiagente sobre o Gemini que diz ter avançado oito problemas de matemática e computação teórica"
data: 2026-12-19T12:40:00-03:00
resumo: "Resultados incluem Erdős–Hajnal para todos os caminhos e equilíbrio de Nash aproximado de 1/5; provas foram verificadas por especialistas ou em Lean 4."
tags:
  - google
  - pesquisa
  - agentes
fontes:
  - nome: Google Research
    url: https://research.google/blog/mathematical-proof-discovery-with-gemini/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google Research apresentou em 18 de dezembro o Cogentic, sistema que coordena agentes baseados em modelos Gemini (o texto cita Argon, Carbon e Neon) para propor, testar, refinar e formalizar provas a partir apenas do enunciado de um problema. A divisão de trabalho imita um grupo de pesquisa: agentes exploram conjecturas concorrentes, procuram contraexemplos e registram becos sem saída. Os resultados foram checados por especialistas humanos ou formalizados em Lean 4, e os papers finais, segundo o Google, foram escritos e revisados por pessoas.

A lista de resultados relatados pela empresa inclui:

- conjectura de Erdős–Hajnal provada para todos os caminhos Pk (antes só até P5) e outras famílias de grafos;
- algoritmo polinomial para equilíbrio de Nash aproximado com garantia de 1/5, ante 1/3 e um trabalho recente de cerca de 0,31;
- algoritmo de fatoração inteira provadamente LN[1/3], teoricamente melhor que o anterior, mas bem mais lento na prática;
- quebra da barreira da raiz quadrada na conjectura log-rank, com um ε pequeno;
- cota de O(d² log² d) para compressão de amostras em classes VC, resolvendo a versão polinomial da conjectura de Floyd e Warmuth, mas não a linear.

O post é assinado por Aranyak Mehta, e o sistema tem paper próprio no arXiv. Em dois casos, Erdős–Hajnal e fictitious play, a equipe reconhece trabalhos humanos concorrentes que chegaram a resultados equivalentes.

## Por que importa

Diferente dos 12 manuscritos que a OpenAI publicou na semana passada sobre conjecturas famosas, aqui os problemas são mais modestos, mas o Google diz ter verificação formal ou de especialistas em cada um. O padrão que aparece é útil para quem constrói agentes: o ganho veio de orquestrar papéis diferentes e verificar tudo de forma mecânica, não de um único modelo maior. Os resultados parciais e os trabalhos humanos paralelos também mostram que o sistema acelera a pesquisa, mas não a substitui.
