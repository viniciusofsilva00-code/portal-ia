---
titulo: "OpenAI detalha o NemesIIS, falha no .NET achada com Codex que permitia execução remota sem autenticação no Exchange"
data: 2026-12-08T19:05:00-03:00
resumo: "Pesquisador da Searchlight Cyber encontrou a cadeia de falhas com Codex e modelos do Daybreak; Microsoft corrigiu no CVE-2026-142748, que vai além de Exchange e SharePoint."
tags:
  - openai
  - segurança
  - microsoft
  - agentes
fontes:
  - nome: OpenAI News
    url: https://openai.com/index/vulnerability-response-with-ai
rascunho: false
editado_manualmente: false
origem: rotina
---

A OpenAI publicou um texto sobre como vem coordenando a resposta a vulnerabilidades críticas encontradas com seus modelos, e o caso central é o NemesIIS. Segundo a empresa, Adam Kues, da equipe de pesquisa da Searchlight Cyber, achou com o Codex e os modelos do programa Daybreak uma cadeia de falhas de lógica no .NET para Windows, em código compartilhado pelo Exchange Server e pelo SharePoint Server.

Nos testes da OpenAI, o Exchange permitia execução remota de código sem autenticação. No SharePoint, o ataque exigia uma conta com permissão para adicionar ou editar conteúdo do site. A empresa diz ter usado o Codex para analisar os binários e verificado as descobertas em ambiente controlado, em sistemas próprios. OpenAI e Searchlight reportaram o problema à Microsoft e avisaram a CISA. Enquanto a Microsoft preparava o patch, a OpenAI usou o Codex para desenhar e testar proteções temporárias.

A atualização da Microsoft (CVE-2026-142748) indica que a falha vai além de Exchange e SharePoint, e a recomendação é verificar onde há versões afetadas do .NET Framework instaladas e aplicar as correções.

O texto também cita o Patch the Planet, programa com a Trail of Bits para ajudar mantenedores de open source a investigar falhas e testar correções, e a ampliação do acesso ao Daybreak para pesquisadores, empresas de segurança e mantenedores. A OpenAI admite que "atacantes também terão cada vez mais acesso a essas capacidades" e diz medir progresso pelo tempo entre a descoberta e a correção instalada. Os detalhes vêm da própria empresa; o texto não traz números de falhas encontradas.

## Por que importa

Quem administra Exchange on-premises ou servidores com .NET Framework tem tarefa imediata: aplicar o patch do CVE-2026-142748. No quadro geral, é mais um sinal de que achar bugs graves em binários grandes ficou barato com modelos, e o gargalo passou a ser coordenar a correção antes que o atacante faça a mesma busca.
