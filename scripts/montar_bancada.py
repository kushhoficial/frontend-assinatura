#!/usr/bin/env python3
"""Monta uma bancada para rodar e conferir telas React/Next reais em um computador sem Node.

Copia, para uma pasta local, o compilador TypeScript, o React e os tipos que já estão no node_modules do projeto,
mais os arquivos de código indicados. Não altera o projeto. Depois: python3 -m http.server na pasta de saída e abrir
index.html (tela rodando) e tipos.html (verificação de tipos em modo strict).
"""
import argparse, json, pathlib, re, shutil, sys

AQUI = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'bancada'


def copiar(origem: pathlib.Path, destino: pathlib.Path):
    destino.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(origem, destino)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--projeto', required=True, help='pasta do front (a que tem node_modules)')
    p.add_argument('--saida', required=True, help='pasta local da bancada')
    p.add_argument('--arquivos', nargs='+', required=True, help='arquivos .ts/.tsx, relativos ao projeto')
    p.add_argument('--pagina', required=True, help="módulo da tela, ex.: @/app/login/page (ou modulo:Nome)")
    p.add_argument('--provedor', action='append', default=[], help='ex.: @/components/Provedor:Provedor')
    p.add_argument('--css', required=True, help='CSS global, relativo ao projeto')
    p.add_argument('--publico', nargs='*', default=[], help='arquivos de public/ usados pela tela')
    p.add_argument('--substituto', action='append', default=[], help='modulo=arquivo.js (CommonJS) para trocar um import')
    p.add_argument('--resposta-api', default='{}', help='JSON devolvido a qualquer chamada /api/ (use dados de mentira)')
    a = p.parse_args()

    projeto, saida = pathlib.Path(a.projeto), pathlib.Path(a.saida)
    nm = projeto / 'node_modules'
    if not (nm / 'typescript').is_dir():
        sys.exit(f'node_modules/typescript não encontrado em {projeto}')

    for rel in ['typescript/lib/typescript.js', 'react/cjs/react.development.js', 'react/cjs/react-jsx-runtime.development.js',
                'react-dom/cjs/react-dom.development.js', 'scheduler/cjs/scheduler.development.js']:
        copiar(nm / rel, saida / 'vendor' / pathlib.Path(rel).name)
    if (nm / 'react-icons').is_dir():
        copiar(nm / 'react-icons/lu/index.js', saida / 'vendor/icons-lu.js')
        copiar(nm / 'react-icons/lib/index.js', saida / 'vendor/icons-index.js')
        for nome in ['iconBase.js', 'iconContext.js', 'iconsManifest.js']:
            copiar(nm / 'react-icons/lib' / nome, saida / 'vendor' / nome)
        for tipo in (nm / 'react-icons/lib').glob('*.d.ts'):
            copiar(tipo, saida / 'tipos' / tipo.name)
        copiar(nm / 'react-icons/lu/index.d.ts', saida / 'tipos/icons-lu.d.ts')
        # outros pacotes de ícones citados no código copiado (bs, fa, si...)
        usados = set()
        for rel in a.arquivos:
            usados.update(re.findall(r"['\"]react-icons/([a-z0-9]+)['\"]", (projeto / rel).read_text(encoding='utf-8')))
        for conjunto in sorted(usados - {'lu', 'lib'}):
            copiar(nm / 'react-icons' / conjunto / 'index.js', saida / 'vendor' / f'icons-{conjunto}.js')
            copiar(nm / 'react-icons' / conjunto / 'index.d.ts', saida / 'tipos' / f'icons-{conjunto}.d.ts')

    for lib in (nm / 'typescript/lib').glob('lib*.d.ts'):
        copiar(lib, saida / 'tipos/lib' / lib.name)
    for rel, nome in [('@types/react/index.d.ts', 'react.d.ts'), ('@types/react/jsx-runtime.d.ts', 'jsx-runtime.d.ts'),
                      ('@types/react/global.d.ts', 'global.d.ts'), ('csstype/index.d.ts', 'csstype.d.ts')]:
        copiar(nm / rel, saida / 'tipos' / nome)
    if (nm / '@types/prop-types/index.d.ts').exists():
        copiar(nm / '@types/prop-types/index.d.ts', saida / 'tipos/prop-types.d.ts')

    for rel in a.arquivos:
        copiar(projeto / rel, saida / 'src' / rel)
    css = (projeto / a.css).read_text(encoding='utf-8')
    for nome in a.publico:
        copiar(projeto / 'public' / nome, saida / nome)
        css = re.sub(r"url\((['\"]?)/" + re.escape(nome), r'url(\1' + nome, css)
    (saida / 'estilo.css').write_text(css, encoding='utf-8')

    trocas = {}
    for item in a.substituto:
        modulo, arquivo = item.split('=', 1)
        nome = 'substitutos/' + re.sub(r'[^\w]+', '_', modulo) + '.js'
        copiar(pathlib.Path(arquivo), saida / nome)
        trocas[modulo] = nome
    (saida / 'config.json').write_text(json.dumps({
        'arquivos': a.arquivos, 'pagina': a.pagina, 'provedores': a.provedor, 'publicos': a.publico,
        'substitutos': trocas, 'respostaApi': json.loads(a.resposta_api)}, ensure_ascii=False, indent=2), encoding='utf-8')
    for nome in ['index.html', 'tipos.html']:
        copiar(AQUI / nome, saida / nome)
    print(f'Bancada pronta em {saida}\n  cd "{saida}" && python3 -m http.server 8765 --bind 127.0.0.1')


if __name__ == '__main__':
    main()
