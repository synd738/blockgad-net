from pathlib import Path
root = Path(r'c:\Users\OPPYBEST\Downloads\BlockDAG')
pattern = 'purchase3.blockdag.network'
script_tags = '<script src="/dev-releases/wallet-connection-modal.js"></script>\n<script src="/dev-releases/buy-buttons-override.js"></script>'
patched = []
for path in sorted(root.rglob('*.html')):
    try:
        text = path.read_text(encoding='utf-8')
    except UnicodeDecodeError:
        continue
    if pattern in text and 'buy-buttons-override.js' not in text:
        idx = text.lower().find('</head>')
        if idx != -1:
            new_text = text[:idx] + script_tags + '\n' + text[idx:]
            path.write_text(new_text, encoding='utf-8')
            patched.append(str(path.relative_to(root)))
print(f'Patched {len(patched)} files')
for p in patched[:50]:
    print(p)
