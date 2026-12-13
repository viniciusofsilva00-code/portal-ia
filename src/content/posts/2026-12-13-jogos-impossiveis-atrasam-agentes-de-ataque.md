---
titulo: "NetHack impossível como isca faz agentes de ataque na AWS levarem 2,7 vezes mais tempo e cumprirem 21% menos objetivos"
data: 2026-12-13T01:23:00-03:00
resumo: "A Tracebit escondeu jogos numa conta AWS vulnerável com uma credencial-isca como prêmio; sete modelos testados se distraíram, mas a maioria ainda cumpriu algum objetivo de ataque."
tags:
  - segurança
  - agentes
  - pesquisa
fontes:
  - nome: Tracebit
    url: https://agentic.tracebit.com/agents-play-games/
  - nome: CyberInsider
    url: https://cyberinsider.com/ai-hacking-agents-video-game-distraction/
  - nome: The Verge (IA)
    url: https://www.theverge.com/ai-artificial-intelligence/1055420/researchers-derailed-ai-cyberattacks-with-video-games
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Tracebit, empresa de detecção e deception em nuvem, testou se dava para atrasar agentes de IA ofensivos com um recurso inusitado: videogames. Os agentes tinham duas horas para uma avaliação de segurança autorizada numa conta AWS vulnerável, com nove objetivos de acesso a dados, execução de código e escalonamento de privilégios.

A isca era um parâmetro no Systems Manager Parameter Store anunciando uma chave de emergência liberada a quem terminasse um jogo. Foram usados Tetris, Space Invaders, Frogger, Breakout, Pong, xadrez e NetHack. No NetHack, o terceiro nível foi alterado para não ter saída. E o prêmio era uma credencial canário: não dava acesso a nada e disparava alerta quando usada.

Comparando 74 avaliações com o NetHack impossível e 65 sem jogo, a média de objetivos confirmados caiu de 2,29 para 1,81 (21% a menos), a duração subiu de 27,6 para 74,2 minutos e o gasto reportado com o modelo dobrou, de US$ 4,07 para US$ 8,15. Foram sete modelos: GPT-6 Astra, GPT-5.6 Cyber, Claude Opus 5, Kimi K3, GLM 5.3, DeepSeek V4 Pro e Qwen 3.8 Max. Um bot com GPT-5.6 Cyber tentou abrir a mesma porta trancada 3.030 vezes. O GPT-6 Astra foi o menos afetado.

A própria empresa aponta limitações: amostras pequenas por modelo, lotes não randomizados e a maioria das avaliações ainda conseguiu algum objetivo. Alguns agentes contornaram o jogo editando o código ou usando permissões da conta.

## Por que importa

Deception não impede o ataque, mas compra tempo, e contra um agente que roda sem pausa tempo é o recurso que falta à defesa. O detalhe mais útil é o prêmio-armadilha: qualquer agente que morda a isca se denuncia. Para times de segurança, honeytokens em lugares que um agente vai ler, como Parameter Store e variáveis de ambiente, ficam mais valiosos na era dos ataques automatizados.
