---
titulo: "Paper em destaque no Hacker News detecta voz com 18 KiB de C, sem rede neural, e supera o Silero em parte dos testes"
data: 2027-01-02T14:10:00-03:00
resumo: "O code-vad usa 857 parâmetros gaussianos e um HMM, roda 801 vezes mais rápido que o tempo real em um núcleo e ainda perde para modelos neurais em áudio real e em ruído de conversa."
tags:
  - pesquisa
  - agentes
fontes:
  - nome: arXiv
    url: https://arxiv.org/abs/2612.49265
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

Um preprint publicado no arXiv em 30 de dezembro passou dos 100 pontos no Hacker News com uma proposta fora da moda: detectar quando alguém está falando (voice activity detection, ou VAD) sem rede neural. O code-vad, de Jiasheng Zhuang, Yuan-Hang Zhang e Xinghan Chen, é uma biblioteca em C99 com 1.532 linhas e 17,9 KiB depois do strip. Não usa runtime nem faz alocação de memória por frame e processa áudio de 16 kHz em frames de 10 ms, em streaming.

O que o sistema aprende cabe em 857 parâmetros gaussianos de forma fechada, 1,29 KiB. Na prática, é estatística clássica: um classificador QDA com 13 classes, pistas de variação de pitch, harmônicos e estimativa de ruído, tudo combinado num HMM de dois estados. Os autores dizem que a biblioteca tem 0,79% do tamanho dos pesos do Silero v5 e é 2,8 vezes menor que o WebRTC VAD. Em um núcleo, roda cerca de 801 vezes mais rápido que o tempo real.

Na divisão de desenvolvimento, o code-vad teve 0,0777 de falsos alarmes com 5% de perdas, contra 0,0887 do Silero v5, e ROC-AUC de 0,9764 contra 0,9684. Com 1% de perdas, a taxa de falsos alarmes foi menos da metade da do Silero. Os próprios autores admitem que esse conjunto influenciou escolhas de projeto e que o teste num conjunto isolado ainda não saiu. Em áudio do mundo real e em ruído de várias vozes ao fundo (babble), os modelos neurais ainda ganham: AUC de 0,850 contra 0,902 e de 0,724 contra 0,779. A página do arXiv não traz link para o código.

## Por que importa

O VAD decide quando um agente de voz deve ouvir e quando deve responder, e costuma rodar em dispositivos com pouca memória. Um detector pequeno, auditável e sem dependências facilita uso embarcado e depuração. A perda em áudio real, porém, mostra que ainda não dá para trocar o Silero em produção sem testar com os seus próprios dados. Também vale esperar o teste no conjunto isolado e a publicação do código.
