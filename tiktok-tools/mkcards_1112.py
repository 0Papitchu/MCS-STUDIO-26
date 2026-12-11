# Cartes "preuve" du 11/12 : extraits réels de notre chaîne (script, horodatage, code, log) + carte de la vidéo N°016
from PIL import Image, ImageDraw, ImageFont
import subprocess
G='/home/user/glass/'; O='/home/user/o5/'
INK=(20,18,22); CH=(122,16,32)
def card(lines, name, size=34):
    f=ImageFont.truetype(G+'Mono.ttf', size)
    try: f.set_variation_by_axes([500])
    except Exception: pass
    lh=int(size*1.45); w=1100; h=lh*len(lines)+20
    im=Image.new('RGB',(w,h),'white'); d=ImageDraw.Draw(im)
    for i,(txt,hi) in enumerate(lines):
        y=10+i*lh
        if hi:
            tw=d.textlength(txt,font=f); d.rounded_rectangle((0,y-4,tw+16,y+lh-8),8,fill=CH)
            d.text((8,y),txt,font=f,fill='white')
        else: d.text((8,y),txt,font=f,fill=INK)
    im.save(O+name+'.png')
card([("2. CLAUDE : C'est leur nouveau modèle",0),("   d'image. Tu touches un objet…",0),("",0),("## Sources",0),("- blog.google/…/nano-banana-3/",1),("  (08/12/2026)",0)],'scr')
card([('["Chaque",    3.12, 3.36],',0),('["mot",       3.44, 3.60],',0),('["est",       3.68, 3.84],',0),('["horodaté,", 3.92, 4.72],',1)],'wrd',36)
card([("p = Popen(['ffmpeg', '-f', 'rawvideo',",0),("          '-s', '1080x1920', '-r', '30', …])",0),("for i in range(a, b):",0),("    p.stdin.write(frame(i).tobytes())",1)],'code',32)
card([("$ bash render.sh",0),("frames 1456 cores 4",1),("nano_0912.mp4  38 Mo",0),("durée : 48.553 s",0)],'log',38)
subprocess.run(['ffmpeg','-v','error','-y','-ss','36.0','-i',O+'nano.mp4','-frames:v','1',O+'nano_f.png'],check=True)
im=Image.open(O+'nano_f.png').convert('RGB')
im.crop((60,1210,1030,1590)).save(O+'nano.png')
print('cards ok')
