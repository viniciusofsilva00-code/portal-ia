---
titulo: "Codex Cloud passa a mostrar preview interativo de apps de iPhone e iPad no navegador, sem Xcode"
data: 2026-12-29T15:20:00-03:00
resumo: "Recurso para assinantes Plus, Pro e Business roda o app num ambiente na nuvem e mostra ao lado do chat. Só cobre parte do SwiftUI, e compilar, assinar e instalar ainda exige Mac."
tags:
  - openai
  - agentes
  - produtos
  - apple
fontes:
  - nome: OpenAI Help Center
    url: https://help.openai.com/en/articles/20001545-using-codex-cloud
  - nome: 9to5Mac
    url: https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/
  - nome: The Decoder
    url: https://the-decoder.com/openais-codex-cloud-brings-live-previews-of-iphone-and-ipad-apps-to-your-browser/
  - nome: Tecnoblog
    url: https://tecnoblog.net/noticias/chatgpt-permite-testar-apps-para-iphone-sem-precisar-de-um-mac/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A OpenAI anunciou no dia 28 que o Codex Cloud agora mostra um preview interativo de apps de iPhone e iPad enquanto eles são desenvolvidos. O fluxo é simples: no Codex, dentro do ChatGPT (no desktop ou no próprio iPhone), o usuário escolhe um ambiente na nuvem, descreve o app e pede para ver o resultado. O preview aparece ao lado do chat, dá para tocar nos controles e pedir mudanças, e cada alteração pode ser testada assim que o Codex termina.

Na demonstração da OpenAI descrita pelo 9to5Mac, o pedido "adicione backflips ao meu jogo de iOS" fez o Codex editar o arquivo `Tricks.swift` e criar um botão de Flip num jogo de snowboard. No iPhone, basta entrar com a conta dona do ambiente e abrir o link privado que aparece no chat. O link abre o preview, mas não instala o app no aparelho.

O recurso está disponível para assinantes do ChatGPT Plus, Pro e Business com acesso ao Codex Cloud. Os limites estão na documentação da empresa: o preview roda no navegador e suporta só um subconjunto do SwiftUI; apps de Android e Apple Watch não são suportados; e para compilar, assinar e instalar o app nativo continua sendo preciso um Mac com Xcode. O 9to5Mac lembra que a Apple já reclamou da forma como apps de vibe coding como o Replit lidavam com previews no iPhone, e que rodar o preview no navegador é uma forma de contornar isso.

## Por que importa

Para prototipar interface de iOS, o Mac deixa de ser obrigatório no começo do ciclo: dá para testar uma ideia de tela pelo celular antes de abrir o Xcode. Mas isso não substitui o Simulator: com só parte do SwiftUI e sem APIs nativas, quem depende de câmera, notificações ou frameworks específicos vai bater no limite rápido. Na prática, a OpenAI está levando o Codex para o público de vibe coding que hoje usa Replit, Lovable e afins, e no terreno da Apple.
