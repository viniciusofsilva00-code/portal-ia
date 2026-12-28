---
titulo: "OpenAI agora diz ter provado a fórmula completa de Birch e Swinnerton-Dyer; verificação em Lean ainda está pela metade do caminho"
data: 2026-12-28T18:10:00-03:00
resumo: "Oito manuscritos de um modelo interno afirmam provar a fórmula completa de BSD; Andrew Sutherland (MIT) já aprovou 70 de 88 verificações em Lean, mas parte da prova principal segue pendente."
tags:
  - openai
  - pesquisa
  - modelos
fontes:
  - nome: Olhar Digital (IA)
    url: https://olhardigital.com.br/2026/12/28/pro/openai-diz-que-sua-ia-desvendou-enigma-de-um-milhao-de-dolares/
  - nome: GitHub (openai/math)
    url: https://github.com/openai/math/pull/11
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

Nove dias depois de anunciar a prova da parte do posto da conjectura de Birch e Swinnerton-Dyer (BSD), a OpenAI foi além. No domingo (27), a empresa publicou no repositório openai/math oito manuscritos, datados de 25 de dezembro, com formalizações em Lean. Segundo a descrição do pull request, o artigo principal "establishes the full Birch and Swinnerton-Dyer formula for abelian varieties over number fields", ou seja, a fórmula completa para variedades abelianas sobre corpos de números, com um artigo à parte para curvas elípticas sobre ℚ. BSD é um dos sete Problemas do Milênio do Instituto Clay, com prêmio de US$ 1 milhão.

Como no anúncio anterior, os textos foram gerados por um modelo interno não identificado, e a própria OpenAI pede que sejam vistos como "dados brutos de pesquisa", não como artigos acabados. O PR registra ressalvas: num dos casos, a ligação com as classes de Kato depende de "comparison results outside Lean", e o manuscrito de 19 de dezembro foi corrigido na Proposição 18.3, sem mudar o enunciado do teorema.

A verificação externa ainda está em curso. Segundo o Olhar Digital, o matemático Andrew Sutherland, do MIT, roda os arquivos Lean e, na última atualização, 70 de 88 verificações tinham passado; o restante, incluindo parte da prova principal, seguia pendente. Ele ressalta que o Lean não confirma se o código corresponde ao que os artigos dizem provar. O Instituto Clay disse em 23 de dezembro que acompanha o caso; pelas regras, o prêmio exige publicação qualificada, dois anos de espera e aceitação geral da comunidade.

## Por que importa

Se a formalização fechar, será o resultado matemático mais forte já atribuído a um modelo de IA, e a métrica de "capacidade de pesquisa" deixa de ser hipotética. Mas o ponto fraco continua o mesmo de dez dias atrás: Lean garante que o código compila, não que o enunciado formalizado é o problema que se diz resolver, e partes da prova dependem de resultados fora da formalização. Até matemáticos independentes revisarem o conteúdo, é uma alegação da empresa, não um teorema aceito.
