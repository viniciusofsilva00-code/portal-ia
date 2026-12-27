---
titulo: "Google põe salvaguardas contra criptoanálise no Gemini Carbon e Neon e muda a política de uso proibido"
data: 2026-12-27T14:10:00-03:00
resumo: "Seguindo a Anthropic, o Google DeepMind passa a barrar pedidos para quebrar criptografia em uso nos modelos Gemini mais recentes, mantendo liberada a migração pós-quântica."
tags:
  - google
  - segurança
  - modelos
  - regulação
fontes:
  - nome: Google DeepMind
    url: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google DeepMind anunciou neste 27 de dezembro salvaguardas específicas contra criptoanálise nos modelos Gemini mais recentes, que hoje são o Carbon e o Neon. A empresa também atualizou a Generative AI Prohibited Use Policy para deixar a proibição explícita.

Segundo o post, os filtros servem para impedir o uso do Gemini para quebrar esquemas criptográficos amplamente usados, enfraquecer as hipóteses de dificuldade em que a criptografia se apoia ou reduzir a distância entre classes de complexidade computacional de formas que afetem a criptografia. O próprio texto reconhece que "some widespread cryptographic schemes are not as secure as previously thought".

O Google diz que tomou a decisão depois de "extensive discussions with defenders" e de conversas com o governo dos EUA. Cita o alerta de 2 de dezembro da NSA, da CISA e do Office of the National Cyber Director, que pediu migração acelerada para criptografia pós-quântica e teve apoio do Google e de outras sete empresas.

Continuam permitidos portar código para criptografia pós-quântica, revisar a segurança de software que usa bibliotecas criptográficas, reescrever sistemas, fazer operações defensivas e estudar criptografia e criptoanálise em nível didático. Geração e verificação de provas matemáticas também seguem liberadas, e o post cita a verificação formal do protocolo do Signal com o AlphaProof Code. Os bloqueios são guardrails baseados em IA. A empresa afirma que eles devem atingir "a limited number of very specific requests", admite recusas desnecessárias e diz que está ajustando os falsos positivos. O post não traz taxas de recusa nem detalhes técnicos.

## Por que importa

O Google segue a Anthropic, que em 8 de dezembro proibiu o uso do Claude para pesquisar a quebra de criptografia em uso. Agora dois dos principais laboratórios de fronteira têm regras explícitas contra criptoanálise ofensiva. Na prática, a pesquisa acadêmica legítima sobre a segurança de esquemas em uso fica mais difícil com modelos de fronteira, e quem depende do Gemini para matemática pesada vai esbarrar em recusas sem saber exatamente onde fica a linha. A lacuna mais evidente continua sendo os modelos de pesos abertos, que rodam localmente sem nenhum filtro do lado do servidor.
