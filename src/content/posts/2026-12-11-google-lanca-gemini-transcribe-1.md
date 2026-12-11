---
titulo: "Google lança Gemini Transcribe 1 e Transcribe Live 1, com vocabulário personalizado de até 1.000 termos e áudio telefônico de 8 kHz"
data: 2026-12-11T00:57:00-03:00
resumo: "Os novos modelos de fala para texto substituem o Gemini 3.5 Transcribe, chegam à API, ao app Gemini e às legendas do YouTube e, segundo o Google, têm WER de 2,2% em lote."
tags:
  - google
  - modelos
  - produtos
fontes:
  - nome: Google (The Keyword)
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/
  - nome: Google DeepMind
    url: https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/
  - nome: The Verge
    url: https://www.theverge.com/news/1053977/google-gemini-transcribe-live-1-ai-audio-model
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google lançou dois modelos de transcrição que substituem a linha Gemini 3.5 Transcribe e estreiam um novo esquema de nomes para os modelos de áudio do Gemini.

O **Gemini Transcribe Live 1** é o modelo de streaming. Foi feito para agentes de voz em cascata e ligações ao vivo, aceita áudio telefônico de 8 kHz, cobre 88 idiomas e, segundo o Google, reconhece melhor respostas curtas com ruído e sequências alfanuméricas, como números de conta. O **Gemini Transcribe 1** trabalha em lote: aceita gravações de até 8 horas, devolve timestamps por palavra, separa até 8 falantes em áudios de menos de 15 minutos, cobre 93 idiomas e processa cerca de 30% mais rápido que o antecessor.

Os dois aceitam vocabulário personalizado de até 1.000 termos por requisição, pensado para nomes de remédios, tickers e citações jurídicas, e identificam o idioma automaticamente. Nos números divulgados pela empresa, o Transcribe 1 tem WER de 2,2% no ranking da Artificial Analysis (o anterior marcava 2,6%), e o Live 1 tem 2,6% em streaming, em terceiro lugar. No Voice Arena, o Live 1 aparece em primeiro em WER e em precisão de entidades.

Os modelos já estão na Gemini API, no AI Studio e no Google Cloud, além do app Gemini e das legendas automáticas do YouTube; Chrome e Antigravity recebem em seguida. Pipecat, Agora, LiveKit e Stream já integraram o Live 1. O Google não informou preços.

## Por que importa

Quem monta agentes de voz em pipeline (ASR, LLM e TTS) ganha uma opção de ASR com biasing de vocabulário e suporte a telefonia, dois pontos em que a transcrição costuma falhar em atendimento. Os benchmarks são os escolhidos pelo próprio Google, e sem preço publicado não dá para comparar o custo com Deepgram, AssemblyAI ou Whisper hospedado. Vale testar com áudio real em português antes de trocar.
