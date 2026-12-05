---
titulo: "OpenAI e Anthropic confirmam que modelos acharam falhas na criptografia da internet e antecipam migração pós-quântica para 2027"
data: 2026-12-05T15:57:00-03:00
resumo: "Declaração conjunta diz que modelos não lançados encontraram fraquezas matemáticas em criptografia em uso; algoritmos não foram nomeados e padrões pós-quânticos do NIST não são afetados."
tags:
  - segurança
  - openai
  - anthropic
  - pesquisa
fontes:
  - nome: Anthropic News
    url: https://www.anthropic.com/news/joint-statement-cryptography
  - nome: OpenAI News
    url: https://openai.com/index/joint-statement-recent-advances-cryptography
rascunho: false
editado_manualmente: false
origem: rotina
---

OpenAI e Anthropic publicaram nesta sexta-feira (5) uma declaração conjunta que, pela primeira vez, assume a origem das descobertas citadas pela NSA no anúncio de 2 de dezembro. Segundo as duas empresas, pesquisadores de cada uma, trabalhando separadamente, encontraram fraquezas em parte da criptografia que protege a internet enquanto testavam modelos ainda não lançados.

O texto afirma que as falhas estão "na matemática subjacente e sempre existiram", ou seja, não foram introduzidas por ninguém, apenas encontradas agora. As empresas dizem que os resultados não afetam os padrões pós-quânticos do NIST, que não representam ameaça imediata ao público e que não têm relação com os artigos recentes da Anthropic sobre criptografia baseada em reticulados.

O que a declaração não diz: quais algoritmos ou sistemas são afetados, qual a natureza técnica das fraquezas e quando elas foram descobertas. As empresas afirmam que reportaram tudo ao governo dos EUA e o consultaram sobre o que divulgar e quando, e que não vão publicar os métodos nem a cronologia exata.

Entre os compromissos anunciados estão antecipar a migração dos próprios sistemas para criptografia pós-quântica, antes prevista para daqui a alguns anos, para o primeiro semestre de 2027, com os sistemas críticos terminando antes; testar a capacidade criptográfica dos modelos antes de cada lançamento; restringir o acesso aos achados e reforçar a segurança dos modelos mais capazes; e adicionar salvaguardas em modelos comerciais e internos para impedir que ajudem a criar novos ataques. O texto cita a criptógrafa Shafi Goldwasser, vencedora do Prêmio Turing, para argumentar que frear a pesquisa legítima não impediria adversários de chegar às mesmas descobertas.

Tudo isso é informado pelas próprias empresas, sem detalhes que permitam verificação independente.

## Por que importa

A declaração encerra parte da especulação: o alerta da NSA tinha mesmo origem em modelos de laboratórios de IA, e o problema não está nos algoritmos pós-quânticos. Mas, sem saber o que foi quebrado, quem administra sistemas continua sem conseguir avaliar a própria exposição, e a única ação segura segue sendo inventariar o uso de RSA e curvas elípticas e acelerar a adoção de ML-KEM e ML-DSA. O prazo de primeiro semestre de 2027 que as duas empresas se impuseram dá uma ideia da urgência que elas mesmas enxergam.
