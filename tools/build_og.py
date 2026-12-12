#!/usr/bin/env python3
"""Jana imej kongsi 1200x630 per bahagian ke img/og/. Perlukan Pillow dan fon Inter."""
from PIL import Image, ImageDraw, ImageFont
import os
F='/usr/share/fonts/opentype/inter/Inter-%s.otf'
S=[('belajar','Belajar','HTML, CSS, JS, Python, C/C++/C#, Git dan banyak lagi, percuma','#0f766e','#115e59','📘'),
('rujukan','Rujukan & idea','Fungsi CSS/JS, Python & PHP, game, komponen UI dan 25 idea projek','#2563eb','#1e3a8a','🧩'),
('efek','Efek & animasi','184 efek dengan demo hidup, ditapis ikut beban dan GPU','#7c3aed','#4c1d95','✨'),
('kamus','Kamus istilah web','Istilah web dalam bahasa mudah, dengan contoh','#ea580c','#9a3412','📖'),
('sumber','Sumber belajar percuma','Kursus dan tapak percuma yang disemak','#16a34a','#14532d','🎓'),
('mula','Mula dari sini','Laluan belajar untuk pemula, langkah demi langkah','#db2777','#831843','🚀')]
def hexrgb(h): h=h.lstrip('#');return tuple(int(h[i:i+2],16) for i in (0,2,4))
def wrap(d,t,f,w):
    out=[];cur=''
    for wd in t.split():
        x=(cur+' '+wd).strip()
        if d.textlength(x,font=f)>w: out.append(cur);cur=wd
        else: cur=x
    return out+[cur]
for k,title,sub,c1,c2,_ in S:
    W,H=1200,630;im=Image.new('RGB',(W,H));px=im.load();a,b=hexrgb(c1),hexrgb(c2)
    for y in range(H):
        for x in range(0,W):
            t=(x*0.6+y*0.8)/(W*0.6+H*0.8);px[x,y]=tuple(int(a[i]*(1-t)+b[i]*t) for i in range(3))
    ov=Image.new('RGBA',(W,H),(0,0,0,0));o=ImageDraw.Draw(ov)
    o.ellipse((760,-120,1340,460),fill=(255,255,255,26));o.ellipse((900,300,1400,800),fill=(255,255,255,20));o.rounded_rectangle((820,170,1100,330),30,fill=(255,255,255,36));o.rounded_rectangle((860,360,1140,420),20,fill=(255,255,255,28))
    im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB');d=ImageDraw.Draw(im)
    d.text((70,70),'KATALOG WEB',font=ImageFont.truetype(F%'Bold',30),fill=(255,255,255))
    d.rounded_rectangle((70,126,150,132),3,fill=(255,255,255))
    ft=ImageFont.truetype(F%'Bold',88);y=210
    for ln in wrap(d,title,ft,700): d.text((70,y),ln,font=ft,fill='white');y+=100
    fs=ImageFont.truetype(F%'Regular',36);y+=20
    for ln in wrap(d,sub,fs,700): d.text((70,y),ln,font=fs,fill=(255,255,255));y+=50
    d.text((70,H-80),'Percuma · tanpa akaun · bahasa mudah',font=ImageFont.truetype(F%'SemiBold',28),fill=(255,255,255))
    im.save(f'img/og/{k}.jpg',quality=84,optimize=True)
print('ok')
