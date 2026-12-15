---
name: frontend-assinatura
description: Direção de design e técnicas próprias de front-end para interfaces marcantes (telas de login, entradas, topos, painéis, animações, canvas). Use ao criar ou redesenhar qualquer tela, animação ou interação visual, quando o usuário pedir um visual "inovador", "único", "dinâmico e limpo", citar sites de referência, ou der retorno sobre um visual entregue.
---

# Front-end com assinatura própria

O objetivo é que cada trabalho saia igual ou melhor que o anterior. A skill guarda o gosto, as técnicas, os erros e as
ferramentas; **todo trabalho visual termina atualizando a skill**.

## O que ler
| Arquivo | Quando |
|---|---|
| `references/gosto-e-licoes.md` | sempre, antes de desenhar |
| `references/diario.md` | antes de propor algo novo, para não repetir erro |
| `references/tecnicas.md` | na hora de construir |
| `references/testes.md` | antes de mostrar ou aplicar |
| `references/estudos-de-sites.md` | quando houver referência externa |
| `assets/nuvem-de-pontos.js` e `assets/demo.html` | quando o protagonista for uma nuvem de pontos |

## Método (sempre nesta ordem)
1. **Olhar a tela atual rodando** (ou pedir print). Melhorar o que existe; não trocar por outro conceito sem combinar.
2. **Uma ideia protagonista** que conte uma história ligada ao produto. Todo o resto fica parado.
3. **Prévia que roda**, com o código e o CSS reais, no navegador. Ajustar ANTES de entregar.
4. Conferir com screenshot: corte, sobreposição, texto truncado, tela baixa, celular, teclado, sem animação.
5. Aplicar com backup; dizer o que foi e o que não foi testado.
6. **Aprender:** registrar na skill (abaixo).

## Fórmula "dinâmico e limpo"
- 1 elemento vivo e grande (objeto, personagem ou cena) que **reage ao cursor**.
- 1 narrativa em ciclo (3 a 4 etapas): o objeto, a frase e o indicador mudam **juntos**. Mouse assume o controle.
- **Uma cena só**: fundo e cenário próprio atravessam a tela; o formulário é vidro dentro dela e conversa com o protagonista.
- Formulário parado, alto contraste, uma ação principal.
- Fundo discreto e ligado ao tema (horizonte de pontos, névoa, um brilho).
- Tipografia grande e curta; destaque por cor ou opacidade de palavras.
- Transição de entrada que **continua** na tela seguinte.

## Liberdade criativa
O usuário pediu que haja iniciativa: propor e aplicar ideias próprias é bem-vindo quando reforçam o protagonista e o
pedido. Não vale para mover ou remover o que não foi pedido. Dizer no relato o que foi ideia própria.

## Regras de engenharia
- Sem bibliotecas ou recursos de terceiros sem aprovação (CSP, superfície de ataque). Canvas 2D e CSS próprios resolvem
  a maioria dos efeitos; se Three.js ou GSAP forem necessários, instalar com versão fixa e justificar.
- Nunca copiar código, arte, fontes ou modelos 3D dos sites estudados: recriar a **ideia** do nosso jeito.
- Antes de entregar, comparar com as referências: nenhum traço reconhecível delas (grade, composição, ornamento) fica.
- Respeitar `prefers-reduced-motion` ou, se o produto decidir animar mesmo assim, oferecer como desligar; pausar com a
  aba oculta; limitar partículas e resolução.
- Animação nunca atrasa nem participa da autenticação; camadas decorativas com `pointer-events: none`.
- Eventos da decoração nunca carregam o que a pessoa digitou.
- Tela antes do login não revela ferramentas, fornecedores nem dados internos.
- Marca oficial não é redesenhada nem cortada.

## Ritual de aprendizado (fim de todo trabalho visual)
1. Retorno recebido → `gosto-e-licoes.md`, de preferência com as palavras usadas.
2. Rodada feita → uma linha em `diario.md` (o que foi feito, retorno, lição). Sem retorno ainda: "a confirmar", e
   completar quando chegar.
3. Técnica nova que funcionou ou armadilha → `tecnicas.md` ou `testes.md`.
4. Peça reaproveitável → versão genérica em `assets/` ou `scripts/`, testada.
5. Site novo → observar em repouso, com mouse e com rolagem; anotar em `estudos-de-sites.md`.

## Esta skill vai para o GitHub
Ela será publicada para ser guardada e continuar treinando. Por isso **não registrar aqui**: nomes de empresa, pessoas
ou produtos internos, endereços internos, caminhos de máquina, chaves, dados reais, logos ou código de produto de
terceiros. Enviar só quando o usuário pedir, e rodar antes `python3 scripts/conferir_publicacao.py`.
