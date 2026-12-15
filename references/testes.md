# Como testar antes de entregar

## Bancada: a tela real sem Node
`scripts/montar_bancada.py` copia compilador, React e tipos do `node_modules` do próprio projeto e roda os `.tsx` reais.

```bash
python3 scripts/montar_bancada.py --projeto <pasta-do-front> --saida <pasta-local> \
  --arquivos app/tela/page.tsx components/Peca.tsx --pagina @/app/tela/page \
  --provedor @/components/Provedor:Provedor --css app/globals.css --publico marca.png \
  --resposta-api '{"enabled": true}'
```
Servir a pasta com `python3 -m http.server` e abrir no navegador do app:
- `index.html`: a tela rodando. Conferir `__errors` no console.
- `tipos.html`: verificação `strict`. Resultado em `__tipos`.

Parâmetros da bancada na URL: `atraso=<ms>` segura a resposta simulada (ver o carregamento) e `erro=1` faz a API
recusar. Para parar numa tela que redireciona sozinha, interceptar o `setTimeout` do redirecionamento no console.

Chamadas `/api/` recebem uma resposta de mentira: **nada vai para o sistema real**. Import que a bancada não resolve:
incluir em `--arquivos` ou trocar com `--substituto modulo=arquivo.js`.

**Limites:** não é o build do framework (rotas, fontes do framework, CSS modules e componentes de servidor ficam de
fora) e só confere os arquivos copiados. Continuar rodando a checagem de tipos e o build no ambiente de verdade.

Esperado: vários 404 no console (o carregador tentando `.tsx`, `.ts` e `index`). As fontes do framework não entram:
a bancada usa a fonte do sistema, então conferir quebra de linha de novo com a fonte real.

## Painéis com dados
Trocar o cliente de API e o menu por substitutos com **dados inventados** e um parâmetro de cenário na URL (grave,
atenção, em dia, sem acesso). Rodar a tela **antes** da mudança na mesma bancada, para comparar. Para provar que a
animação para fora da tela, contar as chamadas de `clearRect` por canvas: visível, rolado para longe e de volta.
Mexeu numa peça compartilhada: rodar de novo todas as telas que a usam.

## Roteiro de conferência
1. Tela grande, notebook baixo (1280x660) e celular (375 px, sem rolagem lateral: `scrollWidth == innerWidth`).
2. Cada interação nova, com screenshot depois de um tempo de espera (a transição precisa terminar).
3. Teclado: Esc, setas, foco visível, foco volta para onde estava.
4. Clique fora, troca de idioma, estado de erro.
5. Sem animação (quadro parado legível).
6. `__errors` vazio e quadros por segundo medidos com `requestAnimationFrame`.

## Armadilhas do teste
- Um screenshot logo após digitar pode mostrar o quadro anterior: esperar e repetir antes de concluir que é erro.
- Erro de tipo em massa do tipo "`div` não existe" é a bancada sem achar um arquivo de tipos, não o código.
- Réplica da tela em HTML solto não vale como teste: esconde diferenças de CSS e de lógica.
- Rolagem e ajuste de janela podem limpar o tamanho emulado: reaplicar e voltar ao normal no fim.

## Hover que treme (cartões que reagem ao cursor)
- Com o painel do navegador escondido, `requestAnimationFrame` quase não roda: mostrar o painel antes de medir quadros.
- Medir, durante o hover, a posição de cada cartão, a altura do bloco de cima e `scrollHeight`; contar quantas vezes
  o texto do estado muda ao ir de um cartão a outro e ao passar rápido sem parar (deve ser uma troca no máximo).
- Evitar `transform` no hover do próprio elemento que recebe o cursor.
