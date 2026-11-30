# Mide el cambio por familia de color entre la corrección REC.709 y el grade (clips héroe).
# Uso: python tools/analizar-matices.py C029 HLQR7670 C3698
import json, sys, numpy as np
from PIL import Image
import os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets") + "/"
# Usa los fotogramas a resolución completa si existen; si no, las copias de 1280 px en assets/web.
def ruta(n): return A + n if os.path.exists(A + n) else A + "web/" + n
FAM = [("Rojos",345,15),("Naranjas / piel",15,45),("Amarillos",45,70),("Verdes",70,160),("Cian",160,200),("Azules",200,260),("Magentas",260,345)]
def hsv(p):
    a = np.asarray(Image.open(p).convert("RGB").resize((960,540)), dtype=np.float32)/255
    r,g,b = a[...,0],a[...,1],a[...,2]
    mx=a.max(-1); mn=a.min(-1); d=mx-mn+1e-6
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60
    s=np.where(mx>0,(mx-mn)/(mx+1e-6),0)
    return h,s,mx
out={}
for clip in sys.argv[1:]:
    h0,s0,v0=hsv(ruta(clip+"_mid.jpg")); h1,s1,v1=hsv(ruta(clip+"_grade.jpg"))
    valid=(s0>0.08)&(v0>0.06)&(v0<0.97)&(s1>0.04)
    rows=[]
    for name,lo,hi in FAM:
        m=valid&(((h0>=lo)&(h0<hi)) if lo<hi else ((h0>=lo)|(h0<hi)))
        share=m.sum()/m.size*100
        if share<0.5: continue
        dh=((h1[m]-h0[m]+180)%360)-180
        rows.append({"familia":name,"area":round(float(share),1),
          "giro":round(float(np.median(dh)),1),
          "sat":round(float((np.mean(s1[m])/np.mean(s0[m])-1)*100)),
          "luz":round(float((np.mean(v1[m])-np.mean(v0[m]))*100),1),
          "hue_desde":round(float(np.median(h0[m]))),"hue_hasta":round(float(np.median(h0[m]+dh)%360))})
    out[clip]={"global":{"sat":round(float((s1.mean()/s0.mean()-1)*100)),"luz":round(float((v1.mean()-v0.mean())*100),1)},"familias":rows}
open(A+"matices.json","w",encoding="utf8").write(json.dumps(out,ensure_ascii=False,indent=1)); print("ok assets/matices.json")
