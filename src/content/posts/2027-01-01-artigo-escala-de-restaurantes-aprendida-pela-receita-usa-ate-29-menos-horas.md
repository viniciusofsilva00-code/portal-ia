---
titulo: "Escala de funcionários calculada pela necessidade real, e não pela escala antiga, cortou de 27% a 29% das horas em redes de restaurantes, em simulação"
data: 2027-01-01T15:30:00-03:00
resumo: "Pesquisadores da UC San Diego e da Lygo estimaram quantas horas por função cada faixa de receita exige e treinaram modelos com isso. Os testes usaram dados históricos de duas redes de alimentação."
tags:
  - artigos
  - gestão
  - trabalho
  - produtividade
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.49569
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Quem usa IA para montar escalas costuma treinar o modelo com as escalas que os gerentes fizeram no passado. O problema, apontam Jingbo Shang (UC San Diego) e Xiang Ying (Lygo, empresa que forneceu os dados), é que a escala histórica registra quem foi escalado, não quantas pessoas eram de fato necessárias. Com isso, o modelo aprende a repetir o excesso de pessoal. O trabalho é um preprint publicado no arXiv em 31 de dezembro, sem revisão por pares.

A proposta, chamada ProxyStaff, usa a operação como referência. Para cada função, os autores olham o histórico e estimam quanto faturamento e quantas transações uma hora de trabalho consegue atender (no percentil 95, ou seja, nas horas mais produtivas). Invertendo essa conta, cada hora do passado ganha um "mínimo necessário" de pessoas, e é isso que o modelo aprende a prever com 1 ou 7 dias de antecedência.

Os testes usaram duas redes de alimentação. Uma é de restaurantes, com 13 lojas e 5 funções, de janeiro a junho de 2026. A outra é de chá com leite, com 8 lojas em 6 cidades, de maio a julho de 2026. Em 20 de 24 configurações, o método atendeu ao nível de atendimento das escalas dos gerentes usando menos horas. A previsão da demanda seguida da conversão em pessoal conseguiu isso em 13 configurações, e copiar a escala histórica, em 5. Com o melhor modelo (N-HiTS), a economia média ficou entre 26,7% e 29,1% das horas.

Há ressalvas importantes. Tudo foi simulado com dados passados, sem teste em loja. A medida de "atendimento" é uma aproximação, não a satisfação do cliente nem a carga real de trabalho. O modelo não considera turnos, pausas ou preferências dos funcionários, o que pode reduzir a economia. Os autores também alertam que cortar horas pode intensificar o trabalho e deixar a renda dos funcionários mais instável.

## O que muda para o seu negócio

- Se o seu sistema de escala aprende com escalas antigas, ele provavelmente reproduz os vícios delas. Vale comparar as horas escaladas com a receita por hora e por função.
- Uma métrica simples como "faturamento atendido por hora de cada função nos melhores dias" já dá um piso de pessoal para discutir com os gerentes.
- Antes de cortar horas, acompanhe tempo de espera, reclamações e rotatividade. O estudo não mediu nada disso, e a economia pode custar caro no balcão.
