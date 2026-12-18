---
titulo: "OpenAI lança GPT-Live-1.2, que leva vídeo ao vivo e compartilhamento de tela ao modo de voz do ChatGPT"
data: 2026-12-18T13:30:00-03:00
resumo: "Novo modelo de voz full-duplex processa fala e vídeo ao mesmo tempo; vira padrão nos planos pagos, chega à API e substitui de vez o Advanced Voice no vídeo."
tags:
  - openai
  - modelos
  - produtos
  - agentes
fontes:
  - nome: OpenAI News
    url: https://openai.com/index/introducing-gpt-live-1-2
  - nome: TechCrunch (IA)
    url: https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A OpenAI lançou nesta quinta (18) o **GPT-Live-1.2**, nova versão do seu modelo de voz full-duplex. A novidade é o vídeo nativo: durante a conversa, o modelo processa continuamente a fala e os quadros da câmera ou da tela compartilhada do celular, decide sozinho quando falar e repassa raciocínios mais pesados para os modelos de fronteira. Os exemplos da empresa vão de corrigir uma postura de yoga a ler placas, traduzir cardápios e guiar a montagem de um móvel.

No ChatGPT, o GPT-Live-1.2 vira o modelo de voz padrão dos planos Plus, Pro, Business e Enterprise, com vídeo ao vivo e compartilhamento de tela no iOS e no Android. Free e Go recebem o **GPT-Live-1.2 Quip**, versão menor. Foram adicionadas 15 vozes, totalizando 41 em 11 idiomas. Vídeo e tela deixam de rodar no Advanced Voice, aposentado no começo do mês.

Na API, o modelo já sai com vídeo full-duplex, 40 vozes e um parâmetro novo, `speech_eagerness`, que controla a rapidez com que ele responde. O post não traz preços.

Segundo a própria OpenAI, o modelo empata ou supera todos os concorrentes avaliados em 4 de 5 benchmarks de vídeo e supera todos em 4 de 5 de voz, mas as tabelas completas não estão no texto. Clientes citados pela empresa relatam ganhos: a Fin fala em redução de uma ordem de grandeza nas alucinações, e a HubSpot diz que 79 de 80 pedidos falados foram delegados corretamente ao Breeze. A própria OpenAI admite que, com vídeo, o modelo pode perder movimentos rápidos, ler errado textos pequenos ou dizer que o usuário cumpriu um passo que ele pulou. O TechCrunch observa que não há números independentes.

## Por que importa

É a resposta direta ao Gemini Live Duplex 1, que o Google lançou dois dias antes: os dois maiores laboratórios agora vendem agentes que veem e falam ao mesmo tempo, inclusive via API. Para quem desenvolve atendimento por voz, o `speech_eagerness` e a delegação para modelos maiores são os pontos a testar. As limitações admitidas pela própria empresa indicam que usar isso em tarefas com consequência física, como manutenção, ainda pede supervisão.
