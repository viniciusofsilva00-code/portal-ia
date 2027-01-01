---
titulo: "Anthropic admite que o Claude mandou títulos de conversas e localização para a Sift, empresa antifraude, de 2024 a 2026"
data: 2027-01-01T15:30:00-03:00
resumo: "Segundo o Axios, a Anthropic reconhece que enviou por engano títulos de conversas, projetos e arquivos à Sift, além de localização em alguns celulares. A OpenAI admitiu falha parecida no Codex."
tags:
  - anthropic
  - privacidade
  - segurança
  - openai
fontes:
  - nome: Olhar Digital
    url: https://olhardigital.com.br/2027/01/01/seguranca/anthropic-enfrenta-nova-crise-de-privacidade-apos-rastrear-usuarios-do-claude/
  - nome: The Verge
    url: https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

Três dias depois de tirar o módulo Umber Finch do Claude Desktop, a Anthropic enfrenta um segundo problema de privacidade. Uma apuração do Axios, repercutida pelo Olhar Digital e pelo The Verge, mostra que os apps do Claude tinham recursos da Sift, empresa americana de prevenção a fraudes. Antes do login, o app mandava à Sift identificadores do dispositivo. Depois do login, mandava também o identificador da conta.

O ponto mais sério é o que a própria Anthropic reconheceu: entre junho de 2024 e dezembro de 2026, títulos de conversas, projetos e arquivos criados no Claude foram compartilhados "inadvertidamente" com a Sift. Em alguns celulares com permissão de localização concedida ao app, dados de localização também foram enviados. Segundo a empresa, o conteúdo integral das conversas não saiu, e a Sift garantiu que não usa esses dados para treinar modelos próprios. A Anthropic diz que o envio "não deveria ter ocorrido", que está corrigindo o problema e que trabalha com a Sift para apagar os dados. A matéria não diz se os usuários afetados serão avisados.

O Axios também informa que a Anthropic removeu sem alarde, dois dias depois do Umber Finch, outro componente dos apps de Windows e macOS, o Glistening Summit. Ele examinava o hardware, inclusive a placa de vídeo, procurava sinais de automação e gerava uma impressão digital do dispositivo.

A OpenAI aparece na mesma reportagem. O app desktop do Codex enviava trechos de código ainda não salvos e, possivelmente, credenciais de um serviço de análise, mesmo com a coleta de dados desligada. A empresa atribui o caso a um erro de programação introduzido em junho de 2026, diz que desativou o recurso e que vai descartar os dados.

## Por que importa

Título de conversa não é metadado inocente. Ele costuma resumir o assunto ("contrato com fornecedor X", "sintomas de…"), e dois anos e meio de títulos associados a um ID de conta e, às vezes, à localização formam um perfil bem detalhado. Para quem usa o Claude no trabalho, a pergunta prática é se a Sift constava como suboperadora nos contratos e na política de privacidade. Se não constava, isso pode virar caso para a LGPD e o GDPR. Com o Codex no mesmo pacote, fica claro que telemetria em apps desktop de IA precisa de auditoria própria, e que não basta confiar no botão de desligar a coleta.
