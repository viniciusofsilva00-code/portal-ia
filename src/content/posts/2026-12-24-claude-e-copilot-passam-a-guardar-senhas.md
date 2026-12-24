---
titulo: "Claude passa a guardar senhas para tarefas no navegador, e Copilot vai sincronizar senhas do Edge a partir de janeiro"
data: 2026-12-24T14:45:00-03:00
resumo: "Anthropic libera logins salvos em beta nos EUA, com modo que dispensa aprovação; Microsoft adia para janeiro a sincronização opcional de senhas e histórico do Edge com o Copilot."
tags:
  - anthropic
  - microsoft
  - agentes
  - segurança
fontes:
  - nome: Claude (changelog)
    url: https://claude.com/changelog/saved-logins-for-browser-tasks
  - nome: Canaltech (IA)
    url: https://canaltech.com.br/inteligencia-artificial/claude-vai-lembrar-informacoes-de-login-entenda-possiveis-riscos/
  - nome: Windows Latest
    url: https://www.windowslatest.com/2026/12/22/microsoft-will-ask-you-to-voluntarily-sync-your-passwords-and-browsing-history-to-copilot-for-windows-11-from-january-if-you-use-edge/
  - nome: Canaltech
    url: https://canaltech.com.br/software/microsoft-quer-que-voce-compartilhe-senhas-e-historico-do-edge-com-o-copilot/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

Os dois maiores assistentes de uso pessoal estão resolvendo o mesmo gargalo dos agentes: a tela de login.

A Anthropic liberou em beta, em 18 de dezembro, logins salvos para as tarefas do navegador em nuvem do Claude. Vale para os planos Pro, Max e Ultra, só nos EUA e em liberação gradual, na web, no Mac e no iOS, no Claude e no Claude Duet. O navegador preenche a senha e, segundo a empresa, o modelo não enxerga o campo. No modo padrão, a senha fica travada pela passkey do usuário e cada login precisa de aprovação. No modo "Always allow", o Claude entra sem perguntar, inclusive em tarefas agendadas, e a própria Anthropic guarda a chave de criptografia. Muitos bancos e provedores de SSO ficam de fora. O Canaltech lembra que apagar a credencial não desloga na hora: o navegador pode seguir autenticado por até sete dias, e a documentação da empresa alerta para injeção de prompt.

A Microsoft, por sua vez, vai pedir que usuários de Windows 11 e macOS sincronizem senhas, dados pessoais, configurações e histórico do Edge com o app do Copilot, que tem navegador próprio para tarefas de agente. Segundo o Windows Latest, o recurso é opcional, foi adiado em 18 de dezembro e deve sair entre meados de janeiro e o fim de fevereiro de 2027. Dados de pagamento ficam fora da sincronização, e o Copilot pede permissão antes de preencher uma senha.

## Por que importa

Agente que não faz login não faz quase nada útil, então a pressão para entregar credenciais vai crescer. O risco muda de natureza: uma injeção de prompt num site passa a agir com sua conta, não só ler a página. Para quem adotar, o modo de aprovação a cada acesso e contas sem dados sensíveis são o mínimo; em empresas, vale decidir a política antes que os usuários decidam sozinhos.
