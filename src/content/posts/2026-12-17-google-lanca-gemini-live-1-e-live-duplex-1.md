---
titulo: "Google lança Gemini Live 1 e Gemini Live Duplex 1, modelo de voz que ouve, vê e fala ao mesmo tempo"
data: 2026-12-17T13:56:00-03:00
resumo: "Dois modelos de áudio e vídeo em tempo real: o Live 1, com 70+ idiomas para agentes de voz, e o Duplex 1, full-duplex e otimizado para inglês, ambos já na API."
tags:
  - google
  - modelos
  - agentes
  - produtos
fontes:
  - nome: Google (The Keyword)
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
  - nome: Google DeepMind
    url: https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google anunciou em 16 de dezembro dois modelos de conversa em tempo real, ambos derivados do Gemini 4 Live, lançado no começo do mês.

O **Gemini Live 1** (`gemini-live-1`) é o modelo de produção para agentes de voz: mais de 70 idiomas, mais de 2.000 vozes e narração mais fluida enquanto executa chamadas de ferramenta em várias etapas. Está no Google AI Studio, na Gemini API e começa a chegar ao Gemini Live no app do Gemini para celular, onde passa a cuidar de tarefas de forma assíncrona, inclusive depois que a pessoa desliga.

O **Gemini Live Duplex 1** (`gemini-live-duplex-1`) é full-duplex: processa o áudio que chega, o vídeo ao vivo e a própria fala como um fluxo contínuo. Isso permite sinais de escuta ("mm-hmm"), pausas no meio da frase e interrupções proativas, e o modelo continua olhando a câmera ou a tela enquanto fala. É "otimizado principalmente para inglês" e sai pela Live Interactions API, via WebRTC e WebSocket, com chamada de ferramentas assíncrona e grounding na Busca.

Segundo o próprio Google, o Duplex 1 lidera o Speech-to-Speech Index da Artificial Analysis (o Live 1 fica em 3º) e marca 88,4% de média no Full-Duplex-Bench v1.5; o Live 1 sobe de 79,2% para 88,0% no Tau-Bench 3.0 Voice, da Sierra. O cache implícito de contexto dá 95% de desconto nos tokens de entrada em cache; o post não traz os preços por token. Todo áudio gerado leva marca d'água SynthID, e a empresa diz ter adaptado avaliações de segurança para interações contínuas, já que um "mm-hmm" pode soar como concordância com algo nocivo.

## Por que importa

Full-duplex é o que separa um agente de voz que espera a vez de falar de um que conversa de fato, e até aqui isso era mais demo do que API. Com integrações prontas em LiveKit, Pipecat, Agora e Vercel, o custo de testar em atendimento cai bastante. O limite prático, por ora, é o idioma: para quem atende em português, o Duplex 1 ainda é aposta, e o Live 1 é o que dá para usar já.
