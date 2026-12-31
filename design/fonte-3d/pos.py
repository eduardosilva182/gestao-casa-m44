import sys,glob
from PIL import Image
import numpy as np
def clean(im,m=.07):
    a=np.asarray(im.convert('RGBA')).astype(float); h,w=a.shape[:2]
    y=np.minimum(np.arange(h),np.arange(h)[::-1])/(h*m); x=np.minimum(np.arange(w),np.arange(w)[::-1])/(w*m)
    f=np.clip(np.minimum.outer(y,x),0,1); f=f*f*(3-2*f)
    al=a[...,3]/255; dark=a[...,:3].max(-1)<70          # sombra: pixels escuros semi-transparentes
    sh=(al<.8)&dark; s=np.clip((al-.11)/.89,0,1)*f
    a[...,3]=np.where(sh,s,al)*255; a[...,3][al<.02]=0
    return Image.fromarray(a.round().astype('uint8'),'RGBA')
if __name__=='__main__':
    for n in ('cidade','praia','solar','sol','sino','gota','sensor','pessoa','nuvem'):
        im=clean(Image.open(f'out/{n}.png'))
        if n in('sol','nuvem'): im=im.crop(im.getbbox())
        im.save(f'web/{n}.webp',quality=88,method=6)
    clean(Image.open('out/ok_005.png'),.05).save('web/caixa-ok-parada.webp',quality=88,method=6)
