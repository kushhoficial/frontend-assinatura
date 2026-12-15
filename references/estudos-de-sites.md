# Estudos de sites (observados em 26/11/2026)

Notas próprias a partir de observação. Não copiar código nem arte.

## Vexel — https://vexel.peachworlds.com/
- **Estrutura:** um canvas de tela cheia (Three.js r170, um único `script.js`); navegação em pílula; texto mínimo.
- **O que faz:** superfície feita de milhares de partículas luminosas em azul que se deforma e muda de forma conforme a
  rolagem; fundo preto com gradiente de profundidade.
- **Por que funciona:** um material só (partículas), uma cor, muito espaço vazio; o objeto é a página.
- **Reproduzir:** nuvem de pontos com posições-alvo por "cena", interpolação com mola, projeção em perspectiva
  (dá em canvas 2D para poucos milhares de pontos); brilho por tamanho e opacidade conforme a profundidade.

## Joseph Santamaría — https://joseph-san.com/
- **Estrutura:** canvas Three.js r183 + bundle único (Vite pelo nome do asset). Tela de portão antes: "mergulhar na
  experiência" / entrar sem áudio.
- **O que faz:** mundo 3D com névoa; a rolagem move a câmera por cenários; personagem como âncora; títulos mudam
  por seção, destacando palavras só pela intensidade; metadados minúsculos monoespaçados no rodapé.
- **Por que funciona:** ritual de entrada, atmosfera (névoa e uma paleta), narrativa guiada.
- **Reproduzir:** portão curto antes da cena; profundidade por escala+opacidade; troca de texto sincronizada à cena.

## ChainGPT Labs — https://labs.chaingpt.org/
- **Estrutura:** GSAP + ScrollTrigger + Lenis (rolagem suave), canvas, 3 vídeos (os objetos 3D parecem pré-renderizados
  em parte); fontes monoespaçada e de exibição própria.
- **O que faz:** grade técnica visível de linhas finas, cantos chanfrados, índices numerados (07, 08), título gigante
  em letreiro, um objeto 3D central que vira o narrador ao rolar; um acento de cor só (laranja).
- **Por que funciona:** sensação de equipamento/engenharia; sistema consistente em todos os blocos.
- **Reproduzir:** grade como estrutura, `clip-path` para chanfro, numeração e rótulos monoespaçados; GSAP só se
  houver rolagem longa.

## Spline Community — robô que segue o cursor
https://community.spline.design/file/401875e7-6d8e-4027-9632-7a243433f3a1
- **O que faz:** personagem 3D cuja cabeça e olhos acompanham o cursor; luz colorida suave no chão; um único botão.
- **Por que funciona:** dá sensação de "está me vendo"; interação óbvia sem instrução.
- **Reproduzir:** rotação do objeto na direção do ponteiro com amortecimento; luz de chão que acompanha. A cena
  original depende do runtime do Spline (terceiro): não incorporar sem aprovação.

## Tela de login de um painel interno (referência, sem endereço)
- Frase em duas linhas (a primeira troca, a segunda fica) sincronizada com 4 itens que acendem; card parado; fundo
  com grade discreta e marca d'água grande. Um movimento só. Não copiar o layout.

## Bibliotecas de efeitos citadas
magicui.design (Border Beam, Magic Card) e ui.aceternity.com (feixes, grade que ondula). Usar como ideia.

## Assinatura própria: "Sentinela"
Nasceu destes estudos: o material único (partículas) do primeiro, a narrativa sincronizada do segundo e da referência
interna, e a sensação de "está me vendo" do robô. Como fazer: `tecnicas.md`; motor: `../assets/nuvem-de-pontos.js`.
