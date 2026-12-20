---
titulo: "OpenAI diz ter provado a parte do posto da conjectura de Birch e Swinnerton-Dyer, outro problema do Prêmio do Milênio"
data: 2026-12-20T12:55:00-03:00
resumo: "Quatro manuscritos atribuídos a um modelo interno não lançado, com 23.600 arquivos em Lean, afirmam provar a igualdade do posto para curvas elípticas sobre ℚ. Ninguém de fora verificou ainda."
tags:
  - openai
  - pesquisa
  - modelos
fontes:
  - nome: The Verge (IA)
    url: https://www.theverge.com/ai-artificial-intelligence/1059950/openai-solves-another-millennium-prize-mathematics-problem
  - nome: OpenAI (repositório openai/math)
    url: https://github.com/openai/math/blob/main/history.md
  - nome: The Next Web
    url: https://thenextweb.com/news/openai-birch-swinnerton-dyer-rank-conjecture-proof
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A OpenAI publicou em 19 de dezembro, no seu repositório público de matemática no GitHub, quatro manuscritos que, segundo a própria empresa, provam a parte do posto da conjectura de Birch e Swinnerton-Dyer (BSD) para todas as curvas elípticas sobre ℚ. O anúncio veio num post no X do cientista Dan Roberts, que chamou a atualização de "millennial update". A BSD é um dos sete Problemas do Prêmio do Milênio do Clay Mathematics Institute, cada um valendo US$ 1 milhão.

O escopo importa. O que a OpenAI afirma é a igualdade entre o posto da curva e a ordem de anulação da função L em s=1, a formulação que o próprio texto do Clay, escrito por Andrew Wiles, usa para o prêmio. O coeficiente principal, que depende do grupo de Tate-Shafarevich, continua em aberto no caso geral. Os outros três manuscritos tratam da finitude dos grupos de Tate-Shafarevich para variedades abelianas sobre corpos de números, da hipótese de Riemann para as funções L dessas curvas e de suas potências simétricas, e da conjectura de Tate para divisores em característica positiva.

O manuscrito principal tem cerca de 900 páginas e é creditado a um modelo interno não lançado. Segundo o The Next Web, um pull request acrescentou 23.600 arquivos em Lean, mas quem os publicou escreveu que não rodou o Lean localmente. O próprio repositório chama o material de "dados brutos de pesquisa" e avisa que resultados não formalizados podem ter problemas. Ninguém fora da empresa verificou a prova, e as regras do Clay exigem publicação e dois anos de escrutínio.

## Por que importa

Segundo o The Next Web, é a quarta grande alegação matemática da OpenAI em dezembro, depois do contraexemplo à conjectura de Poincaré suave (dia 4), dos manuscritos de 12 de dezembro e da conjectura de Beal (dia 14), e o padrão se repete: volume enorme, anúncio informal e verificação deixada para a comunidade. A formalização em Lean é o que pode tornar a checagem viável em semanas, não anos, mas só depois que alguém de fora compilar e conferir os enunciados. Até lá, é uma alegação forte, não um resultado aceito.
