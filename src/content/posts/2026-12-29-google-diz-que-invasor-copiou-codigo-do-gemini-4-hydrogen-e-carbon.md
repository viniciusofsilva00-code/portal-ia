---
titulo: "Google diz que invasor copiou código do Gemini 4 Hydrogen e Carbon de um ambiente de testes no Natal"
data: 2026-12-29T15:20:00-03:00
resumo: "Invasor usou falha envolvendo credencial de funcionário para entrar num ambiente de testes nos dias 24 e 25. Google não diz se os pesos foram levados e comunicou o caso à SEC."
tags:
  - google
  - segurança
  - modelos
fontes:
  - nome: Google (The Keyword)
    url: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
  - nome: The Next Web
    url: https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach
  - nome: Olhar Digital
    url: https://olhardigital.com.br/2026/12/29/seguranca/hackers-roubam-codigo-de-dois-modelos-de-ia-do-google-durante-o-natal/
  - nome: Alphabet (SEC)
    url: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O Google publicou nesta terça (29) que um invasor obteve cópias de código de dois modelos, o Gemini 4 Hydrogen e o Gemini 4 Carbon. O post é assinado por Heather Adkins, vice-presidente de engenharia de segurança, e Chris Betz, CISO do Google Cloud. Segundo a empresa, a invasão aconteceu nos dias 24 e 25 de dezembro, num ambiente de testes na nuvem isolado, usado para testar modelos Gemini. O invasor explorou "uma vulnerabilidade envolvendo a credencial de um funcionário", e o Google não explica o que isso significa.

A empresa afirma não ter visto sinais de adulteração dos modelos, de participação de funcionários nem de acesso a dados de clientes, de usuários ou de treinamento. Diz ainda que não há indício de acesso a outros modelos, incluindo os da próxima geração ainda não lançados. O acesso foi bloqueado e o Google trabalha com as autoridades para identificar o responsável. A Alphabet também comunicou o caso à SEC como incidente de cibersegurança relevante.

O ponto mais importante continua em aberto: o comunicado fala em "cópias de código" e não diz se os pesos dos modelos foram levados. Como lembra o The Next Web, código descreve como o modelo é construído; com os pesos e computação suficiente, dá para rodar uma cópia. O Google também diz ter visto "várias tentativas" de acessar, destilar ou extrair código de modelos seus e de outras empresas. Segundo a Reuters, citada pelo Olhar Digital, a Mistral relatou dois dias antes um incidente de segurança em seus ambientes de teste. A agência não conseguiu dizer se os dois casos têm relação.

## Por que importa

Um grande laboratório confirmou o roubo de material de modelos de fronteira já lançados, e o invasor entrou por uma credencial, não por uma falha exótica de IA. Ambientes de teste costumam ter controles mais frouxos que a produção, e este caso mostra que para quem quer o modelo eles valem tanto quanto ela. Enquanto o Google não disser se os pesos saíram, não dá para medir o estrago: sem os pesos é perda de propriedade intelectual; com eles, alguém pode rodar o Carbon sem as salvaguardas que a própria empresa acabou de anunciar.
