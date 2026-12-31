import sys; pass
from lib import *
which=sys.argv[1]; W=int(sys.argv[2]); H=int(sys.argv[3]); S=int(sys.argv[4])
s=reset(W,H,S)
branco=mat('br','#f4f6f7',.35,coat=.4); preto=mat('pr','#1c2530',.35,coat=.5); azul=mat('azul','#1463c8',.3,coat=.6); cinza=mat('ci','#c3ccd2',.45)
aco=mat('aco','#d5dbe0',.22,metal=1); cel=mat('cel','#0f2f66',.1,coat=1); amar=mat('am','#ffc21a',.28,coat=.7,emit='#ffb300',es=.25); coral=mat('co','#e8492f',.3,coat=.6); verde=mat('ve','#36d07a',.3,emit='#36d07a',es=2)
def sol(x,y,z,r):
    sphere(x,y,z,r,amar)
    for i in range(10):
        a=6.283*i/10; o=cyl(0,0,0,r*.13,r*.36,amar,.02,32); o.location=(x+r*1.42*math.cos(a),y,z+r*1.42*math.sin(a)); o.rotation_euler=(0,math.pi/2-a,0)
if which=='solar':
    e=bpy.data.objects.new('e',None); link(e); e.location=(0,0,1.0); e.rotation_euler=(math.radians(38),0,math.radians(-18))
    def P(o,l): o.parent=e; o.location=l
    P(box(0,0,0,2.7,1.75,.10,aco,.03),(0,0,0))
    for i in range(4):
        for j in range(3): P(box(0,0,0,.60,.51,.04,cel,.02),(-1.275+.32+i*.637,-.8+.265+j*.535,.06))
    cyl(0,.12,0,.09,.95,aco,.02); cyl(0,.12,0,.42,.08,branco,.03)
    C=((1.2,-7.4,3.1),(.0,0,.92),76)
elif which=='sol':
    sol(0,0,1,.62); C=((.8,-6,1.9),(0,0,.95),62)
elif which=='sino':
    lathe([(0,.34),(.69,.34)]+cr([(.70,.33),(.745,.36),(.735,.43),(.64,.56),(.53,.78),(.48,1.1),(.42,1.38),(.29,1.56),(.12,1.635),(0,1.65)]),coral,z=.12)
    sphere(0,0,.42,.17,preto); tube([(0,-.0,1.72),(-.13,0,1.86),(0,0,1.99),(.13,0,1.86)],.045,coral,True)
    C=((1.4,-6,2.6),(0,0,1.12),70)
elif which=='gota':
    lathe(cr([(0,0),(.22,.03),(.42,.14),(.56,.33),(.60,.55),(.54,.78),(.40,1.02),(.24,1.26),(.11,1.5),(.03,1.68),(0,1.74)]),mat('g','#199be8',.05,coat=1,emit='#199be8',es=.25),z=.1)
    C=((1.0,-6,2.2),(0,0,.9),70)
elif which=='sensor':
    # roteador e caixinha do sensor com ondas
    box(-1.05,.25,0,1.5,.95,.24,branco,.08)
    for x in (-1.6,-.5):
        o=cyl(x,.62,.18,.05,1.25,preto,.02,32); o.rotation_euler=(math.radians(-6),math.radians(-9 if x<-1 else 9),0)
    for i in range(4): sphere(-1.5+i*.17,-.235,.14,.03,verde)
    box(1.05,-.05,0,1.0,.62,1.05,preto,.10); box(1.05,-.375,.16,.72,.04,.42,branco,.02); box(1.05,-.40,.30,.44,.02,.05,cinza,.005); box(1.05,-.40,.40,.54,.02,.05,cinza,.005)
    sphere(1.05,-.37,.82,.055,verde); tube([(1.5,-.05,.6),(1.72,-.03,.52),(1.80,.02,.2),(1.86,.3,.04)],.035,preto)
    cyl(1.52,-.05,.55,.07,.12,cinza,.01)
    for k,r in enumerate((.26,.46,.66)):
        pts=[(r*math.sin(a),0,r*math.cos(a)) for a in [(-.8+1.6*i/8) for i in range(9)]]
        o=tube(pts,.045,azul); o.location=(.0,-.1,.95); 
    C=((1.6,-7.6,3.0),(-.02,0,.70),70)
elif which=='pessoa':
    sphere(0,0,1.32,.40,mat('pele','#c98a5e',.5)); lathe([(0,0),(.60,0)]+cr([(.62,0),(.70,.08),(.68,.35),(.52,.66),(.30,.84),(0,.90)]),azul); 
    C=((1.2,-6,2.3),(0,0,.86),66)
if which=='nuvem':
    n=mat('nu','#ffffff',.9,sss=.3)
    for x,z,r in ((-.95,.3,.34),(-.45,.5,.52),(.2,.62,.62),(.78,.42,.45),(1.18,.26,.28)): sphere(x,0,z,r,n,(1,.8,.92))
    box(.08,0,.0,2.3,.55,.42,n,.2); C=((.4,-7,1.3),(.1,0,.5),62)
if which not in ('sol','nuvem'): catcher(0,60)
sun((-.55,.7,-1.0),2.5,'#fff0d2',.10); area((-3.5,-3.5,4.5),(0,0,1),3,210); area((4,-2,2.4),(0,0,1),2,70,'#d8efff'); area((0,4,3),(0,0,1),3,110,'#cfeaff')
cam(C[0],C[1],lens=C[2])
render(which+'.png')
