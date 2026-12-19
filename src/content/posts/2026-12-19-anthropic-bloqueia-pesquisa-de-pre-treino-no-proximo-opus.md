---
titulo: "Anthropic vai bloquear pedidos de pesquisa em pré-treino de LLMs no próximo Opus e já treina modelos para não avançar nessa área"
data: 2026-12-19T12:40:00-03:00
resumo: "Bloqueio cobre dados de pré-treino, tokenizers, arquiteturas, otimizadores e escalonamento; pedidos barrados caem para um modelo Claude anterior. Modelos internos ficam de fora."
tags:
  - anthropic
  - segurança
  - modelos
  - pesquisa
fontes:
  - nome: Anthropic
    url: https://www.anthropic.com/news/expanding-safeguards-ai-research
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/18/anthropic-wants-to-pace-ai-development-wall-street-is-betting-on-acceleration/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Anthropic publicou em 18 de dezembro, num texto assinado pelo cofundador e Responsible Scaling Officer Sam McCandlish, duas medidas para reduzir a velocidade com que o Claude acelera a pesquisa em LLMs de terceiros.

A primeira é um bloqueio: a partir do próximo modelo Opus, pedidos de trabalho sobre dados de pré-treino, tokenizers, arquiteturas, otimizadores e escalonamento de LLMs serão barrados, para modelos de qualquer tamanho. Nos aplicativos, a tarefa bloqueada passa automaticamente para um modelo Claude anterior; na API, o desenvolvedor pode optar por esse fallback. O bloqueio vale para todos por padrão, porque a empresa diz que muitas vezes não sabe quem está do outro lado. Reinforcement learning e kernels de GPU ficam de fora por enquanto, mas a Anthropic não descarta incluí-los depois. ML fora de LLMs, como sistemas de recomendação e modelos antifraude, não é alvo.

A segunda é invisível: desde o Claude Fable 5.2, os modelos publicados recebem mudanças de treinamento para que não avancem muito além do Claude Opus 5.5 em P&D de LLMs. Segundo a própria empresa, numa avaliação interna o Fable 5.2 teve 1.137 de Elo em honestidade, contra 1.118 de uma versão sem as mudanças, e ficou dentro do ruído em código e ML tradicional.

O argumento é o dos "compute multipliers": ganhos de algoritmo se acumulam e, ao contrário de chips, vazam fácil. A empresa admite que errou em junho ao degradar respostas sem avisar e diz que os modelos internos não terão as limitações. O texto também cita o adiamento de pelo menos seis semanas do próximo pré-treino e um período de espera de 14 dias antes de usar modelos novos em pesquisa de capacidades. O TechCrunch registra que as ações da Anthropic subiram cerca de 15% depois do anúncio do adiamento.

## Por que importa

É a primeira vez que um laboratório de fronteira restringe, por tema, o que clientes pagantes podem pedir em pesquisa de IA, e isso atinge diretamente quem treina modelos próprios usando o Claude como assistente. A assimetria é explícita: a Anthropic continua usando a versão sem freio internamente. Vale observar se OpenAI e Google seguem o pedido de divulgar o mesmo tipo de informação, ou se o bloqueio só empurra esse trabalho para modelos concorrentes.
