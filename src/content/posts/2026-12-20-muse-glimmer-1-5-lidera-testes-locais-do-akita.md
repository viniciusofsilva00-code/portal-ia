---
titulo: "Muse Glimmer 1.5, modelo aberto de 30B da Meta, tira 100 no benchmark do Akita e vira o LLM local padrão na RTX 5090"
data: 2026-12-20T12:55:00-03:00
resumo: "Modelo denso de 29,6 bilhões de parâmetros, Apache 2.0 e treinado para NVFP4 fechou o benchmark-v3 em 30,7 minutos, metade do tempo do Qwen4-35B-A3B, com 61% menos tokens."
tags:
  - meta
  - modelos
  - open source
fontes:
  - nome: Fabio Akita (AkitaOnRails)
    url: https://www.akitaonrails.com/2026/12/19/muse-glimmer-1-5-o-novo-topo-dos-open-weight-locais/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Meta publicou em 19 de dezembro o Muse Glimmer 1.5, modelo multimodal denso de 29,6 bilhões de parâmetros com pesos abertos sob licença Apache 2.0, contexto nativo de 1 milhão de tokens e treinamento com quantization-aware training para NVFP4. Fabio Akita testou o modelo no mesmo dia numa RTX 5090 de 32 GB.

Os números de arquitetura relatados por ele: 52 camadas, 39 com janela deslizante de 2.048 tokens e 13 globais, o que deixa o KV cache em cerca de 6,9 KiB por token em int8. Há um drafter oficial para decodificação especulativa que propõe 16 tokens por vez, com média de 6,2 aceitos. Carregado no Basalt, ocupa 16,3 GiB de VRAM.

No benchmark-v3 do Akita, 18 tarefas em Ruby, Go, Rust e Python, o Glimmer fez 99,96 de média em 30,7 minutos, gerando 292 mil tokens. O Qwen4-35B-A3B, titular anterior, fez 99,87 em 63 minutos e 747 mil tokens; o Inkling 2 Mini, 94,3 em 34,1 minutos. A geração ficou entre 297 e 343 tokens por segundo, sem offload para a RAM. Segundo a Meta, o modelo marca 74,1% no DeepSWE v1.1.

O autor faz ressalvas: são testes dele, num repositório dele, com uma versão de desenvolvimento do Basalt. Os kernels NVFP4 exigem placas Blackwell, e os números para RTX 4090, 3090 e placas de 16 GB são estimativas. Para tarefas longas e ambíguas, ele diz que o modelo ainda não substitui os de fronteira.

## Por que importa

Um modelo de 30B com licença permissiva que cabe com folga numa GPU de consumidor e fecha tarefas de vários arquivos muda a conta de quem delega trabalho de código a modelos locais para economizar tokens de API. É também uma opção de fora dos laboratórios chineses nessa faixa, o que pesa para empresas com restrições de origem. Falta confirmação independente dos números.
