---
titulo: "Inference Cooperative, cooperativa de IA governada pelos membros, cobra a partir de US$ 5 por mês e roda modelos como DeepSeek, GLM e Qwen"
data: 2026-12-25T15:45:00-03:00
resumo: "Projeto de Nathan Schneider com apoio da Metagov dá chat e API com 12 modelos em provedores com enclave ou retenção zero; a cota mensal é de US$ 15 para qualquer membro."
tags:
  - open source
  - privacidade
  - preços
  - infraestrutura
fontes:
  - nome: Inference Cooperative (documentação)
    url: https://docs.inference.coop/
  - nome: Inference Cooperative (modelos)
    url: https://docs.inference.coop/guides/models/
  - nome: Inference Cooperative (preços)
    url: https://docs.inference.coop/guides/pricing/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Inference Cooperative, um serviço de chat e API de IA que pertence aos próprios usuários, chegou à primeira página do Hacker News nesta sexta-feira (25). O projeto não é novo: foi lançado em setembro de 2026 por Nathan Schneider, cofundador do Social.coop e do Media Economies Design Lab, da Universidade do Colorado em Boulder, a partir de pesquisas da Metagov sobre infraestrutura digital democrática. A Metagov, uma organização sem fins lucrativos, é a patrocinadora fiscal, e as contribuições passam pelo Open Collective. Os membros aprovaram a primeira carta da cooperativa em outubro.

O modelo de cobrança é escalonado: a contribuição mínima é de US$ 5 por mês, sem teto, e todo membro recebe US$ 15 de crédito de uso mensal, não importa quanto pague. Quem quiser mais compra pacotes avulsos. Se o pagamento parar, há sete dias de carência e depois o acesso é pausado, com conta e créditos preservados.

O catálogo tem 12 modelos de chat, como DeepSeek V4.1 Flash (o padrão), GLM 5.3, Kimi K3.1 Pro, Qwen 3.5 122B, Gemma 4 31B e o suíço Apertus 70B, além de modelos de áudio, embeddings e imagem. Eles rodam em três provedores: a Tinfoil, que usa enclaves de hardware (TEE) com atestação remota, e as europeias GreenPT e Regolo, com energia 100% renovável e políticas de não retenção. Segundo a documentação, o gateway, hospedado na Suíça, não grava prompts nem respostas, só contagem de tokens e custo; o histórico do chat fica no servidor da cooperativa até o usuário apagar.

## Por que importa

É um teste prático de outra forma de comprar inferência: em vez de assinar um laboratório, um grupo divide o custo de modelos de terceiros, em geral de pesos abertos, e decide em conjunto onde eles rodam. A privacidade só é garantida pela arquitetura no caso da Tinfoil; nos outros dois provedores, depende de política e jurisdição, como a própria documentação admite. A cooperativa prevê rever a governança quando passar de 250 membros, o que mostra a escala atual do projeto.
