---
titulo: "Google lança Gemini 4 Live, com primeira resposta em 0,39 s, e Gemini 4 Live Translate"
data: 2026-12-03T09:55:00-03:00
resumo: "Os novos modelos de voz substituem Gemini 3.8 Live e 3.5 Live Translate; segundo o Google, o Live ficou mais de três vezes mais rápido e a tradução caiu de 3,2 s para 1,83 s de espera inicial."
tags:
  - google
  - modelos
  - produtos
fontes:
  - nome: Ars Technica (IA)
    url: https://arstechnica.com/ai/2026/12/google-reveals-gemini-4-live-and-gemini-4-live-translate-with-a-major-speed-boost/
  - nome: The Verge (IA)
    url: https://www.theverge.com/tech/1048977/google-gemini-4-live-launch
rascunho: false
editado_manualmente: false
origem: rotina
---

O Google anunciou em 2 de dezembro o Gemini 4 Live e o Gemini 4 Live Translate, modelos de áudio que substituem o Gemini 3.8 Live e o Gemini 3.5 Live Translate. Os números abaixo são da própria empresa, relatados pela Ars Technica.

O Gemini 4 Live seria mais de três vezes mais rápido que o antecessor, com latência de 0,39 segundo até a primeira resposta. Parte da sensação de fluidez vem de um truque: quando o pedido exige mais processamento ou várias chamadas de ferramenta, o modelo responde de imediato com uma confirmação enquanto a tarefa roda em paralelo. Desenvolvedores podem ajustar o nível de thinking durante a sessão, e o processamento de vídeo melhorou a ponto de o modelo falar por conta própria quando a cena muda.

O Live Translate, que cobre mais de 70 idiomas, reduz a espera inicial de 3,2 s para 1,83 s. No benchmark S2S AutoMQM, de qualidade de tradução, marcou 0,64 contra 0,54 do anterior; nos testes do Google, o Qwen 3.8 fica um pouco à frente (0,66), mas com quase o dobro de latência.

Para desenvolvedores, há mais de 2.000 vozes prontas no AI Studio e na Gemini Live API, e clonagem de vozes customizadas para quem paga por rate limits maiores. No app, surgem sotaques locais em seis países, incluindo o Brasil.

O Live chega ao app Gemini, Antigravity, Busca, AI Studio e API; o Translate, ao Google Tradutor, AI Studio, API e Google Meet (com assinatura de IA). Ambos rodarão nos óculos inteligentes do Google, que chegam em 10 de dezembro.

## Por que importa

Em voz, latência é o produto: abaixo de meio segundo a conversa deixa de parecer walkie-talkie. Para quem constrói agentes de atendimento ou tradução, a combinação de API, vozes prontas e thinking ajustável reduz a distância entre demo e produção. Vale notar que os ganhos de qualidade são medidos pelo próprio Google e que, no benchmark de tradução, o Qwen 3.8 ainda fica à frente em qualidade, ainda que mais lento.
