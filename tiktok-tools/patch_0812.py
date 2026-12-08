s=open('dlg.py').read()
def R(a,b):
    global s
    assert a in s, a[:60]; s=s.replace(a,b)
R("DUR = [4.754, 7.706, 2.586, 6.191, 2.038, 5.956, 2.038, 2.116, 3.239]","DUR = [4.33, 8.03, 1.63, 5.07, 2.35, 6.27, 1.47, 7.23, 3.39]")
R("""REPL = {'zéro': '0,39', 'virgule': None, 'trente-neuf': None, 'soixante-dix': '70', 'deux': '2\\u00a0000',
        'mille': None, 'trois': '3', 'dix': '10'}""","REPL = {'soixante': '60'}")
R("if txt in ('?', '?!', '!') and cur:","if txt in ('?', '?!', '!', ':') and cur:")
i=s.index("SH = []"); j=s.index("CUTS = ")
s=s[:i]+"""SH = []
SH.append((0.0, 'I', 'metis', 1.0, 1.07, 0.0))
SH.append((OFF[0] + 2.0, 'I', 'metis', 1.5, 1.58, 1.0))
SH.append((OFF[1] - 0.1, 'C', 'OpusClip', '1 · longue vidéo → clips verticaux', None))
SH.append((OFF[1] + 4.6, 'C', 'Sous-titres IA', 'clips verticaux, recadrage auto', 'op'))
SH.append((OFF[2] - 0.1, 'I', 'phone', 1.12, 1.22, 0.7))
SH.append((OFF[3] - 0.1, 'C', '60 crédits', 'par mois, gratuits · avec filigrane', 'op'))
SH.append((OFF[4] - 0.1, 'I', 'metis', 1.32, 1.42, 1.0))
SH.append((OFF[5] - 0.1, 'C', 'Descript', '2 · enregistrer, monter, mixer', None))
SH.append((OFF[5] + 2.3, 'C', '0\\u00a0€', 'offre gratuite, montage par le texte', 'de'))
SH.append((OFF[6] - 0.1, 'I', 'point', 1.08, 1.2, 0.6))
SH.append((OFF[7] - 0.1, 'C', 'DaVinci Resolve', '3 · le montage pro', None))
SH.append((OFF[7] + 3.4, 'C', '4K · 60\\u00a0i/s', 'dans la version gratuite', 'dv'))
SH.append((OFF[8] - 0.1, 'I', 'point', 1.3, 1.36, 1.0))
"""+s[j:]
i=s.index("PROOF = {}"); j=s.index("# listener avatar")
s=s[:i]+"""PROOF = {}
SRC = {'op': 'OPUS.PRO/PRICING', 'de': 'DESCRIPT.COM/PRICING', 'dv': 'BLACKMAGICDESIGN.COM'}
for p in ['op', 'de', 'dv']:
    im = Image.open('/home/user/o5/' + p + '.png').convert('RGB')
    sc = min(936 / im.width, 440 / im.height); im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    w = im.width
    pad = 26; cw, chh = w + 2 * pad, im.height + 2 * pad + 52
    card = Image.new('RGBA', (cw + 60, chh + 60), (0, 0, 0, 0))
    sh = Image.new('RGBA', card.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((30, 40, 30 + cw, 40 + chh), 28, fill=(40, 20, 25, 70))
    card = Image.alpha_composite(card, sh.filter(ImageFilter.GaussianBlur(16)))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle((30, 30, 30 + cw, 30 + chh), 28, fill=(255, 255, 255, 255))
    d.text((30 + pad, 30 + pad - 2), 'SOURCE · ' + SRC[p] + ' · 08.12.2026', font=MONO(22), fill=CHERRY)
    card.paste(im, (30 + pad, 30 + pad + 46))
    PROOF[p] = card
"""+s[j:]
R("N°014 — ACTU IA","N°015 — OUTILS IA")
R("'CE QUI CHANGE VRAIMENT'","'3 OUTILS · 0 €'")
R("text((52, 0), 'Gemini 4 Live', font=SERIF(168)","text((52, 0), 'Monter sans payer', font=SERIF(140)")
R("if li == 0 and t < OFF[0] + 3.0:","if li == 0 and t < OFF[0] + 2.0:")
R("base.alpha_composite(Image.fromarray(a), (x, 1190))","base.alpha_composite(Image.fromarray(a), (x + (936 + 112 - pc.width) // 2, 1170))")
open('dlg.py','w').write(s); print('patched')
