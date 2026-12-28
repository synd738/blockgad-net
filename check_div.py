from pathlib import Path
t = Path('index.html').read_text('utf-8', errors='replace')
start_marker = 'id="custom-hero-action-buttons"'
i = t.find(start_marker)
print('Custom div found at:', i)
print('Content (next 1000 chars):')
print(t[i:i+1000])
