---
titulo: "Auditoria de benchmark de agentes corporativos descarta 170 de 649 tarefas por defeito, e as notas dos modelos sobem até 12 pontos"
data: 2026-12-23T15:10:00-03:00
resumo: "Pesquisadores refizeram à mão as tarefas do EnterpriseOps-Gym, que testa agentes em RH, TI e atendimento, e acharam verificações contraditórias, duplicadas e impossíveis de cumprir."
tags:
  - artigos
  - agentes
  - gestão
  - atendimento
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.35219
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Quando uma empresa compara agentes de IA para automatizar processos internos, costuma olhar rankings de benchmarks. Um preprint publicado no arXiv em 21 de dezembro (ainda sem revisão por pares), de Jhih-ci Chao e Win Moe, da DataSea, e Aung San Khaing, da Universidade da Califórnia em San Diego, testou se um desses rankings mede o que promete.

O alvo foi o EnterpriseOps-Gym, apresentado na ICML 2026, que avalia agentes em oito áreas de trabalho corporativo: atendimento ao cliente, RH, serviços de TI, calendário, Teams, e-mail, Drive e tarefas mistas. Cada tarefa termina com verificações em SQL que conferem se o sistema ficou no estado esperado.

Os autores passaram pelas 649 tarefas públicas com triagem automática, execução por humanos e revisão dos registros de 6.490 tentativas de dez configurações de modelos. Mantiveram 475 e descartaram 170. Os problemas incluem verificações sobrescritas por outra com o mesmo nome (34 tarefas), comparação de número com texto (19), instruções ambíguas (20), defeitos no avaliador (16) e valores esperados que as ferramentas disponíveis não conseguem produzir.

Só no erro de comparação numérica, 36 de 190 falhas eram na verdade acertos. Com as tarefas limpas, todos os modelos sobem de 1,4 a 12,0 pontos percentuais; o Gemini 4 Argon, por exemplo, vai de 47,61% para 59,58%. A ordem do ranking observado não muda, mas em reamostragens ela só se repete em cerca de 58% dos casos, e 11 dos 45 pares de modelos não têm diferença estatisticamente significativa.

## O que muda para o seu negócio

- Não escolha fornecedor de agente por diferença de poucos pontos em benchmark público: no meio da tabela, boa parte das diferenças é ruído.
- Ao montar seu próprio teste interno, rode as verificações num cenário conhecido antes de avaliar qualquer modelo; checagem mal escrita reprova agente bom e aprova agente ruim.
- Sucesso numa verificação automática não garante que o pedido foi cumprido. Revise por amostragem, com uma pessoa, as tarefas que o agente "acertou".
