# Diário de evolução

Uma entrada por rodada: o que foi tentado, o que o dono do gosto disse e o que fica de lição. A mais nova no fim.
Serve para não repetir erro e para medir se o trabalho está melhorando.

## 26/11/2026: redesenho da entrada de um portal de cibersegurança

| # | O que foi feito | Retorno | Lição |
|---|---|---|---|
| 1 | Protótipo "universo" em HTML solto, substituindo a tela | A tela atual já era boa; só tinha informação demais | Metáfora não é para ser literal; melhorar em vez de trocar |
| 2 | Só topo e ícone, movendo tema e idioma sem pedido | "Só isso?"; mexeu no que não devia | Entregar o pedido inteiro e nada fora dele |
| 3 | Login com varredura, radar, anéis, feixe e card inclinando | Estranho, informação demais, "parece que uma criança fez" | Um movimento só |
| 4 | Tudo parado | Simples demais; ícone cortado; título parou de reagir | Sobriedade não é imobilidade |
| 5 | Linha de defesa em 4 etapas, após estudar uma referência | Avançou | Movimento precisa contar uma história |
| 6 | Estudo de 4 sites e criação da Sentinela (nuvem de pontos) | Aprovada com entusiasmo: "essa coisa única" | Ter um material próprio vale mais que juntar efeitos |
| 7 | Cena única, Sentinela ligada ao card, idioma compacto | Aprovado ("perfeito"), mas a grade do fundo denunciava a referência | Testar o código real achou o que o olho no código não acharia |
| 8 | A skill ganhou técnicas, diário, motor genérico de nuvem, bancada de teste e conferidor de publicação | Pedido: registrar o aprendizado para guardar no GitHub e treinar | Conhecimento sem ferramenta se perde; testar a ferramenta do zero achou a falha de fonte |
| 9 | Grade trocada pelo Horizonte (mundo de pontos) e validação do SSO trazida para a mesma cena | Pediu para seguir para a página inicial | Inspiração não pode deixar impressão digital; o protagonista também serve para mostrar estado real |
| 10 | Página inicial: Sentinela mostrando o estado real, comandada pelos blocos que já existiam | Pediu as duas melhorias sugeridas, ícone no Início, rolagem interativa e menu menos genérico | Dentro do produto a figura informa; ler o backend antes de escrever frases de estado |
| 11 | Idade do dado, carregamentos com a Sentinela, ícone próprio, menu em linha de nós e mundo guiado pela rolagem | Rolagem "top", menu aprovado; apontou piscada, ícone parecido com outro site e rodapé quadrado | Efeito bom no trabalho diário é o que custa zero parado; bancada com a moldura inteira mostra o menu e a área que rola de verdade |
| 12 | Piscada corrigida com linha do tempo gravada; novo ícone com três opções; rodapé arredondado; recolher/expandir com onda | "Perfeito"; pediu a mesma identidade nos módulos | Meu carregador animado ajudou a causar a piscada: abertura se testa gravando, não olhando o resultado final |
| 13 | Identidade no primeiro módulo interno, só aparência e com classe de escopo | Pediu o mesmo em outro módulo | Padrão barato e seguro para os próximos módulos |
| 14 | Identidade num segundo módulo, na gestão e numa página pública estática | A confirmar | Página sem login pede script próprio e mínimo, com a lógica comprovadamente intacta |
| 15 | Animação do menu refeita sem mudar largura a cada quadro | Sentiu travada no clique | Erro meu: provei "suavidade" contando quadros numa máquina rápida; o certo é medir trabalho refeito por clique |
| 16 | Página pública com logo em pontos, mundo guiado pela rolagem e história presa; painel de ação em massa | Pediu o mundo mais alto, sem o botão extra, ícone centralizado, logo com mais pontos e mais novidades | O motor genérico da skill foi reaproveitado em outra tela: a primeira vez que ela economizou trabalho de verdade |
| 17 | Mundo visível no topo, logo com 10 mil pontos, luz no chão, letreiro e atalho | "Beleza"; pediu a identidade em mais um módulo | O defeito no celular (toque deformando a logo) só apareceu porque o resultado estranho foi investigado, não aceito |
| 18 | Identidade em módulo que divide o estilo base com outras cinco telas | "Pronto"; pediu o próximo módulo, com o ícone dele no cabeçalho | Classe de adesão: o próximo módulo da mesma família custa quase nada |
| 19 | Identidade em outro módulo (duas telas) com o ícone do produto no cabeçalho | Pediu o próximo módulo | A conferência de colisão achou um layout que já se sobrepunha antes da mudança |
| 20 | Módulo da mesma família aderiu à classe de estilo já pronta | Pediu o escuro como padrão para todos | Previsão confirmada: com classe de adesão, o módulo seguinte custou poucas linhas |
| 21 | Escuro como padrão do produto, com troca segura para quem já usava | Seguiu para a última tela da fase | O comando de publicação com migração faria mais do que o nome diz |
| 22 | Identidade na gestão de usuários; encerramento da primeira fase visual | A confirmar | Registrar o que tem e o que não tem a identidade para retomar sem redescobrir |

Também aprovado no caminho: a transição "cofre" depois do login e o portal se montando.

**O que mudou o resultado**
1. Estudar referências observando o comportamento (repouso, mouse, rolagem), não só a aparência.
2. Escolher **uma** ideia ligada ao produto.
3. Rodar o código de verdade e olhar a imagem antes de entregar.
4. Registrar o retorno com as palavras de quem avaliou.

## Tela de permissões (quem vê o quê)

- Duas leituras da mesma informação: "por pessoa" (editar o que alguém vê) e "por item" (quem vê isto, e liberar para vários de uma vez). Com muitos itens, agrupar em cartões por grupo, com "grupo inteiro" e busca.
- Antes de salvar, escrever em uma frase o resultado ("Vê somente: ...") e destacar em cor de alerta quando a escolha deixa a pessoa sem nada.
- No celular, as duas colunas viram lista e detalhe, com botão de voltar.
- Esconder um botão não é permissão: a regra fica no servidor, filtrando na origem, e o teste mais forte usa dados com uma marca única no lado proibido e procura essa marca em toda resposta. Conferir também que o teste falha quando o filtro é desligado de propósito.

## Ferramenta de varredura de rede (tela densa, cheia de tabelas)

- Já usava boa parte da identidade por baixo (tokens de cor, Badge/Drawer/componentes compartilhados) — faltava só o
  cabeçalho "vivo" (brilho que segue o cursor, igual já aprovado em outro módulo) e um indicador de "em andamento"
  sem apelar pra metáfora óbvia do produto.
- Para ferramenta de varredura de porta: NUNCA usar radar/anéis/feixe girando, mesmo sendo a metáfora mais óbvia —
  já foi reprovado antes ("parece site de criança"), e aqui seria ainda mais caricato por ser literalmente a tela
  de varredura. Usei o ponto pulsante que já existe no produto para "processo rodando" em vez disso.
- Reaproveitei a técnica de brilho por variável CSS (`--mx`/`--my`, zero estado React) de um módulo já aprovado em
  vez de inventar de novo — mesma função compartilhada, nenhuma duplicação.
- Lição de ambiente: esta máquina não tem Node.js instalado, então não deu pra rodar a bancada de prévia real desta
  vez — só revisão cuidadosa do JSX/CSS e checagem de que os padrões batem com os já aprovados em outro lugar do
  código. Registrar como "a confirmar" até o retorno de quem usa a tela de verdade.

## Marcadores de uma tela de permissões já existente (retoque, não redesenho)

- Pedido: "ajustar o visual dos marcadores, quando clica em cima, deixar profissional, de acordo com o resto do
  site" — não era para trocar a tela, só destacar o que já existia.
- Descoberta: os nomes de variável "antigos" (`--text-strong`, `--brand`, `--line-soft`...) usados nessa tela
  não eram um sistema de cor diferente — são literalmente a fonte dos tokens novos (`--a1-text: var(--text-strong)`
  etc.). Ou seja, a cor já batia; o que faltava era o acabamento (transição suave, resposta ao clique, selo com
  pontinho de cor) que as telas mais novas já tinham.
- Troquei os marcadores (selos de acesso) feitos à mão por o mesmo componente `Badge` usado no resto do produto,
  em vez de recriar o visual dele de novo — menos CSS para manter e garantia de ficar igual.
- Adicionei o cabeçalho "vivo" (mesmo brilho que segue o cursor) e, nos botões/itens clicáveis, uma transição
  curta + um leve encolhimento no clique (`:active`) para dar resposta tátil — sem atraso, só feedback imediato.
  Respeitei `prefers-reduced-motion` desligando as transições e o encolhimento.
- Lição: nem todo "deixa com a cara do site" é redesenho — às vezes é achar que o retoque que falta é o
  acabamento da interação, não a cor. Vale revisar antes se as variáveis batem mesmo antes de trocar tudo.
- Sem Node.js nesta máquina de novo: não rodei prévia real, só revisão de código. "A confirmar" com quem usa.

## Sentinela piscando/sumindo num computador sobrecarregado

- Relato real de um usuário (vídeo): a Sentinela (nuvem de pontos do protagonista) sumia por completo, voltava
  como uma explosão de pontos espalhados e só depois recompunha a forma - em ciclo.
- Para analisar sem poder rodar a tela ao vivo, extraí quadros do próprio vídeo recebido (ferramenta de visão
  por computador local) e montei uma folha de contato lado a lado: isso revelou quadros totalmente em branco
  intercalados com quadros "explodidos", não uma transição suave - confirmando que era queda de quadros, não
  intenção de design.
- Causa provável: o desenho lê a posição na tela do elemento (uma chamada que força o navegador a recalcular
  o layout da página) duas vezes a cada quadro, 60 vezes por segundo. Numa aba com muitas outras abas abertas
  (o relato mostrava o navegador bem carregado), isso é pesado o bastante para engasgar.
- Lição: não é preciso reproduzir o bug ao vivo para investigar - um vídeo recebido do usuário, com quadros
  extraídos e comparados lado a lado, já mostra se é "transição lenta" ou "coisa realmente sumindo".
- Correção aplicada: ler a posição a cada poucos quadros (não todo quadro) e, crucialmente, nunca apagar a
  cena por causa de UMA leitura ruim isolada - guardar a última posição boa e reusar até a próxima leitura dar
  certo. Reduz o custo por quadro E torna a cena resistente a uma leitura ruim passageira, sem mudar nada do
  visual/design em si.
- Ainda "a confirmar" com quem relatou o problema (sem Node.js nesta máquina, não dá para reproduzir e testar
  ao vivo antes de aplicar).

## Segundo relato: tremer ao passar o mouse no "Pulso do ambiente"

- Depois da correção acima, outro usuário ainda via a cena tremer, mas só ao passar o mouse pelos cartões do
  "Pulso do ambiente". Causa diferente da primeira: aqueles cartões comandam de propósito qual forma a Sentinela
  assume (reage ao que a pessoa está olhando) - mas o mouse passando rápido por cima de mais de um cartão trocava
  o alvo a cada um deles, no meio da transição anterior, antes dela terminar.
- Lição: duas pessoas relatando "tremer"/"piscar" pode ser dois bugs diferentes com o mesmo sintoma visual -
  não assumir que a primeira correção resolveu sem perguntar se o relato novo é de antes ou depois dela.
- Correção: só troca o alvo depois do cursor ficar parado ali por pouco tempo (180ms); sair do cartão cancela a
  troca pendente na hora. Mantém a reação (o que foi aprovado), só evita reagir a uma passada rápida.

## Menu novo com tela única virando "monte de número" (correção pedida na hora)

- Retorno direto, forte: "tá feia pra caralho", "um monte de número aleatório", pediu sub-telas dentro do
  próprio menu. A primeira versão empilhava 3 blocos de cartões de KPI numa página só.
- Correção: segui o padrão que outro módulo do mesmo produto já usa e já foi aprovado (cabeçalho com poucos
  números - 4 no máximo, bem apertados - e abas de verdade, cada uma levando a uma página focada só daquele
  assunto), em vez de inventar um layout novo.
- Lição: quando o produto já tem um módulo parecido e aprovado para "muita informação, categorias diferentes",
  copiar a estrutura dele é mais seguro que desenhar de novo - principalmente sem conseguir rodar e ver antes.
- Achado no caminho: um número do cabeçalho (via um array limitado a 10 itens de prévia) mostraria no máximo 10
  mesmo quando o total real era maior - conferir se cada número do resumo vem da contagem real, não do tamanho
  de uma lista de amostra.
- "A confirmar": sem Node.js nesta máquina de novo, não revi ao vivo antes de aplicar.

## Terceiro resquício do mesmo "tremer": a correção anterior reduziu, não eliminou

- Depois da correção do debounce (180ms) acima, outro usuário confirmou que o tremor ficou "bem menos", mas
  ainda ocorria às vezes ao passar o mouse pelo "Pulso do ambiente" - sem conseguir explicar quando.
- Causa real (achada lendo o CSS, sem conseguir reproduzir ao vivo): o texto de estado ao lado da figura troca de
  frase conforme o cartão em foco, e esse texto podia quebrar em duas linhas dependendo do tamanho da frase nova.
  Isso mudava a altura da coluna de texto, que divide a mesma linha de grade do espaço reservado para a figura -
  então a cada troca de frase a altura (e a posição) do espaço da figura mudava um pouco, e ela "pulava".
- Lição: debounce evita trocar de alvo rápido demais, mas não evita que cada troca, mesmo rara, cause um pulo se
  o texto ao lado muda de altura. Quando um elemento vivo se ancora na posição de outro elemento da tela, qualquer
  conteúdo que pode mudar de altura por perto (texto de tamanho variável) é suspeito, não só o que anima direto.
- Correção: trava o texto de estado numa linha só, com reticências se não couber, em vez de deixar quebrar linha.
- "A confirmar": sem Node.js nesta máquina, não revi ao vivo antes de aplicar; a causa foi inferida pelo CSS, não
  vista num vídeo desta vez - pedir confirmação de quem relatou antes de considerar fechado.

## Quarta rodada no mesmo menu: colunas genéricas, dado mascarado demais pro caso de uso real

- Depois de resolver "clicar não faz nada" (detalhe por item), voltou retorno forte de novo: tabela com as
  mesmas 4 colunas genéricas (Título/Severidade/Ativo/Aberto em) pra três tipos de dado bem diferentes - pra um
  vazamento "Severidade" não existe na origem (sempre vem em branco, "Não classificado" em toda linha - pior
  que não ter a coluna), pra um executivo "Ativo" e "Aberto em" não significam nada.
- Lição: quando uma lista mistura registros de natureza diferente (vulnerabilidade, pessoa, vazamento), usar os
  MESMOS rótulos de coluna pra tudo economiza código mas confunde quem lê - cada aba precisa do seu próprio
  conjunto de rótulos (e esconder a coluna que nunca tem valor, em vez de mostrar sempre vazia).
- Também pediu a credencial vazada de verdade (sem mascarar), pra validar se a senha ainda é usada - mascarar
  por padrão tinha sido decisão minha, de segurança, sem confirmar se o caso de uso real precisava do valor
  puro. Perguntei antes de reverter (não é uma decisão pra tomar sozinho) e o usuário escolheu: guardar o valor
  real, mas só mostrar mascarado na tela, com um botão explícito de "revelar" (fica registrado quem revelou).
- Lição: uma decisão de segurança que eu tomo por conta própria (mascarar/mínimo-privilégio) pode estar errada
  pro caso de uso real da ferramenta - perguntar antes de insistir nela quando o usuário pede o oposto, em vez
  de simplesmente manter por "ser mais seguro" sem saber pra que serve o dado.
- "A confirmar": de novo sem Node.js, não vi rodando. O usuário ainda reclama da parte visual de entrada
  ("muito ruim", "botões tudo zoado") sem dar detalhe suficiente pra eu corrigir às cegas pela quarta vez -
  dessa vez pedi print/vídeo específico antes de tentar outro redesenho, em vez de adivinhar de novo.

## Quinta rodada: o usuário abriu a tela no navegador interno do chat - primeira vez olhando de verdade

- Até aqui, toda correção nesse menu foi "às cegas" (sem Node.js nesta máquina, só revisão de código). O
  usuário abriu a tela dele no navegador embutido da conversa, e isso deu acesso direto pra olhar o HTML/CSS
  renderizado de verdade pela primeira vez nessa rodada toda - achei 3 bugs reais que nenhuma leitura de código
  tinha pego:
  1. Um componente de painel lateral (drawer) compartilhado por várias telas do portal nunca tinha sido ligado
     à regra que mantém esses painéis visíveis abaixo da barra do topo - o cabeçalho dele (título, botão de
     fechar) ficava escondido atrás da topbar. Só apareceu porque essa tela foi o primeiro uso real dele numa
     página aninhada o bastante pra cair nessa armadilha.
  2. Um campo que eu tinha mapeado errado (nível de risco do executivo) assumindo que a origem mandava o valor
     em português ("Baixo"/"Alto") quando na verdade vem em inglês ("low"/"high") - todo executivo caía em
     "Não classificado" por isso. Só vi o valor de verdade abrindo o detalhe de um registro real.
  3. Um card "recentes" que virou uma lista de 6 avisos idênticos e de baixa importância por ordenar só por
     data, escondendo o item crítico de verdade lá embaixo - trocado para ordenar por gravidade primeiro.
  4. Também confirmei, numa largura de janela menor (~800px), um bug à parte (não é desse menu - é do menu
     lateral do portal inteiro): ele vira uma grade de ícones enorme que cobre o conteúdo em vez de recolher
     direito. Não mexi nisso agora (fora do escopo desta rodada) - só registrei pra não esquecer.
- Lição mais importante da sessão toda: nenhuma dessas 3 primeiras eram adivinháveis só lendo o componente que
  eu tinha acabado de escrever - duas são efeito de como esse componente interage com o RESTO do portal (a
  topbar, o valor real que a origem manda), coisa que só aparece olhando a tela de verdade, dentro do produto
  inteiro, não o arquivo isolado. Quando a ferramenta existir (navegador dentro do chat, ou a pessoa abre e
  descreve), preferir isso a mais uma rodada de "ler o código e torcer".

## O bug do menu lateral estreito: achado, testado ao vivo ANTES de aplicar, e confirmado

- Seguindo o achado da rodada anterior (menu lateral virando uma grade de ícones gigante em janela estreita),
  o usuário pediu pra corrigir também. Causa real: uma regra de responsividade antiga (de antes do menu ser
  redesenhado em estilo "trilho de ícones") ainda roda abaixo de 1080px e tira o menu do lugar fixo, jogando
  ele pra cima do conteúdo da página - um comportamento válido - mas o container dos ícones continuava um grid
  de 1 coluna só, então cada ícone (com largura fixa de 46px do redesenho novo) ficava sozinho, centralizado,
  numa linha do tamanho da tela inteira. Duas gerações de CSS do mesmo menu brigando sem se falar.
  - Dessa vez consegui **testar a correção ao vivo antes de aplicar**: injetei o CSS novo via JavaScript direto
    na página aberta no navegador (sem precisar rodar build), conferi em 1080px, 800px e 400px, e só depois
    escrevi a versão de verdade no arquivo. Primeira vez nessa sessão toda que uma correção visual sai sem
    o rótulo "a confirmar".
- Lição: quando dá pra abrir a tela de verdade, a forma mais rápida de validar uma hipótese de CSS não é
  escrever e torcer - é injetar o CSS candidato na página ao vivo (devtools/JS), olhar em vários tamanhos de
  tela, e só then copiar pro arquivo do jeito que já se provou certo.

## Pedido grande, com subagente de pesquisa, depois de muitas rodadas pequenas falhando

- Depois de várias rodadas de ajuste pontual sem resolver a frustração real ("para de ficar mandando ajuste
  pequeno, faz direito, usa agentes, estuda a API toda"), a virada foi mandar um agente de pesquisa (sem tocar
  em código) estudar toda a documentação pública da API externa antes de desenhar mais uma vez. Voltou com
  informação decisiva que mudava o que valia a pena construir: a API tinha, sim, operação de escrita (fechar
  item de verdade) para 3 dos 4 tipos de dado - um recurso que a gente vinha tratando como "só leitura" sem
  nunca ter checado a fundo.
- Lição: quando o pedido é "faz isso direito" depois de várias tentativas picadas, a resposta certa não é mais
  uma correção pontual - é parar, levantar o que de fato é possível (nesse caso, a capacidade real da API de
  terceiros) antes de desenhar de novo. Um agente de pesquisa dedicado, sem pressa de já entregar código, acha
  coisa que uma leitura rápida da doc (feita só pra "ver se tem endpoint X") não acha.
- Também virou prática: nunca assumir usando intuição ("a doc deve estar em português, deve ser X") sem
  confirmar - o campo de risco do executivo (rodada anterior) e agora a certeza sobre escrita/fechamento na API
  só vieram de olhar o dado real, não de adivinhar pelo nome do produto/conceito.

## Sexta rodada: o globo que faltava já existia pronto em outro módulo

- O usuário pediu, com calma e detalhe dessa vez ("tira o tempo que precisar"), pra estudar os outros módulos do
  produto antes de redesenhar de novo - exatamente o que a lição da primeira rodada já tinha registrado, só que
  dessa vez segui à risca antes de mexer em qualquer CSS.
- Abrindo o componente de cabeçalho do módulo já aprovado (Uprotection), achei que ele já usa um componente de
  globo de pontos rotativo (o mesmo do login) atrás do conteúdo - e o menu novo nunca tinha herdado isso, só
  copiado a estrutura de cards/abas, não o fundo vivo. Bastou importar o mesmo componente e copiar as 2 regras
  de CSS que o outro módulo já usa pra ele (incluindo o ajuste de tema claro/escuro) - zero CSS novo inventado.
- Lição consolidada: "estudar os outros menus" não é só inspiração solta - é ler o código deles e ver
  literalmente o que da assinatura visual (fundo vivo, animações, tokens) ainda não foi copiado pro módulo novo,
  porque geralmente já existe pronto, testado e aprovado em algum lugar do próprio produto.
- Também nessa rodada: tabela deixou de esconder usuário/senha/exposição atrás de um clique - due aos pedidos
  repetidos de "quero ver de cara", as colunas mais importantes (as que respondem "o que foi vazado") agora
  aparecem na lista, e o clique serve só pra ver MAIS detalhe, não pra revelar o básico.

## Sétima rodada: parar de só reagir e usar o que o design system já tinha pronto

- O usuário, bem mais duro dessa vez ("você só implementou o que eu falei... por favor, eu te imploro"), pediu
  pra parar de corrigir item por item e pensar na experiência de verdade - usar a própria inteligência, não só
  responder ao pedido literal.
- Reli os componentes já prontos do design system (features/action1/ui.tsx) em vez de inventar HTML solto de
  novo, e achei que existiam, prontos, testados e usados em 6+ telas do portal, mas nunca usados no QuimeraX:
  `DonutChart` (gráfico de pizza interativo, com legenda clicável) e `BarList` (barras clicáveis) via Recharts,
  e `KpiCard` (cartão de número clicável, com ícone e progresso). A tela "Executive" só tinha listas de texto
  sem nenhum gráfico, e os 4 números do cabeçalho eram `<div>` estáticos em vez de cartões clicáveis.
- Troquei: os 4 números do cabeçalho viraram KpiCard clicáveis (cada um leva pra aba certa); a aba Executive
  ganhou dois gráficos de pizza reais (vulnerabilidade e executivo por severidade, com clique) e a lista de
  ativos virou barras clicáveis.
- Lição: "melhora a interatividade" não significa inventar animação nova - significa primeiro checar se o
  próprio design system já tem um componente mais rico (gráfico, cartão clicável) que ainda não foi usado no
  módulo novo. Ler `action1/ui.tsx` inteiro de novo antes de desenhar deveria ser passo zero, sempre, não só na
  primeira vez.

## Oitava rodada: o usuário saiu e deixou nas minhas mãos - trabalho sem supervisão

- Depois de muitas rodadas de ida e volta, o usuário disse "desisto, vou sair, espero achar algo decente quando
  voltar" - uma autorização clara pra trabalhar sozinho, sem ficar perguntando a cada passo.
- Usei esse tempo pra voltar e olhar a tela renderizada de verdade (o acesso ao navegador do chat ainda
  funcionava pra leitura - screenshot, navegação, rede - mesmo sem ninguém aprovando cliques) e achei a causa
  real do "topo gigantesco" que o usuário tinha acabado de reportar: usei um componente de cartão de dashboard
  (KpiCard, `min-height: 150px`) pensado pra uma seção cheia, não pra 4 números dentro de um cabeçalho estreito
  - a largura em que o cabeçalho empilha (abaixo de 860px) multiplicava esse exagero. Troquei pelo componente
  mais magro certo (StatTile) e empurrei esse limite pra 680px.
- Também confirmei, só de olhar a rede (sem precisar clicar), que o problema dos dados vazios do executivo
  (exposição, senhas vazadas) é mesmo a origem (QuimeraX) não calculando isso pra essas pessoas ainda - não um
  bug nosso. Em vez de deixar colunas inteiras de traço vazio, a tabela agora só mostra essas colunas quando
  pelo menos um registro da página tem o dado de verdade.
- Lição: "trabalhar sem perguntar" não é trabalhar às cegas - ainda dá pra usar as ferramentas de leitura
  (screenshot, rede, código) pra verificar antes de aplicar, mesmo sem poder clicar/interagir. A diferença entre
  "decente" e "mais do mesmo" quando ninguém está olhando é justamente não parar de checar só porque ninguém
  está cobrando.
- "A confirmar" pelo usuário quando voltar: ele ainda precisa rodar o build pra essas últimas correções (cartão
  compacto, colunas escondidas, explicação por aba) entrarem no ar - eu não tenho como rodar o deploy sozinho
  (fica no servidor Windows, fora do meu alcance).

## Nona rodada: tremor em painel de resumo ao passar o mouse (só em algumas máquinas)

- Relato: ao passar o mouse nos cartões de um painel de resumo, a tela tremia e piscava, mas só em parte das máquinas.
- Não reproduzi na bancada (60 quadros por segundo, nenhum deslocamento de layout). Tratei as causas plausíveis e deixei
  "a confirmar nas máquinas afetadas": (1) sair de um cartão voltava ao estado padrão na hora e só depois ia ao cartão
  seguinte, duas trocas seguidas de figura e frase; agora a troca espera o cursor parar nos dois sentidos e vai direto ao
  destino; (2) o cartão se movia sob o cursor no hover (`translateX`), o que liga e desliga o hover na borda: trocado
  por sombra interna; (3) a frase entrava com deslocamento vertical: só opacidade; (4) máquina com poucos núcleos ou
  pouca memória usa menos pontos na nuvem.
- Lição: "só em algumas máquinas" aponta para custo de desenho ou ciclo de hover, não para layout. Medir antes de mexer
  e preferir tirar o gatilho (movimento sob o cursor, trocas em cascata) a adicionar mais atraso.

## Décima rodada: andamento do scan em árvore (inspirado em uma ferramenta de pentest com agentes)

- Pedido: a aba de scan de segurança estava com cara de outro produto e o usuário queria ver o encadeamento do que o
  scan faz, em árvore, como na referência (alvo, etapas, achados e a supervisão humana ligados por linhas).
- Feito: alvo na raiz, cada etapa como um ramo (concluída, em andamento, na fila), contadores por etapa, achados
  repetidos agrupados com "×N", a requisição do momento na etapa ativa. Só lê o que a API já devolve (progresso e log).
  Cores e bordas vêm dos tokens do produto, então tema claro e escuro seguem sozinhos. Só a aba pedida recebe o
  desenho (parâmetro novo, desligado por padrão); a outra tela que usa o mesmo componente continua igual.
- Recriei a ideia (linha do processo, nó ativo que pulsa), sem copiar grade, composição ou ícones da referência.
- Lição: em componente compartilhado, ligar o visual novo por parâmetro. Arquivo com final de linha do Windows:
  preservar (`newline=''`), senão o diff vira o arquivo inteiro.
- A confirmar com dados reais: nomes de etapas e mensagens do log de um scan de verdade.

## Décima primeira rodada: carregamento sem identidade (texto solto numa caixa escura)

- Retorno: ao abrir um módulo, o estado de carregamento era só uma caixa com "Carregando...", destoando do resto.
- Feito: componente de carregamento de tela inteira (sonar da marca, nome do módulo e esqueleto com a forma da página)
  e um carregamento curto para dentro de blocos (ponto que pulsa). Só tokens do tema, então claro e escuro seguem.
- Lição: estado de carregamento também é tela. Criar uma peça única e usar em todos os módulos, em vez de texto solto.
  Respeitar `prefers-reduced-motion` (sonar e brilho param).

## Próximas fronteiras (para treinar)
- No motor genérico, permitir tamanho e brilho do ponto por figura (a marca fica apagada sem isso).
- Levar a linguagem para tabelas, filtros e gráficos dos módulos sem perder densidade.
- Profundidade e iluminação melhores na nuvem; avaliar WebGL próprio se precisar de mais de 10 mil pontos.
- Transições entre páginas internas.
