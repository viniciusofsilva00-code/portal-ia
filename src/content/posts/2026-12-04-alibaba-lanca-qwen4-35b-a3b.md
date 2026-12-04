---
titulo: "Alibaba lança o Qwen4-35B-A3B com pesos abertos, e o modelo vira o novo titular local nos testes do Akita"
data: 2026-12-04T16:30:00-03:00
resumo: "MoE multimodal com ~3,8B parâmetros ativos, contexto de 1M tokens e licença Apache-2.0; numa RTX 5090 fez 99,9 no benchmark do Akita, contra 98,4 do Qwen3.8 Flash-Next."
tags:
  - modelos
  - open source
  - pesquisa
fontes:
  - nome: Hugging Face Blog
    url: https://huggingface.co/blog/qwen4
  - nome: Fabio Akita (AkitaOnRails)
    url: https://www.akitaonrails.com/2026/12/04/llm-open-source-benchmark-qwen-4-35b-o-novo-campeao/
rascunho: false
editado_manualmente: false
origem: rotina
---

O time Qwen, da Alibaba, lançou nesta sexta (4) o Qwen4-35B-A3B, com suporte desde o primeiro dia no ecossistema da Hugging Face. É um Mixture-of-Experts nativamente multimodal (entra texto, imagem e vídeo; sai texto) com cerca de 35B parâmetros principais e ~3,8B ativos por token, mais uma tabela de ~20,5B parâmetros de Per-Layer N-gram Embedding, somando ~56B no total. São 256 experts, com 8 roteados mais um compartilhado por token, e janela de contexto de 1M tokens. A licença é Apache-2.0.

A arquitetura alterna três camadas de Gated DeltaNet com uma de atenção esparsa própria (Qwen Sparse Attention), padrão repetido dez vezes. Há checkpoints em BF16, FP8, OMLX e GGUF, níveis de esforço de raciocínio ("xhigh", "high", "low" e "off") e um drafter de Multi-Token Prediction. Segundo o post, numa H200 o vLLM entrega ~330 tokens/s em requisição única. O blog não traz números de benchmark no texto, só a afirmação de que o modelo é comparável ao Qwen3.8-Flash-Next, bem maior.

Fabio Akita testou no mesmo dia a quantização UD-IQ4_NL da Unsloth (33,1 GB) numa RTX 5090. No benchmark-v3 dele, de 18 tarefas, o Qwen4 fez média 99,9, contra 98,4 do Qwen3.8 Flash-Next e 94,3 do Inkling 2 Mini, sem timeouts e 17% mais rápido em tempo total que o Qwen3.8. A geração ficou entre 198 e 239 tok/s. O autor aposentou o Qwen3.8, mas ressalva que o Qwen4 raciocina mais (gerou ~204k tokens contra ~98k no hard canary) e que os testes do benchmark v4 ainda não foram rodados.

## Por que importa

Um modelo que cabe inteiro em 32 GB de VRAM e empata com o anterior de 125B dispensa os truques de offload de experts para RAM, o que simplifica bastante rodar código e agentes localmente. A licença Apache-2.0 deixa o uso comercial sem amarras. O custo é verbosidade: mais tokens de raciocínio significam mais tempo de relógio, e os números oficiais da Alibaba ainda precisam de avaliação independente além do teste de uma pessoa.
