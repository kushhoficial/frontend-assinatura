# Técnicas que já funcionaram

Tudo aqui é de autoria própria, sem bibliotecas. Cada item: quando usar, como fazer e a armadilha que apareceu.

## 1. Nuvem de pontos que muda de figura (assinatura "Sentinela")
**Quando:** precisar de um protagonista grande e vivo que conte etapas. Motor pronto: `assets/nuvem-de-pontos.js`.

- Cada figura é uma função que devolve o alvo de cada ponto: `[x, y, z, vermelho, verde, azul]`, em espaço de -1 a 1.
- Cada ponto persegue o alvo com mola amortecida: `v = (v + (alvo - pos) * k) * 0.82`. `k` sorteado entre 0,018 e
  0,048 faz a transição parecer orgânica (os pontos chegam em momentos diferentes).
- Ao trocar de figura, somar um empurrão aleatório pequeno na velocidade.
- Projeção: girar no eixo Y, depois no X, e escalar por `2.9 / (2.9 + z)`. Opacidade cai com a profundidade.
- Cursor: pontos a menos de 70 px se afastam; clique espalha num raio de 130 px.
- Desempenho: canvas 2D com `fillRect` aguentou 6.000 pontos a 60 fps no teste. Usar 3.200 em tela estreita ou até
  4 núcleos; limitar a resolução a 1,6x quando o canvas cobre a tela; parar com a aba oculta.

**Figuras já usadas:** anéis com varredura (detectar), globo de paralelos e meridianos (investigar), cubo de arestas
com núcleo de outra cor (conter), marca montada a partir dos pixels (proteger).

**Marca feita de pontos:** desenhar a imagem num canvas escondido (cerca de 230 px), ler os pixels, manter os de
alfa >= 120 e luminosidade >= 38, usar posição e cor de cada um, com um pouco de profundidade pela luminosidade.
Nunca redesenhar a marca. A imagem precisa vir da mesma origem (senão o canvas fica bloqueado para leitura).

**Armadilhas**
- Figura que precisa ser lida (marca) não pode ficar muito virada: voltar o giro para a frente e reduzir a reação ao
  cursor (0,2 rad em vez de 0,7).
- `pointerenter` dispara antes de `pointermove`. Reação ao cursor que depende do estado deve ser calculada a cada
  quadro, não dentro do evento. Só apareceu no teste rodando.

## 2. Cena única (acabar com a tela de duas caixas)
**Quando:** um lado da tela está vivo e o outro parece um painel solto.

1. Um fundo só no contêiner (2 a 4 gradientes radiais fracos sobre um linear) e **um** cenário próprio, ligado ao tema
   (ver Horizonte). Evitar grade quadriculada: é genérica e identifica a referência de onde saiu.
2. Tirar fundo e borda das colunas.
3. Canvas decorativos como filhos diretos do contêiner, cobrindo tudo, com `pointer-events: none`.
4. A figura continua no lugar certo ancorada num elemento vazio que reserva o espaço no layout; o canvas lê o
   retângulo dele a cada quadro.
5. O formulário vira vidro: fundo translúcido, `backdrop-filter`, borda em gradiente (`padding-box` + `border-box`)
   com a cor mais forte do lado de onde vem a luz.

**Armadilha:** um ancestral com `position`, `isolation`, `transform` ou animação com `transform` vira a referência do
canvas absoluto e ele "encolhe". Neutralizar esses estilos no caminho até o contêiner.

## 2b. Horizonte: o mundo de pontos como cenário
**Quando:** o fundo precisa remeter ao tema sem competir com o protagonista.
- Terra: percorrer latitude e longitude com passo de 1 grau (dividir o passo da longitude pelo cosseno da latitude,
  para a densidade ficar igual) e manter os pontos dentro dos polígonos de um GeoJSON simplificado (110m). Usar dados
  que o projeto já tenha ou de domínio público, com origem conferida; servir da mesma origem.
- Mostrar só a calota: raio perto de metade da largura e centro abaixo da tela. Inclinar o globo (cerca de 30 graus)
  para as latitudes habitadas aparecerem; escolher a longitude inicial para abrir em terra, não num oceano.
- Atmosfera: gradiente radial fino na borda e um traço de 1 px.
- Vida mínima: giro de 0,9 grau por segundo e um arco por vez, com anel no destino. Arco sorteado não pode parecer
  dado real; dizer isso na documentação.
- 30 quadros por segundo bastam.
- **Conferir o desenho escondendo a interface.** Atrás do texto, um continente pode parecer ruído; antes de "consertar",
  testar um ponto no oceano na detecção de terra.
- Se o fundo é um mundo, repensar figuras do protagonista que também sejam globos (repetição).

## 2c. A assinatura dentro do produto (painéis de trabalho)
**Quando:** levar o protagonista do login para uma tela que fica aberta o dia todo.
- O protagonista passa a **informar**: cada figura corresponde a um estado vindo de dados reais; uma regra única
  (grave, atenção, sem pendência, carregando) para todos os blocos.
- Os indicadores que já existem comandam a figura (apontar ou focar um bloco). Não criar um segundo painel com os
  mesmos números.
- **Antes de escrever qualquer frase de estado, ler o backend.** De onde vem o número? Falha vira zero ou some? Há
  sincronização que pode estar parada? Afirmar só o que o sistema sabe ("nada em aberto no registro"), nunca "está
  tudo seguro". Cor e figura de "sem pendência" devem ser neutras (a marca), não um selo de segurança.
- Sem acesso ao dado: sem frase e sem insinuar estado.
- Desempenho: parar fora da tela (`IntersectionObserver`) e com a aba oculta, menos pontos, e **medir** contando
  quadros. Dentro do produto, respeitar `prefers-reduced-motion`.
- Tema claro: se os pontos foram desenhados para fundo escuro, escurecer o canvas com `filter` e testar.
- Cabeçalho baixo: o Horizonte precisa de outro enquadramento (mais inclinação, raio relativo à largura).
- Tirar só a decoração substituída; conteúdo e posição do que a pessoa usa continuam.

## 2d. Cenário guiado pela rolagem
**Quando:** a página é longa e quer profundidade sem pesar.
- Fundo `fixed` com o cenário; progresso = `scrollTop / (scrollHeight - clientHeight)` da área que **contém** o canvas.
  Escutar `scroll` no documento em captura (a área que rola pode não ser a janela) e ignorar listas internas.
- **Sem laço de animação:** um `requestAnimationFrame` por evento de rolagem. Parado, custa zero.
- Ligar posição e giro ao progresso (subir o horizonte e girar o mundo). Cálculo pesado (pontos de terra) uma vez, em
  cache compartilhado.
- Blocos que surgem: esconder só o que está abaixo da tela, com um atributo posto pelo próprio efeito (assim, sem JS,
  nada some) e nunca por classe que o React reescreve. Testar rolando até o fim: nenhum bloco pode ficar invisível.
- Cartões levemente translúcidos para o fundo respirar, sem `backdrop-filter` em muitos elementos.
- **Medir:** redesenhos parado e tempo por redesenho.

## 2e. Menu sem caixas ("linha de defesa" vertical)
Ícones em nós circulares ligados por um fio curto entre itens do mesmo grupo; item atual com nó aceso e gradiente que
se dissolve; no mouse, nó cresce, texto desliza 2 px e um brilho segue o cursor por variáveis CSS (sem estado no
React). Recolhido, ficam nós e fio. Em tela estreita, esconder o fio. Não reordenar nem renomear itens.

## 2f. Carregamento e vazio
Carregamento de **área inteira**: o protagonista em versão pequena (menos pontos), aparecendo após ~180 ms para não
piscar, com o espaço já reservado. Esqueletos que imitam o conteúdo são melhores onde já existem. Vazio dentro de
cartão: símbolo parado em CSS (máscara SVG); dez nuvens animadas numa tela seriam ruído e peso.

## 2g. Idade do dado
Todo estado resumido precisa dizer de quando é. Definir "velho" a partir da rotina real (ler o agendador), contar a
falha da última execução e **rebaixar o estado positivo** quando o dado não é confiável.

## 2h. Abertura sem piscar
**Sintoma:** "parece que carrega duas vezes". **Diagnosticar com gravação, não no olho:** um observador por
`requestAnimationFrame` anotando só as mudanças (tema, o que ocupa o conteúdo, quais blocos existem), com atraso
simulado em cada chamada. A bancada precisa nascer **sem** tema pré-marcado, senão esconde o defeito.
- Tema: estado padrão não pode ser escrito na página antes de a preferência ser conhecida; guardar a última e aplicar
  por script mínimo antes da pintura (validando o valor).
- Esperar o que aparece na primeira tela e montar uma vez, com **limite** para fonte lenta.
- Cuidado com o próprio carregador: um desenho grande que aparece por 0,5 s antes da página é uma segunda tela.
  Mostrar só em espera longa.
- Preferências de layout (menu recolhido) em `useLayoutEffect`. Canvas que depende de arquivo entra com opacidade.

## 2i. Recolher e expandir um menu
**Não animar largura** (`grid-template-columns`, `width`) num layout com conteúdo pesado: cada quadro remonta a página
e redimensiona canvas, e o clique parece travar. Mudar a largura de uma vez e dar a resposta só com `transform` e
`opacity` (nós que giram um pouco, anel em pseudo-elemento; nada de animar `box-shadow` em muitos itens). Cascata curta:
o último item não pode passar de ~0,6 s, senão parece atraso. Nomes de animação diferentes por sentido para reiniciar
em cliques rápidos; classe só após o clique. Recolhido, balão em `position: fixed`. **Medir o custo por clique:**
quantas vezes a largura do conteúdo muda e quantas vezes os canvas são realocados. Quadros por segundo numa máquina
rápida escondem o problema.

## 2j. Ícone próprio
Formas genéricas de "tecnologia" (hexágono com nós) acabam parecendo a marca de alguém. Partir do material da própria
assinatura, desenhar **três** opções bem diferentes, mostrar no tamanho real e ampliado, e simplificar o que vira
ruído a 23 px.

## 2k. Levar a identidade a um módulo existente
Pedido típico: "só o visual". Localizar a moldura do módulo (cabeçalho e abas): é onde está a maior parte do contraste
com o resto. Criar **uma classe de escopo** na moldura e escrever todo o estilo novo sob ela, sem editar regras antigas.
Trocar só a decoração do cabeçalho; em módulo denso, usar o cenário sem um segundo protagonista. Antes, descobrir o que
**exporta a partir da tela** (imagem, PowerPoint, impressão) e deixar essas partes fora ou iguais. CSS modules na
bancada: prefixar as classes, preservar `:global(...)` e substituir o import por um proxy de nomes. Dar à bancada o
caminho certo para a aba ativa aparecer.

## 2l. A identidade numa página estática e pública
Reescrever o cenário em JavaScript puro, num arquivo da **mesma origem**, sem dependências, que só desenha (pedir o
mapa sem credenciais). Estilo novo num bloco separado no fim, sem editar o antigo. **Não tocar no script da página** e
provar isso comparando o trecho antes e depois da edição. Tela sem login não pode passar a mostrar nada novo. Testar com
a API simulada e exercitar busca, filtros e ordenação depois da mudança. Conferir se a bancada copiou todas as imagens
antes de culpar a página.

## 2m. História presa na rolagem (vitrine)
**Quando:** página pública que precisa impressionar sem atrapalhar o uso. Seção alta (cerca de 3 telas) com palco
`sticky`; o avanço escolhe a figura da nuvem e o passo aceso (trocar só quando o passo muda). Colocar **depois** do
conteúdo principal, com um link "como usar" no topo. Canvas sempre `position: absolute` dentro da caixa: em fluxo, o
tamanho dele realimenta o da caixa e o `ResizeObserver` reclama. Com movimento reduzido, soltar o palco e mostrar tudo.
No tema claro, escurecer os pontos. Figuras desenhadas com anéis, linhas e contornos funcionam bem (lupa, folhas,
ligação entre dois nós). Não esconder com revelação as linhas que uma busca recria.

## 2n. Ação em massa que tira acesso
Três passos (escolher, confirmar com nomes, resultado); o servidor decide quem pode ser alterado e a tela só reflete;
bloqueados aparecem desabilitados com o motivo; dizer o efeito colateral antes de confirmar; botão destrutivo com cor
própria. Antes de desenhar, **ler como o acesso efetivo é calculado**: gravar a lista errada pode apagar outros
acessos. Testar a lógica real com os casos de herança.

## 2o. Refinos de vitrine
- **Cenário de fundo precisa ser visto na primeira tela:** borda do planeta com traço, centro perto da base da tela,
  longitude e inclinação escolhidas para haver **terra** na parte visível, e blocos translúcidos (a área de leitura mais
  fechada que o resto).
- Logo com mais detalhe: mais pontos e menores, amostrando a imagem em resolução maior; medir quadros por segundo.
- **Toque não é cursor:** ignorar `pointerType === 'touch'` no movimento, senão o último toque fica empurrando e
  deforma a figura; reduzir o alcance em caixas pequenas.
- Letreiro gigante em contorno movido só por `transform`; começar já visível.
- Ícone "descentralizado": medir a área desenhada da imagem antes de mexer no CSS; a folga pode estar no arquivo.
- Atalho "/" para a busca, ignorando quando já se está digitando.

## 2p. Módulo sobre um sistema de estilos compartilhado
Antes de editar, listar quem importa a folha de estilo. Se for compartilhada, criar uma classe de adesão e exigir essa
classe em **toda** regra nova; conferir por script que nenhum seletor novo vale sem ela. Cada outra tela adere quando
for pedida, já com o estilo pronto.

## 2q. Ao vestir um cabeçalho existente
Medir colisões entre os blocos (retângulos que se cruzam) em duas ou três larguras de **conteúdo** (descontando o menu
lateral), não só da janela: defeitos antigos de grade aparecem aqui. No celular, conferir a altura dos botões: um
`flex-basis` antigo vira altura quando a direção muda, e com borda em pílula o botão vira uma bola.

## 2r. Mudar o tema padrão de um produto em uso
Três lugares: o padrão de quem é criado, a primeira pintura (script antes de desenhar, com o novo padrão) e **o valor já
gravado** de quem usa. Para o último, um comando de uma vez só, com prévia, registro de como estava, desfazer e recusa
de repetir (para não apagar a escolha de quem voltou). Antes de recomendar um comando de migração do projeto, ler o que
mais ele executa (seed pode alterar acessos).

## 3. O formulário conversa com o protagonista
**Quando:** depois da cena única; é o que mostra que as partes são uma coisa só.

Um evento no `window` com **apenas tipo e posição**, nunca o valor digitado:

| Sinal | Resposta |
|---|---|
| `summon` / `release` (apontar ou focar o botão principal) | cena vai para a etapa final e um fio de luz liga a figura ao botão |
| `type` | um pulso viaja do campo até a figura e é absorvido |
| `error` | tom avermelhado por cerca de 1 s |
| `success` | explosão curta |

Fio e pulso: curva quadrática com o ponto de controle acima das pontas; pontos com opacidade em `sin(pi * t)`.
Emitir `release` quando o botão sai da tela, porque `pointerleave` não dispara na remoção do elemento.
Funciona com teclado (`focus`/`blur`) além do mouse.

## 4. Narrativa em etapas
Objeto, frase e indicador mudam **juntos** (cerca de 4,6 s). Mouse ou foco numa etapa pausa o ciclo. Linha com
trilho que preenche e um ponto de luz que anda até a etapa ativa. Título que se embaralha no hover como detalhe.

## 5. Entrada em duas telas (efeito cofre)
Na tela de validação, o protagonista mostra o estado real (chegando, conferindo, recusado, liberado) e as portas fecham
quando o acesso é liberado de verdade. Uma marca em `sessionStorage` avisa a
tela seguinte, que nasce coberta, abre as portas e monta a interface em ordem (topo, menu, conteúdo).
- Um script mínimo e fixo no `<head>` marca o `<html>` antes da primeira pintura, para a tela não piscar.
- O CSS precisa remover a cobertura sozinho depois de alguns segundos, caso o JavaScript falhe.
- A animação nunca atrasa nem decide a autenticação.

## 6. Menu compacto (idioma e similares)
Botão curto (ícone, sigla, seta) que abre a lista. `aria-haspopup`, `aria-expanded`, itens `menuitemradio` com
`aria-checked`; fecha com Esc (devolve o foco), clique fora, Tab ou escolha; setas navegam.

## 7. Detalhes que denunciam acabamento ruim
- Retângulo escuro dentro do campo: estilo global de `input` do tema vencendo o do componente. Subir a especificidade
  e tratar também o `:-webkit-autofill`.
- Texto sem acento na interface.
- Logo cortada por recorte apertado: conferir a margem transparente em todos os lados.
- Em tela baixa (1280x660), o rodapé some: testar altura, não só largura.

## Árvore de processo só com CSS
- Tronco: um `::before` vertical na lista; ramo: `::before` horizontal em cada item; bolinha de estado: `::after`
  (cinza na fila, verde concluída, cor da marca pulsando em andamento, âmbar com achado).
- Folhas com o mesmo recurso (linha vertical + cotovelo). Agrupar mensagens iguais com contador.
- `prefers-reduced-motion` desliga o pulso. Celular: contadores descem para a linha de baixo, sem rolagem lateral.
