#!/usr/bin/env python3
"""Confere a skill antes de publicar: segredos, endereços internos, caminhos de máquina, e-mails, IPs e arquivos
inesperados. Termos próprios (nomes de empresa, pessoas, produtos) vêm de um arquivo local que NÃO é publicado:
~/.config/skill-termos-privados.txt (um por linha). Sai com código 1 se achar algo. Não substitui a leitura humana."""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PERMITIDOS = {'.md', '.py', '.js', '.html', '.gitignore', ''}
REGRAS = {
    'endereço interno': r'(?i)\b[\w-]+\.(interno|internal|corp|intranet|lan)\.[\w.-]+',
    'caminho de máquina': r'(/Users/[\w.-]+|/Volumes/[\w.-]+|/home/[\w.-]+|\b[A-Z]:\\[\w-]+)',
    'e-mail': r'\b[\w.+-]+@[\w-]+\.[A-Za-z]{2,}\b',
    'endereço IP': r'\b(?!127\.0\.0\.1|0\.0\.0\.0)(?:\d{1,3}\.){3}\d{1,3}\b',
    'possível segredo': r'(?i)(api[_-]?key|token|secret|senha|password)\s*[:=]\s*["\']?[A-Za-z0-9_\-]{12,}',
    'token de bot ou chave': r'(\b\d{8,10}:[A-Za-z0-9_-]{35}\b|\bsk-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY)',
}
privados = pathlib.Path.home() / '.config' / 'skill-termos-privados.txt'
termos = [t.strip() for t in privados.read_text(encoding='utf-8').splitlines() if t.strip()] if privados.exists() else []

achados, total = [], 0
for arquivo in sorted(RAIZ.rglob('*')):
    if not arquivo.is_file() or '.git' in arquivo.relative_to(RAIZ).parts:
        continue
    total += 1
    nome = arquivo.relative_to(RAIZ)
    if arquivo.suffix not in PERMITIDOS:
        achados.append(f'{nome}: tipo de arquivo inesperado (imagem ou dado pode revelar informação)')
        continue
    for n, linha in enumerate(arquivo.read_text(encoding='utf-8', errors='replace').splitlines(), 1):
        if arquivo.name == 'conferir_publicacao.py':
            break
        for rotulo, regra in REGRAS.items():
            if re.search(regra, linha):
                achados.append(f'{nome}:{n}: {rotulo}')
        for termo in termos:
            if re.search(r'(?i)\b' + re.escape(termo) + r'\b', linha):
                achados.append(f'{nome}:{n}: termo privado')

print(f'{total} arquivos conferidos; {len(termos)} termos privados carregados.')
print('\n'.join(achados) if achados else 'Nada encontrado. Ainda assim, leia a lista de arquivos antes de enviar.')
sys.exit(1 if achados else 0)
