---
titulo: "Resultado da Anthropic em criptografia mira reticulados, não RSA, e especialistas dizem que ML-KEM e ML-DSA seguem seguros"
data: 2026-12-02T05:20:00-03:00
resumo: "O trabalho descreve um ataque quântico quase-polinomial a variantes de Ring-LWE e Module-LWE. Painel de 21 criptógrafos chama a escala de \"galáctica\" e recomenda seguir com a migração pós-quântica."
tags:
  - anthropic
  - segurança
  - pesquisa
fontes:
  - nome: Cryptography Incident Review Group
    url: https://cirg.org/statements/1/
  - nome: MIT Technology Review (IA)
    url: https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/
  - nome: Ars Technica (IA)
    url: https://arstechnica.com/security/2026/12/forget-the-hyperbole-heres-what-anthropics-encryption-paper-really-means/
rascunho: false
editado_manualmente: false
origem: rotina
---

Depois de uma semana de boatos sobre laboratórios de IA quebrando o RSA-2048, o resultado que de fato apareceu é bem mais estreito. A Anthropic divulgou uma coleção de resultados matemáticos sobre criptografia baseada em reticulados, a família por trás dos padrões pós-quânticos do NIST, publicada num repositório do GitHub (anthropics/formal-math). Segundo o Cryptography Incident Review Group (CIRG), painel de 21 criptógrafos, a empresa compartilhou o material com pesquisadores em 16 de novembro.

A afirmação central é um algoritmo **quântico** de tempo quase-polinomial para certos problemas de reticulados de módulo, incluindo algumas versões de Ring-LWE e Module-LWE. Para posto k fixo, o custo fica em n^O(log n). A Anthropic afirma que ML-KEM e ML-DSA continuam entre os algoritmos de chave pública mais fortes disponíveis, mas que o resultado reduz sua confiança de longo prazo em reticulados estruturados.

A avaliação do CIRG, de 30 de novembro, é que o ganho é assintótico: ML-KEM e ML-DSA aumentam a segurança subindo o posto k e mantêm o grau n = 256, justamente o eixo em que o ataque não ajuda. Para esses padrões, o novo ataque custa muito mais que os melhores ataques já conhecidos, e o grupo descreve sua escala como "galáctica". Não há melhora em ataques clássicos nem em ataques quânticos a reticulados não estruturados. RSA e curvas elípticas não são alvo do trabalho.

Ali El Kaafarani, CEO da PQShield, disse à MIT Technology Review que o resultado teórico é significativo, mas não é praticável com parâmetros reais.

## Por que importa

Para quem cuida de infraestrutura, nada muda amanhã: o CIRG recomenda continuar a migração pós-quântica, usar o maior nível de segurança suportado, adotar esquemas híbridos e ter agilidade criptográfica para trocar algoritmos. A lição maior é sobre processo. Um resultado de IA em matemática gerou dias de pânico antes de ser publicado, e o próprio painel pede que os laboratórios compartilhem com a comunidade o que tentaram e o que resistiu.
