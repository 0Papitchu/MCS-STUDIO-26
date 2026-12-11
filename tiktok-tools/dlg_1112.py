import json, sys, math, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
G = '/home/user/glass/'; D = '/home/user/dlg/'
PEARL = (239, 234, 228); INK = (20, 18, 22); CHERRY = (122, 16, 32)

def F(name, size, w=None):
    f = ImageFont.truetype(G + name, size)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f

SANS_B = lambda s: F('InterTight.ttf', s, 650)
SANS_X = lambda s: F('InterTight.ttf', s, 800)
SANS_M = lambda s: F('InterTight.ttf', s, 500)
SERIF = lambda s: F('InstrumentSerif-Italic.ttf', s)
MONO = lambda s: F('Mono.ttf', s)

DUR = [5.6, 5.6, 1.68, 6.32, 1.52, 9.52, 1.28, 5.52, 4.16]
SPK = ['I', 'C', 'I', 'C', 'I', 'C', 'I', 'C', 'I']
WORDS = json.load(open(D + 'words.json'))
GAP, T0, TAIL = 0.32, 0.25, 0.9
OFF = []; t = T0
for d in DUR: OFF.append(t); t += d + GAP
TOTAL = OFF[-1] + DUR[-1] + TAIL
NF = int(TOTAL * FPS)

REPL = {'Mille': '1 500', 'cinq': None, 'cents': None}

def chunks(li):
    out, cur = [], []
    for w in WORDS[li]:
        txt, s, e = w
        if txt in ('?', '?!', '!', ':') and cur:
            cur[-1][0] += ' ' + txt; cur[-1][2] = e
        else:
            if txt in REPL:
                r = REPL[txt]
                if r is None:
                    if cur: cur[-1][2] = e
                    continue
                txt = r
            cur.append([txt, s, e])
        if cur and cur[-1][0][-1] in '.?!':
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out
CH = [chunks(i) for i in range(9)]

# ---------- poses ----------
POSES = {}
for name, face in [('metis', (720, 990)), ('phone', (768, 1350)), ('point', (660, 1170))]:
    im = Image.open(D + name + '.jpg').convert('RGB')
    a = np.asarray(im).astype(np.int16)
    m = np.clip((a[..., 0] - np.maximum(a[..., 1], a[..., 2]) - 25) * 5, 0, 255).astype(np.uint8)
    box = np.zeros_like(m); fx, fy = face
    box[max(0, fy - 300):fy + 260, max(0, fx - 320):fx + 320] = 1
    m = m * box
    mi = Image.fromarray(m)
    g = np.asarray(mi.filter(ImageFilter.GaussianBlur(5))).astype(np.float32) + \
        np.asarray(mi.filter(ImageFilter.GaussianBlur(22))).astype(np.float32) * 2.2
    POSES[name] = (im, Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)), face)

def photo(name, z, fpos, extra=0.0):
    im, glow, face = POSES[name]
    sw, sh = im.size
    S = max(W / sw, H / sh) * z
    cx = sw / 2 + (face[0] - sw / 2) * fpos
    cy = sh / 2 + (face[1] - sh / 2) * fpos + extra
    hw, hh = W / 2 / S, H / 2 / S
    cx = min(max(cx, hw), sw - hw); cy = min(max(cy, hh), sh - hh)
    data = (1 / S, 0, cx - hw, 0, 1 / S, cy - hh)
    return (im.transform((W, H), Image.AFFINE, data, Image.BILINEAR),
            glow.transform((W, H), Image.AFFINE, data, Image.BILINEAR))

# ---------- audio rms ----------
RMS = []
for i in range(9):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', D + f'{i+1}.mp3', '-ac', '1', '-ar', '24000', '-f', 's16le', '-'],
                         capture_output=True).stdout
    s = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    n = 24000 // FPS; k = len(s) // n
    r = np.sqrt((s[:k * n].reshape(k, n) ** 2).mean(1))
    r = r / (r.max() + 1e-6)
    RMS.append(np.convolve(r, [0.25, 0.5, 0.25], 'same'))

def rms_at(t):
    for i in range(9):
        if SPK[i] == 'I' and OFF[i] <= t < OFF[i] + DUR[i]:
            k = int((t - OFF[i]) * FPS)
            return float(RMS[i][min(k, len(RMS[i]) - 1)])
    return 0.0

# ---------- shots ----------
# icon shot: (t0, 'I', pose, z0, z1, fpos)
# claude shot: (t0, 'C', big, caption, proof)
SH = []
SH.append((0.0, 'I', 'metis', 1.0, 1.07, 0.0))
SH.append((OFF[0] + 3.1, 'I', 'metis', 1.5, 1.58, 1.0))
SH.append((OFF[1] - 0.1, 'C', '3 étapes', 'script → voix → rendu', None))
SH.append((OFF[1] + 1.35, 'C', '1 · Script', 'une source officielle par chiffre', 'scr'))
SH.append((OFF[2] - 0.1, 'I', 'phone', 1.12, 1.22, 0.7))
SH.append((OFF[3] - 0.1, 'C', '2 · Voix', 'voix de synthèse ElevenLabs', None))
SH.append((OFF[3] + 3.0, 'C', 'Mot à mot', 'chaque mot a son horodatage', 'wrd'))
SH.append((OFF[4] - 0.1, 'I', 'metis', 1.32, 1.42, 1.0))
SH.append((OFF[5] - 0.1, 'C', '3 · Rendu', 'Python dessine, ffmpeg assemble', 'code'))
SH.append((OFF[5] + 6.8, 'C', '≈ 1 500', 'images, rendues en ~1 min', 'log'))
SH.append((OFF[6] - 0.1, 'I', 'point', 1.08, 1.2, 0.6))
SH.append((OFF[7] - 0.1, 'C', 'Vraie page', 'la phrase exacte, surlignée', 'nano'))
SH.append((OFF[7] + 4.2, 'C', '0', 'image inventée', 'nano'))
SH.append((OFF[8] - 0.1, 'I', 'point', 1.3, 1.36, 1.0))
CUTS = [s[0] for s in SH[1:]]

def shot_at(t):
    cur = SH[0]; idx = 0
    for i, s in enumerate(SH):
        if t >= s[0]: cur, idx = s, i
    nxt = SH[idx + 1][0] if idx + 1 < len(SH) else TOTAL
    return cur, t - cur[0], nxt - cur[0]

def ease(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3

# ---------- static layers ----------
cbg = Image.open(D + 'metis.jpg').convert('RGB').resize((1080, 1935)).filter(ImageFilter.GaussianBlur(38))
cbg = Image.blend(cbg, Image.new('RGB', cbg.size, PEARL), 0.5)
cbg = cbg.resize((1140, 2040))
PROOF = {}
SRC = {'scr': 'NOTRE SCRIPT · VIDÉO N°016', 'wrd': 'VOIX ELEVENLABS · HORODATAGE', 'code': 'NOTRE CODE · DLG.PY', 'log': 'RENDU DU 09.12.2026', 'nano': 'VIDÉO N°016 · BLOG.GOOGLE'}
for p in ['scr', 'wrd', 'code', 'log', 'nano']:
    im = Image.open('/home/user/o5/' + p + '.png').convert('RGB')
    sc = min(936 / im.width, 380 / im.height); im = im.resize((round(im.width * sc), round(im.height * sc)), Image.LANCZOS)
    w = im.width
    pad = 26; cw, chh = w + 2 * pad, im.height + 2 * pad + 52
    card = Image.new('RGBA', (cw + 60, chh + 60), (0, 0, 0, 0))
    sh = Image.new('RGBA', card.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((30, 40, 30 + cw, 40 + chh), 28, fill=(40, 20, 25, 70))
    card = Image.alpha_composite(card, sh.filter(ImageFilter.GaussianBlur(16)))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle((30, 30, 30 + cw, 30 + chh), 28, fill=(255, 255, 255, 255))
    d.text((30 + pad, 30 + pad - 2), 'PREUVE · ' + SRC[p], font=MONO(22), fill=CHERRY)
    card.paste(im, (30 + pad, 30 + pad + 46))
    PROOF[p] = card
# listener avatar
av = POSES['metis'][0].crop((720 - 260, 990 - 300, 720 + 260, 990 + 220)).resize((176, 176), Image.LANCZOS)
mk = Image.new('L', (176, 176), 0); ImageDraw.Draw(mk).ellipse((0, 0, 175, 175), fill=255)
AV = Image.new('RGBA', (196, 196), (0, 0, 0, 0)); ImageDraw.Draw(AV).ellipse((0, 0, 195, 195), fill=CHERRY)
AV.paste(av, (10, 10), mk)
rng = np.random.default_rng(7)
GRAIN = rng.integers(-7, 8, (H, W, 1), dtype=np.int16)

def asterisk(d, x, y, r, col, w=4):
    for k in range(4):
        a = k * math.pi / 4
        d.line((x - r * math.cos(a), y - r * math.sin(a), x + r * math.cos(a), y + r * math.sin(a)), fill=col, width=w)

# ---------- bubbles ----------
def layout(tokens, font, maxw, d):
    lines, cur, cw = [], [], 0
    sp = d.textlength(' ', font=font)
    for tk in tokens:
        w = d.textlength(tk[0], font=font)
        if cur and cw + sp + w > maxw:
            lines.append(cur); cur, cw = [], 0
        cur.append((tk, w)); cw += (sp if len(cur) > 1 else 0) + w
    if cur: lines.append(cur)
    return lines, sp

TMP = ImageDraw.Draw(Image.new('RGB', (10, 10)))
def bubble(tokens, tl, kind):
    if kind == 'I':
        font, lh, fill, txt, dim, hi = SANS_B(52), 66, CHERRY + (255,), (255, 255, 255, 255), (255, 255, 255, 95), (255, 255, 255, 255)
    else:
        font, lh, fill, txt, dim, hi = SERIF(70), 76, (255, 255, 255, 228), INK + (255,), INK + (60,), CHERRY + (255,)
    maxw = 820
    lines, sp = layout(tokens, font, maxw, TMP)
    bw = int(max(sum(w for _, w in l) + sp * (len(l) - 1) for l in lines)) + 76
    bh = len(lines) * lh + 52
    im = Image.new('RGBA', (bw + 20, bh + 40), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, bw, bh), 40, fill=fill)
    if kind == 'I': d.polygon([(bw - 70, bh - 2), (bw - 20, bh + 34), (bw - 30, bh - 2)], fill=fill)
    else: d.polygon([(40, bh - 2), (30, bh + 34), (90, bh - 2)], fill=fill)
    y = 26 + (6 if kind == 'C' else 4)
    for l in lines:
        x = 38
        for tk, w in l:
            s, e = tk[1], tk[2]
            col = dim if tl < s else (hi if (kind == 'C' and tl < e + 0.12) else txt)
            d.text((x, y), tk[0], font=font, fill=col)
            x += w + sp
        y += lh
    return im

def chunk_at(li, tl):
    cs = CH[li]; cur = cs[0]
    for c in cs:
        if tl >= c[0][1] - 0.05: cur = c
    return cur, cur[0][1]

def paste_anim(base, im, x, y, p, anchor='l'):
    if p < 1:
        s = 0.9 + 0.1 * ease(p)
        im2 = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.BILINEAR)
        a = np.asarray(im2).copy(); a[..., 3] = (a[..., 3] * min(1, p * 1.6)).astype(np.uint8)
        im2 = Image.fromarray(a)
        dx = 0 if anchor == 'l' else im.width - im2.width
        base.alpha_composite(im2, (int(x + dx), int(y + (im.height - im2.height))))
    else:
        base.alpha_composite(im, (int(x), int(y)))

# ---------- frame ----------
def line_at(t):
    for i in range(9):
        if OFF[i] - 0.15 <= t < OFF[i] + DUR[i] + GAP:
            return i
    return 8 if t > OFF[8] else 0

def frame(fi):
    t = fi / FPS
    s, ts, slen = shot_at(t)
    li = line_at(t)
    if s[1] == 'I':
        _, _, pose, z0, z1, fp = s
        # punch on word onsets
        punch = 0
        if SPK[li] == 'I':
            for w in WORDS[li]:
                dt = t - OFF[li] - w[1]
                if 0 <= dt < 0.18: punch = max(punch, 0.012 * (1 - dt / 0.18))
        z = z0 + (z1 - z0) * (ts / max(slen, 0.1)) + punch
        ph, gl = photo(pose, z, fp)
        a = np.asarray(ph).astype(np.float32)
        r = rms_at(t)
        g = np.asarray(gl).astype(np.float32)[..., None] / 255 * (0.25 + 1.1 * r)
        a = a + g * np.array([255, 60, 90], np.float32)
        base = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert('RGBA')
    else:
        dy = int(40 * (t % 20) / 20)
        base = cbg.crop((30, 40 + dy, 30 + W, 40 + dy + H)).convert('RGBA')
    d = ImageDraw.Draw(base)
    # header
    hc = INK + (255,)
    d.text((60, 66), 'MAISON CAROLE STUDIO', font=MONO(22), fill=hc)
    tw = d.textlength('N°017 — JE TESTE', font=MONO(22))
    d.text((W - 60 - tw, 66), 'N°017 — JE TESTE', font=MONO(22), fill=hc)
    d.line((60, 112, W - 60, 112), fill=INK + (50,), width=2)
    d.line((60, 112, 60 + (W - 120) * t / TOTAL, 112), fill=CHERRY + (255,), width=4)

    if s[1] == 'C':
        _, _, big, cap, proof = s
        p = ease(ts / 0.35)
        fs = 250
        while fs > 90 and TMP.textlength(big, font=SANS_X(fs)) > 960: fs -= 10
        yb = 760 + (40 if proof is None else 0) + int(70 * (1 - p))
        lay = Image.new('RGBA', (W, 420), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
        ld.text((60, 0), big, font=SANS_X(fs), fill=CHERRY + (255,))
        bb = ld.textbbox((60, 0), big, font=SANS_X(fs))
        ld.text((64, bb[3] + 22), cap, font=SANS_M(46), fill=INK + (255,))
        la = np.asarray(lay).copy(); la[..., 3] = (la[..., 3] * p).astype(np.uint8)
        base.alpha_composite(Image.fromarray(la), (0, yb - bb[1]))
        if proof:
            pc = PROOF[proof]; pp = ease((ts - 0.2) / 0.4)
            if pp > 0:
                x = 30 + int((1 - pp) * 700)
                a = np.asarray(pc).copy(); a[..., 3] = (a[..., 3] * pp).astype(np.uint8)
                base.alpha_composite(Image.fromarray(a), (x + (936 + 112 - pc.width) // 2, min(1170, 1610 - pc.height)))
        # listener
        bob = int(4 * math.sin(t * 3.1))
        base.alpha_composite(AV, (60, 1630 + bob))
        d = ImageDraw.Draw(base)
        d.text((280, 1690), 'MAISON CAROLE', font=MONO(24), fill=INK + (255,))
        dots = int(t * 3) % 4
        d.text((280, 1728), 'écoute' + '.' * dots, font=MONO(24), fill=INK + (150,))
    else:
        if li == 0 and t < OFF[0] + 3.1:
            p = ease(t / 0.5) if t > 0 else 1
            d.text((60, 168), 'LA MÉTHODE', font=MONO(28), fill=CHERRY + (255,))
            lay = Image.new('RGBA', (W, 220), (0, 0, 0, 0))
            ImageDraw.Draw(lay).text((52, 0), 'Zéro montage', font=SERIF(160), fill=INK + (255,))
            base.alpha_composite(lay, (0, 206 + int(30 * (1 - p))))

    # bubble for current speaker
    tl = t - OFF[li]
    if tl > -0.15:
        ch, c0 = chunk_at(li, tl)
        b = bubble(ch, tl, SPK[li])
        pa = (tl - c0 + 0.12) / 0.2
        if SPK[li] == 'I':
            by = 1340 if s[1] == 'I' else 1400
            lab_y = by - 46
            ImageDraw.Draw(base).text((W - 60 - TMP.textlength('MAISON CAROLE', font=MONO(24)), lab_y), 'MAISON CAROLE',
                                      font=MONO(24), fill=(255, 255, 255, 255) if s[1] == 'I' else INK + (255,))
            paste_anim(base, b, W - 60 - (b.width - 20), by, pa, 'r')
        else:
            by = 230
            dd = ImageDraw.Draw(base)
            asterisk(dd, 76, 214 - 10, 13, CHERRY + (255,), 4)
            dd.text((100, 200), 'CLAUDE', font=MONO(24), fill=INK + (255,))
            paste_anim(base, b, 60, by + 20, pa, 'l')
            # push media down when the bubble is tall: handled by fixed layout (bubble max 3 lines ~ 280px)
    # CTA arrow on last line
    if li == 8 and tl > 2.1:
        q = ease((tl - 2.1) / 0.3)
        dd = ImageDraw.Draw(base)
        y = 1700 + int(10 * math.sin(t * 6))
        dd.text((W - 60 - TMP.textlength('↓ COMMENTAIRES', font=MONO(30)), y), '↓ COMMENTAIRES', font=MONO(30),
                fill=(255, 255, 255, int(255 * q)))
    # wipe band around cuts
    for c in CUTS:
        u = (t - c + 0.1) / 0.24
        if 0 <= u <= 1:
            x = -320 + (W + 640) * ease(u)
            ImageDraw.Draw(base).polygon([(x - 70, 0), (x + 70, 0), (x - 30, H), (x - 170, H)], fill=CHERRY + (255,))
    a = np.asarray(base.convert('RGB')).astype(np.int16) + GRAIN
    return np.clip(a, 0, 255).astype(np.uint8)

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'preview':
        for ts in sys.argv[2:]:
            fr = frame(int(float(ts) * FPS))
            Image.fromarray(fr).resize((540, 960), Image.LANCZOS).save(D + f'pv_{ts}.jpg', quality=82)
        print('TOTAL', TOTAL, 'OFF', [round(o, 2) for o in OFF])
    elif mode == 'seg':
        a, b, out = int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                              '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
        for i in range(a, b): p.stdin.write(frame(i).tobytes())
        p.stdin.close(); p.wait()
    elif mode == 'info':
        print(NF, TOTAL, json.dumps([round(o, 3) for o in OFF], separators=(',', ':')), json.dumps([round(c, 3) for c in CUTS], separators=(',', ':')))
