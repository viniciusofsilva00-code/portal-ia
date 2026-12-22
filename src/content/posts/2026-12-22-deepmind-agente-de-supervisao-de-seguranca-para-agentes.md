---
titulo: "Google DeepMind põe um supervisor de segurança entre agentes de IA e suas ações, começando pelo modo Auto do Antigravity"
data: 2026-12-22T15:05:00-03:00
resumo: "Sistema híbrido, majoritariamente determinístico, decide permitir, perguntar ou negar cada ação; Google diz que reduziu ataques em 4x frente a um monitor só de IA e já protege uso interno."
tags:
  - google
  - segurança
  - agentes
fontes:
  - nome: Google DeepMind
    url: https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google DeepMind apresentou um agente de supervisão de segurança que avalia, em tempo real, o que agentes autônomos vão fazer antes que façam. O texto, assinado por Pushmeet Kohli e Raluca Ada Popa e acompanhado de um white paper, descreve o sistema como uma camada a mais, ao lado de salvaguardas do modelo, isolamento, prevenção de vazamento de dados e controle de identidade.

A diferença em relação a filtros de prompt é que ele olha ações reais ao longo de fluxos de vários passos. O desenho é híbrido: código determinístico toma a maior parte das decisões e um modelo de IA só é chamado para tarefas específicas. Cada ação recebe um de três vereditos: permitir, perguntar ou negar. Trabalho rotineiro passa sem aviso; ações de alto risco, como mandar dados para um site desconhecido ou apagar trabalho não salvo, param para aprovação ou são bloqueadas. O sistema também confere código contra o Open Source Insights do Google antes de executar, rastreia a origem de arquivos e dados na sessão para pegar ataques em várias etapas e protege contra comandos difíceis de desfazer.

Os resultados são do próprio Google: 4x menos ataques bem-sucedidos que um monitor puramente baseado em IA, quase 3x menos injeções de prompt nas avaliações da Gray Swan AI com um agente sobre o Gemini 3.8 Flash, e metade dos ataques em red teaming automatizado. Nos fluxos internos, quase 99% das ações passam sem interrupção. O supervisor já cobre dezenas de milhões de ações de desenvolvedores no Google e começa a chegar ao modo Auto do Antigravity e à execução de código no app Gemini.

## Por que importa

Depois do AI-Hulud e de agentes de compra enganados por anúncios, fica claro que confiar no próprio modelo para se policiar não basta. A escolha do Google, regras determinísticas na maior parte das decisões e IA só onde precisa, é um padrão que qualquer time rodando agentes pode copiar. A taxa de 99% sem interrupção é o número que decide se a camada é usável no dia a dia.
