---
titulo: "Algoritmos de preço cobram até 17% acima da concorrência quando aprendem juntos, e os testes usuais de conluio não pegam isso quando há custo de troca"
data: 2027-01-02T14:10:00-03:00
resumo: "Estudo da UC Irvine mostra que, com clientes presos por custo de troca, o teste estático esconde sobrepreço; em depósitos bancários nos EUA, a margem estática é seis vezes a corrigida."
tags:
  - artigos
  - vendas
  - finanças
  - consumidor
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.50124
rascunho: false
editado_manualmente: false
origem: rotina
secao: artigos
---

Jiawei Chen e Chen Zhang, da Universidade da Califórnia em Irvine, e Saad Andalib Syed Shah, da Wenzhou-Kean University, estudaram preços definidos por algoritmos em mercados onde trocar de fornecedor custa caro, como bancos, telefonia e assinaturas. O trabalho é um preprint de economia publicado no arXiv em 31 de dezembro e ainda não passou por revisão por pares.

O argumento central é que os dois testes mais usados para detectar conluio entre algoritmos falham nesse cenário. O primeiro compara os preços com o equilíbrio estático, mas esse equilíbrio já fica acima do preço competitivo quando a empresa pode "colher" clientes presos, o que esconde o sobrepreço. O segundo interpreta a reação a um corte de preço do rival como punição, mas essa reação aparece mesmo em competição normal. Os autores propõem uma correção simples: multiplicar a margem estática por um fator que considera a taxa de desconto da empresa e a fidelidade dos clientes.

Aplicado a depósitos bancários nos EUA, com estimativas de um estudo anterior baseado em dados de contas, o teste estático aponta uma margem de 421 pontos-base. A versão corrigida dá 70 pontos-base, perto dos 68 de um modelo dinâmico completo. Em simulações com dois vendedores, algoritmos de Q-learning que aprendem juntos cobraram 16,7% acima do preço competitivo sem custo de troca e 2,7% com custo alto. Contra um rival competitivo, o algoritmo ficou a até 1,6% do preço competitivo. Num cenário em que agentes de IA eliminam o custo de troca para parte dos clientes, o preço cai 3,7% sob competição, mas sobe 9,5% quando dois algoritmos de Q-learning definem os preços.

## O que muda para o seu negócio

- Se você usa precificação automática num mercado com clientes fiéis, acompanhe o preço contra um referencial competitivo, não só contra o do concorrente. Algoritmos que aprendem uns com os outros podem subir preços sem nenhum acordo explícito.
- Reguladores têm uma ferramenta nova para apontar sobrepreço algorítmico. Isso aumenta o risco concorrencial para quem usa o mesmo tipo de software que os rivais.
- Agentes que trocam de fornecedor em nome do consumidor não garantem preço menor. O resultado depende de como os vendedores precificam.
- São modelos e simulações com dois vendedores, não um teste em mercado real.
