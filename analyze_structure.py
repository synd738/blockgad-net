from pathlib import Path

t = Path('index.html').read_text('utf-8', errors='replace')

casino_pos = t.find('style_presaleislive__eIxJ1')
custom_pos = t.find('id="custom-hero-action-buttons"')
button_pos = t.find('style_button__YBwt4')

print(f'Casino is live section: {casino_pos}')
print(f'Custom div: {custom_pos}')
print(f'YBwt4 button: {button_pos}')
print()

print('Order:')
if casino_pos < custom_pos < button_pos:
    print('Casino < Custom < Button')
elif casino_pos < button_pos < custom_pos:
    print('Casino < Button < Custom')
else:
    print('Other order')

print()
print('Between Casino and Button:')
print(t[casino_pos:button_pos+200])
