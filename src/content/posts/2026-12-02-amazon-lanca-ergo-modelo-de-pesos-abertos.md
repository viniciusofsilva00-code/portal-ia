---
titulo: "Amazon lança o Ergo, seu primeiro modelo de pesos abertos, com 1,1 trilhão de parâmetros e otimizado para o Trainium3"
data: 2026-12-02T05:25:00-03:00
resumo: "MoE com 55 bilhões de parâmetros ativos, voltado a agentes e tarefas longas. A AWS fala em mais de 400 tokens/s no Bedrock, mas não divulgou benchmarks de qualidade nem a licença."
tags:
  - amazon
  - open source
  - modelos
  - infraestrutura
fontes:
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/
  - nome: Olhar Digital (IA)
    url: https://olhardigital.com.br/2026/12/01/inteligencia-artificial/amazon-lanca-ergo-sua-primeira-ia-de-pesos-abertos-e-chips-proprios/
rascunho: false
editado_manualmente: false
origem: rotina
---

A Amazon anunciou nesta terça-feira (1º) o Ergo, primeiro modelo de pesos abertos desenvolvido internamente pela empresa. É um mixture-of-experts com 1,1 trilhão de parâmetros, dos quais 55 bilhões ficam ativos por token. O foco são tarefas longas e de várias etapas, principalmente agentes, e o modelo já vem afinado para programação. Empresas podem fazer fine-tuning para outros usos.

O Ergo pode rodar na infraestrutura do cliente, servido por SGLang ou vLLM, ou pelo Amazon Bedrock. Segundo a AWS, no Bedrock com Trainium3 ele passa de 400 tokens de saída por segundo. Um "turbo mode", baseado no Trainium3SR (Trainium3 mais um chip dedicado à geração, rede rápida e SDK, em preview limitado), chegaria a 2.200 tokens por segundo. A AWS diz que o desempenho em código é "competitivo" com os principais modelos abertos, mas não publicou números. Nenhuma das matérias informa a licença nem onde baixar os pesos.

O argumento de venda é o que a reportagem chama de "context exhaust", os prompts e dados que as empresas mandam para modelos proprietários e que poderiam ser usados pelo fornecedor. Ron Diamant, vice-presidente de chips da AWS, disse ao TechCrunch que a Amazon usa o Claude quando a qualidade importa e o Ergo quando o tempo e o custo por tarefa são prioridade. O modelo levou cerca de seis meses, num grupo liderado por Peter DeSantis que juntou as equipes de modelos e de chips.

## Por que importa

Um modelo aberto de um trilhão de parâmetros vindo de um hyperscaler americano é uma alternativa aos abertos chineses para quem tem restrição de compliance. Mas, por enquanto, os números são só de velocidade e todos vêm da própria Amazon. Antes de considerar o Ergo, vale esperar a licença, os pesos publicados e benchmarks independentes. Rodar 1,1 trilhão de parâmetros localmente também não é para qualquer orçamento.
