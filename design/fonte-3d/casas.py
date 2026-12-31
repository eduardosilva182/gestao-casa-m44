import sys; pass
from lib import *
import random
which=sys.argv[1]; W=int(sys.argv[2]); H=int(sys.argv[3]); S=int(sys.argv[4])
s=reset(W,H,S)
branco=mat('br','#f4f3ef',.6); branco2=mat('br2','#dfe4e6',.6); concreto=mat('con','#b9c0c4',.75)
mad=mat('mad','#b4713a',.5,coat=.15); mad2=mat('mad2','#8f5528',.55); preto=mat('pr','#20272e',.4,coat=.3)
grama=mat('gr','#6fbf4b',.9); grama2=mat('gr2','#4f9f3c',.9); folha=mat('fo','#3f9447',.8,sss=.1); folha2=mat('fo2','#66b34c',.8,sss=.1); tronco=mat('tr','#8a6242',.8)
vid=mat('vid','#2b4f66',.05,coat=1); vidq=mat('vidq','#ffd890',.15,emit='#ffc566',es=1.1,coat=1)
azul=mat('azul','#1463c8',.32,coat=.5); aco=mat('aco','#d5dbe0',.25,metal=1)
cel=mat('cel','#0f2f66',.12,coat=1); linha=mat('li','#9db4d3',.3,metal=.6)
agua=mat('ag','#26b7e6',.04,coat=1,emit='#26b7e6',es=.18); areia=mat('ar','#eed39a',.95); telha=mat('te','#c8553a',.7)
def painel(x,y,z,w,d,tilt=18,nx=4,ny=3,rot=0):
    e=bpy.data.objects.new('e',None); link(e); e.location=(x,y,z); e.rotation_euler=(math.radians(tilt),0,rot)
    def P(o,l): o.parent=e; o.location=l
    a=box(0,0,0,w,d,.05,aco,.015); P(a,(0,0,0))
    cw,cd=(w-.08)/nx,(d-.08)/ny
    for i in range(nx):
        for j in range(ny):
            c=box(0,0,0,cw-.025,cd-.025,.02,cel,.008); P(c,(-w/2+.04+cw*(i+.5),-d/2+.04+cd*(j+.5),.035))
    return e
def arvore(x,y,z,h=.9,r=.38,seed=1):
    random.seed(seed); cyl(x,y,z,.05,h,tronco,.01,24)
    for i in range(6):
        a=random.random()*6.28; q=random.random()*r*.6
        sphere(x+q*math.cos(a),y+q*math.sin(a),z+h+random.uniform(-.1,.35)*r*1.6,r*random.uniform(.62,1),folha if i%2 else folha2)
def arbusto(x,y,z,r=.2):
    sphere(x,y,z+r*.6,r,folha2,(1,1,.8)); sphere(x+r*.8,y+.03,z+r*.45,r*.75,folha,(1,1,.8))
def palmeira(x,y,z,h=1.9,lean=.25,seed=0):
    pts=[(x,y,z),(x+lean*.3,y,z+h*.4),(x+lean,y,z+h)]; tube(pts,.06,tronco); top=Vector((x+lean,y,z+h))
    random.seed(seed)
    for i in range(9):
        a=6.28*i/9+random.random()*.3; L=random.uniform(.75,.95); vs=[];fs=[];n=9
        for k in range(n):
            t=k/(n-1); r=L*t; zz=.28*math.sin(t*2.2)-.55*t*t; w=.15*math.sin(math.pi*min(1,t*.92+.08))+.004
            c=Vector((r*math.cos(a),r*math.sin(a),zz)); side=Vector((-math.sin(a),math.cos(a),0))*w
            vs+= [tuple(c+side+Vector((0,0,-.06*w/.15))),tuple(c),tuple(c-side+Vector((0,0,-.06*w/.15)))]
        for k in range(n-1): b=k*3; fs+=[(b,b+3,b+4,b+1),(b+1,b+4,b+5,b+2)]
        me=bpy.data.meshes.new('f'); me.from_pydata(vs,[],fs); o=link(bpy.data.objects.new('f',me)); o.location=top; me.materials.append(folha if i%2 else folha2)
        for p in me.polygons: p.use_smooth=True
        m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.015
    for i in range(3): sphere(top.x+.08*math.cos(i*2.1),top.y+.08*math.sin(i*2.1),top.z-.06,.055,mad2)
def base(m,m2):
    o=box(0,0,-.34,5.6,4.6,.30,branco2,.12); 
    return box(0,0,-.08,5.36,4.36,.10,m,.05)

if which=='cidade':
    base(grama,grama2)
    # caminho e garagem
    box(1.62,-1.35,.0,1.35,1.72,.035,concreto,.015)
    for i in range(5): box(-.15,-.98-.26*i,.0,.62,.18,.035,concreto,.015)
    # terreo
    box(-.35,.62,0,3.5,1.9,1.12,branco,.03)
    box(1.62,.35,0,1.35,1.75,1.12,branco2,.03)
    for i in range(9): box(1.62,-.535,.06+i*.105,1.12,.03,.09,mad,.012)     # portao ripado
    box(-1.28,-.335,.08,1.35,.05,.92,vidq,.01); box(-1.28,-.35,.05,1.45,.05,.05,preto,.01); box(-1.28,-.35,.98,1.45,.05,.05,preto,.01)
    for i in range(4): box(-1.98+i*.467,-.35,.05,.04,.05,.95,preto,.01)
    box(.05,-.345,.03,.44,.05,.98,mad2,.015); sphere(.2,-.39,.5,.028,aco)       # porta
    # laje em balanco
    box(-.2,.42,1.12,4.35,2.45,.11,branco,.03)
    # superior
    box(-.62,.55,1.23,2.75,1.95,1.02,branco,.03)
    for i in range(15): box(-1.88+i*.085,-.46,1.27,.05,.05,.94,mad,.012)         # brise
    box(.12,-.44,1.36,.95,.05,.72,vidq,.01); box(.12,-.455,1.33,1.03,.05,.045,preto,.01); box(.12,-.455,2.06,1.03,.05,.045,preto,.01); box(.12,-.455,1.33,.035,.05,.75,preto,.01)
    box(.765,.35,1.40,.05,.95,.66,vid,.01)
    # guarda-corpo do terraco
    tube([(.85,-.72,1.52),(1.4,-.72,1.52),(1.9,-.72,1.52)],.018,preto); tube([(1.9,-.72,1.52),(1.9,.4,1.52),(1.9,1.5,1.52)],.018,preto)
    for x in (.85,1.37,1.9): box(x,-.72,1.23,.025,.025,.3,preto,.005)
    for y in (0,.75,1.5): box(1.9,y,1.23,.025,.025,.3,preto,.005)
    arbusto(1.55,-.42,1.24,.13)
    box(-.62,.55,2.25,2.95,2.15,.10,branco,.03)
    # telhado
    painel(-1.32,.45,2.55,1.15,1.35,16); painel(-.08,.45,2.55,1.15,1.35,16)
    # caixa d'agua no terraco
    cyl(1.35,.95,1.23,.27,.42,azul,.02,48,.34); cyl(1.35,.95,1.65,.37,.06,azul,.02,48); cyl(1.35,.95,1.71,.26,.05,azul,.02,48,.12)
    # piscina
    box(-1.55,-1.42,.0,1.75,.98,.05,branco,.03); box(-1.55,-1.42,.03,1.5,.74,.035,agua,.02)
    box(-2.45,-1.42,.0,.05,.05,.02,branco,.01)
    arvore(2.42,1.55,0,.95,.44,3); arvore(-2.3,1.55,0,1.15,.42,8); arbusto(.62,-1.9,0,.17); arbusto(.62,-1.5,0,.14); arbusto(-2.4,-.55,0,.2); arbusto(2.5,-.2,0,.16)
    palmeira(-2.35,-.35,0,1.75,-.12,2)
else:
    base(areia,areia)
    box(-1.0,-1.72,.0,3.2,.72,.03,agua,.015); 
    # deck
    for x in (-1.55,-.3,.95,1.75):
        for y in (-.62,.95): cyl(x,y,0,.06,.36,mad2,.01,24)
    for i in range(13): box(.1,-.85+i*.165,.34,3.9,.145,.07,mad,.015)
    # casa
    box(.25,.42,.41,2.75,1.35,1.02,branco,.03)
    box(-.35,-.27,.52,1.15,.05,.80,vidq,.01)
    for x in (-.93,-.35,.23): box(x,-.285,.48,.045,.05,.88,mad2,.01)
    box(-.35,-.285,1.32,1.2,.05,.045,mad2,.01)
    box(.95,-.27,.43,.46,.05,.86,azul,.015); sphere(1.1,-.31,.85,.028,aco)
    # telhado duas aguas
    for sgn in (-1,1):
        o=box(0,0,0,3.35,1.32,.10,telha,.03); o.location=(.25,.42+sgn*.50,1.70); o.rotation_euler=(sgn*math.radians(-31),0,0)
        for i in range(12):
            q=box(0,0,0,.05,1.30,.05,telha,.02); q.parent=o; q.location=(-1.54+i*.28,0,.06)
    # oitoes
    for x in (-1.10,1.60):
        me=bpy.data.meshes.new('t'); me.from_pydata([(x,-.255,1.42),(x,1.095,1.42),(x,.42,1.86)],[],[(0,1,2)]); o=link(bpy.data.objects.new('t',me)); me.materials.append(branco); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.06
    painel(.55,-.10,1.80,1.5,.85,31,4,2)
    # varanda, rede e prancha
    b=sphere(2.02,.05,1.0,.5,azul,(.18,.035,1.25)); b.rotation_euler=(math.radians(-8),0,math.radians(20))
    for i in range(3): box(.1,-1.02-.17*i,.24-.1*i,.8,.18,.05,mad,.015)
    cyl(-1.45,.95,0,.27,.5,azul,.02,48,.33); cyl(-1.45,.95,.5,.36,.06,azul,.02,48); 
    palmeira(-2.05,.55,0,2.35,.28,5); palmeira(2.25,1.45,0,2.0,-.25,9); palmeira(-2.35,1.55,0,1.6,.1,4)
    arbusto(2.35,-.6,0,.17); arbusto(-2.45,-.5,0,.15)
    cyl(1.75,-1.45,.0,.03,1.15,branco,.005,24)
    for i in range(10):
        a0=6.283*i/10; a1=6.283*(i+1)/10; me=bpy.data.meshes.new('g'); me.from_pydata([(0,0,.30)]+[(.72*math.cos(a0+(a1-a0)*k/4),.72*math.sin(a0+(a1-a0)*k/4),0) for k in range(5)],[],[(0,k,k+1) for k in range(1,5)]); o=link(bpy.data.objects.new('g',me)); o.location=(1.75,-1.45,.98); me.materials.append(telha if i%2 else branco); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.03
    q=box(1.15,-1.45,.05,.72,.36,.06,azul,.02); q2=box(.86,-1.45,.1,.4,.36,.05,azul,.02); q2.rotation_euler=(0,math.radians(48),0)
catcher(-.36,60)
sun((-.62,.62,-.95),2.7,'#ffedc9',.07)
area((-5,-5,6),(0,0,.6),4,420); area((5,-4,3),(0,0,.6),3,120,'#d5ecff')
cam((7.2,-9.6,6.4),(0.0,-.1,.72),lens=61)
render(which+'.png')
