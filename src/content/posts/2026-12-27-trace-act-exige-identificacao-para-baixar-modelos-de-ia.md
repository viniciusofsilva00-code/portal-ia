---
titulo: "TRACE Act, projeto bipartidário nos EUA, quer cadastro com identidade para baixar modelos de IA de origem estrangeira"
data: 2026-12-27T14:10:00-03:00
resumo: "Projeto de Gottheimer e Moolenaar obriga plataformas como repositórios de modelos a verificar quem baixa e quem sobe modelos e derivados de 'entidades estrangeiras de preocupação'."
tags:
  - regulação
  - open source
  - china
  - privacidade
fontes:
  - nome: Biometric Update
    url: https://www.biometricupdate.com/202612/us-bill-would-require-identity-checks-to-download-certain-ai-models
rascunho: false
editado_manualmente: false
origem: rotina
secao: noticias
---

O projeto de lei TRACE Act (H.R. 11301) foi apresentado em 9 de dezembro na Câmara dos EUA pelo democrata Josh Gottheimer e pelo republicano John Moolenaar, que preside o comitê especial sobre a China. Ele está na Comissão de Energia e Comércio e repercutiu no Hacker News nesta semana a partir de uma reportagem do Biometric Update.

O texto mira modelos, agentes autônomos e ferramentas de "foreign entities of concern" e também seus derivados, inclusive os feitos por fine-tuning, distilação, merge ou quantização. Com isso, desenvolvedores americanos que adaptam esses modelos também ficam no alcance. Para entrar na regra, o modelo de base precisa passar de um limite de parâmetros, que o Departamento de Comércio definiria em até um ano e revisaria anualmente, ser designado individualmente pelo secretário de Comércio ou ser declarado por quem o publica como voltado a operações cibernéticas ofensivas ou armas químicas, biológicas, radiológicas ou nucleares.

Quem baixa teria de informar nome, país, organização, e-mail e telefone verificados e, quando houver, dados de pagamento. Quem publica, se pessoa física, teria de apresentar documento oficial. As plataformas guardariam registros com data, hora, IP e modelo. As multas chegam a US$ 50 mil por violação para plataformas e US$ 10 mil para usuários que mentirem. O texto proíbe vender os dados ou usá-los para anúncios e treino de IA, mas permite mantê-los por até dois anos após o último acesso.

Moolenaar diz que as plataformas precisam "know their customers". Do outro lado, a Open Source AI Defense, liderada por Eric S. Raymond, e a Fight for the Future fazem campanha contra. Matthew Lane, da Fight for the Future, chama o projeto de "a Trojan Horse for Big AI".

## Por que importa

O alvo declarado são modelos chineses, mas a cadeia de derivados inclui boa parte do ecossistema aberto, já que muitos fine-tunes populares partem de Qwen, DeepSeek ou GLM. Se o projeto avançar, repositórios como o Hugging Face passariam a operar com KYC, o que encarece o acesso e cria uma base sensível de dados de pesquisadores. Os críticos têm um ponto que o texto não resolve: quem quer abusar de um modelo de pesos abertos consegue baixá-lo de espelhos fora dos EUA. Por enquanto é só um projeto em comissão, sem votação marcada.
