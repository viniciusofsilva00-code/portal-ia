---
titulo: "Anthropic proíbe uso do Claude para pesquisar quebra de criptografia, inclusive no programa de verificação de segurança"
data: 2026-12-08T19:05:00-03:00
resumo: "Novas salvaguardas valem para Mythos 5.2, Opus 5.5 e Fable 5.2 e cobrem algoritmos atuais, pós-quânticos e protocolos; empresa admite falsos positivos em pesquisa matemática."
tags:
  - anthropic
  - segurança
  - modelos
fontes:
  - nome: TechCrunch
    url: https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/
  - nome: The Verge
    url: https://www.theverge.com/ai-artificial-intelligence/1052360/anthropic-claude-cryptography-encryption-research
rascunho: false
editado_manualmente: false
origem: rotina
---

A Anthropic publicou nesta terça-feira (8) uma entrada no changelog do site anunciando que o Claude não pode mais ser usado para procurar fraquezas em padrões de criptografia amplamente usados. As novas salvaguardas valem para o Mythos 5.2, o Opus 5.5 e o Fable 5.2 e atingem todos os usuários, inclusive os membros do Cyber Verification Program, o grupo de profissionais de segurança verificados que normalmente tem acesso ampliado para pesquisa ofensiva.

Segundo a própria empresa, a regra cobre "pesquisa voltada a encontrar novas formas de quebrar criptografia amplamente usada", o que inclui ataques aos algoritmos padrão atuais, aos substitutos pós-quânticos e ao projeto de protocolos de comunicação segura. Trabalho com criptografia que não tenha como objetivo quebrar esses algoritmos fica de fora. A Anthropic reconhece que o bloqueio pode barrar "algum trabalho não violador", como pesquisa matemática que se sobrepõe à criptografia, e diz que vai trabalhar para reduzir esses falsos positivos.

A decisão fecha uma semana de alertas: a NSA pediu em 2 de dezembro a adoção de algoritmos pós-quânticos, empresas de tecnologia endossaram o pedido no dia 3 e Anthropic e OpenAI publicaram declaração conjunta no dia 5. Segundo o TechCrunch, o New York Times informou no dia 7 que as duas empresas identificaram uma vulnerabilidade em criptografia de curvas elípticas, descoberta pela Anthropic em outubro e reproduzida pela OpenAI no mês seguinte. As empresas não detalharam publicamente o problema.

## Por que importa

É a primeira vez que um laboratório tira uma área inteira de pesquisa até dos usuários verificados de segurança, o que mostra quanto o risco é levado a sério internamente. Para criptógrafos e equipes de segurança que usam o Claude, o efeito prático é perder a ferramenta justamente no tema mais quente do momento, e a fronteira entre matemática legítima e ataque vai ser decidida por um classificador. Se a informação sobre curvas elípticas se confirmar, a pressa na migração pós-quântica deixa de ser teórica.
