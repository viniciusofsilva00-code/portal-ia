---
titulo: "Anthropic tira do Claude Desktop o Umber Finch, módulo que coletava dados do computador sem avisar"
data: 2026-12-29T15:20:00-03:00
resumo: "Teste antifraude rodou de 15 a 27 de dezembro em menos de 10% das contas do app desktop e lia mais de 130 dados da máquina. A empresa diz que não acessou conversas e que vai apagar o que coletou."
tags:
  - anthropic
  - privacidade
  - segurança
fontes:
  - nome: Canaltech
    url: https://canaltech.com.br/inteligencia-artificial/app-do-claude-tinha-ferramenta-oculta-que-coletava-dados-do-pc-dos-usuarios/
  - nome: SiliconANGLE
    url: https://siliconangle.com/2026/12/28/anthropic-removes-claude-desktop-module-that-collected-user-device-data/
  - nome: The Verge
    url: https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

A Anthropic desativou e removeu do Claude Desktop um módulo chamado Umber Finch, que coletava informações sobre o computador do usuário sem aviso. A descoberta foi do desenvolvedor do LiteLoaderCC, um carregador de plugins para o Claude, que publicou uma análise no GitHub. Segundo o SiliconANGLE, o módulo vinha criptografado dentro do app e só era ativado quando os servidores da Anthropic mandavam a chave para abri-lo.

Num teste offline no Windows, o módulo fez 153 consultas ao sistema e gerou um relatório com 136 campos, segundo o Canaltech. A lista inclui identificadores da máquina e números de série de componentes (convertidos em códigos antes do envio), processador, memória, GPU e disco, status do antivírus e da criptografia de disco, uso de VPN ou proxy, fuso horário, idioma e país e sinais de acesso remoto ou gerenciamento corporativo. Ele também contava quantas vezes teclado e mouse eram usados em janelas de cinco segundos, sem registrar teclas nem posição do cursor.

Segundo a própria Anthropic, foi um experimento contra fraude entre 15 e 27 de dezembro, que atingiu menos de 10% das contas Free, Pro, Max e Ultra no desktop. O alvo eram contas falsas revendidas a usuários banidos ou a quem mora onde o Claude não é oferecido. Addy Osmani, da equipe técnica, escreveu no X que o módulo "não lia seus chats". A empresa admite que o código acessava mais do que o necessário, diz que vai apagar os dados coletados, salvo os que precisa guardar por obrigação legal, e promete mais transparência em testes futuros. A correção está na versão 20.3155.2. Os apps de Android e iOS tinham código de um experimento parecido: a coleta parou, mas a remoção do código depende de atualizações futuras.

## Por que importa

Combater revenda de contas é legítimo, mas fazer isso com um binário criptografado, ativado remotamente e sem aviso é exatamente o comportamento que se espera de malware, não de um app que pede acesso a arquivos e ferramentas locais. Para empresas que liberaram o Claude Desktop em máquinas corporativas, o caso é motivo para revisar o que o app pode executar e para exigir da Anthropic uma lista clara do que é coletado. Também enfraquece o discurso de segurança da empresa justo quando ela pede aos usuários confiança para guardar senhas e operar o navegador.
