"""Caixa d'agua em corte acrilico com agua em movimento. uso: caixa.py nivel prefixo quadros [w h samples]"""
import sys; pass
from lib import *
lvl=float(sys.argv[1]); pre=sys.argv[2]; N=int(sys.argv[3]); W=int(sys.argv[4]); H=int(sys.argv[5]); S=int(sys.argv[6])
only=[int(a) for a in sys.argv[7].split(',')] if len(sys.argv)>7 else range(N)
s=reset(W,H,S)
azul=mat('azul','#1463c8',.32,coat=.5); azul2=mat('azul2','#0d4fa8',.4,coat=.3)
preto=mat('preto','#1b2430',.35,coat=.4); branco=mat('br','#f3f6f8',.4); metal=mat('me','#c9d2d9',.25,metal=1)
R0,R1,HH=1.12,1.45,1.95   # raio base, raio boca, altura util
def rad(z): return R0+(R1-R0)*z/HH
# base e anel superior
lathe([(0,-.16),(R0-.1,-.16),(R0+.03,-.12),(R0+.07,-.02),(R0+.07,.10),(R0+.03,.13),(R0-.02,.13),(R0-.02,0),(0,0)],azul)
lathe([(R1-.02,HH-.16),(R1+.05,HH-.16),(R1+.11,HH-.11),(R1+.11,HH+.02),(R1+.05,HH+.06),(R1-.03,HH+.06),(R1-.05,HH),(R1-.02,HH-.16)],azul)
# nervuras finas
g=thin_glass('acr',op=.05,edge=.42)
lathe([(rad(z)+.012,z) for z in (.12,.5,.9,1.3,HH-.15)],g)
for z in (.62,1.18):
    lathe([(rad(z)+.01,z-.03),(rad(z)+.045,z-.012),(rad(z)+.045,z+.012),(rad(z)+.01,z+.03)],thin_glass('nerv'+str(z),'#bfe0ff',op=.22,edge=.8))
# tampa
lathe([(R1+.13,HH+.05),(R1+.15,HH+.10),(R1+.10,HH+.16),(R1*.72,HH+.30),(R1*.68,HH+.35),(R1*.35,HH+.42),(0,HH+.44)],azul)
lathe([(R1+.13,HH+.05),(R1-.1,HH+.05),(0,HH+.05)],azul2)
for i in range(8):
    a=2*math.pi*i/8+.2
    tube([((R1*.66)*math.cos(a),(R1*.66)*math.sin(a),HH+.355),((R1*1.02)*math.cos(a),(R1*1.02)*math.sin(a),HH+.185)],.028,azul)
# sensor na tampa + cabo + caixinha
sx,sy=.0,-.42
cyl(sx,sy,HH+.36,.17,.16,preto,.03); cyl(sx,sy,HH+.5,.10,.07,branco,.02)
cyl(sx,sy,HH-.12,.10,.2,preto,.02)
tube([(sx+.08,sy,HH+.53),(.5,-.5,HH+.62),(1.1,-.55,HH+.36),(1.62,-.45,HH-.05),(1.68,-.42,HH-.5)],.026,preto)
# entrada de agua + boia
tube([(-1.95,.35,HH-.30),(-1.35,.3,HH-.30),(-1.0,.25,HH-.30)],.07,branco)
# agua
agua=bpy.data.materials.new('agua'); agua.use_nodes=True; t=agua.node_tree; p=next(n for n in t.nodes if n.type=='BSDF_PRINCIPLED')
tc=t.nodes.new('ShaderNodeTexCoord'); sep=t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Object'],sep.inputs[0])
mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=0; mr.inputs['From Max'].default_value=max(lvl*HH,.5); t.links.new(sep.outputs['Z'],mr.inputs['Value'])
cr=t.nodes.new('ShaderNodeValToRGB'); t.links.new(mr.outputs[0],cr.inputs[0])
e=cr.color_ramp.elements; e[0].color=srgb('#0648a8'); e[1].color=srgb('#35c3ee'); m1=e.new(.6); m1.color=srgb('#0f86dc')
t.links.new(cr.outputs[0],p.inputs['Base Color'])
p.inputs['Roughness'].default_value=.04; p.inputs['IOR'].default_value=1.33; p.inputs['Transmission Weight'].default_value=.12; p.inputs['Coat Weight'].default_value=1; p.inputs['Coat Roughness'].default_value=.02
t.links.new(cr.outputs[0],p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value=.30
NR,NA=44,128; zl=max(lvl*HH,.12)
def wave(x,y,f):
    T=2*math.pi*f
    h =.060*math.sin(1.55*(x*.9+y*.45)-T)
    h+=.034*math.sin(2.9*(-x*.4+y*.95)+2*T+.7)
    h+=.020*math.sin(5.2*(x*.8-y*.6)-2*T+1.9)
    h+=.012*math.sin(8.4*(x*.3+y*.95)+3*T+.3)
    r=math.hypot(x+.55,y+.35); h+=.022*math.sin(9*r-3*T)*math.exp(-1.5*r)
    return h
def base():
    vs=[(0,0,0)];fs=[]
    for i in range(1,NR+1):
        for a in range(NA): vs.append((0,0,0))
    top=len(vs)
    for a in range(NA):
        b=(a+1)%NA; fs.append((0,1+a,1+b))
        for i in range(1,NR): o=1+(i-1)*NA; fs.append((o+a,o+NA+a,o+NA+b,o+b))
    K=14
    for k in range(K):
        for a in range(NA): vs.append((0,0,0))
    for k in range(K):
        u=(1+(NR-1)*NA) if k==0 else top+(k-1)*NA; d=top+k*NA
        for a in range(NA): b=(a+1)%NA; fs.append((u+a,d+a,d+b,u+b))
    c=len(vs); vs.append((0,0,0)); d=top+(K-1)*NA
    for a in range(NA): fs.append((d+a,c,d+(a+1)%NA))
    return vs,fs,top,K
vs,fs,top,K=base()
me=bpy.data.meshes.new('agua'); me.from_pydata(vs,[],fs); me.materials.append(agua)
wo=link(bpy.data.objects.new('agua',me))
for q in me.polygons: q.use_smooth=True
def setw(f):
    co=[0.0]*(len(vs)*3)
    def put(i,x,y,z): co[i*3:i*3+3]=[x,y,z]
    put(0,0,0,zl+wave(0,0,f)); edge=[]
    for i in range(1,NR+1):
        for a in range(NA):
            an=2*math.pi*a/NA; rr=(rad(zl)-.022)*i/NR; x,y=rr*math.cos(an),rr*math.sin(an); z=zl+wave(x,y,f)
            if i==NR: rr=rad(z)-.022; x,y=rr*math.cos(an),rr*math.sin(an); z+=.012; edge.append(z)
            put(1+(i-1)*NA+a,x,y,z)
    for k in range(K):
        for a in range(NA):
            an=2*math.pi*a/NA; z=edge[a]*(1-(k+1)/K)+.03*((k+1)/K); rr=rad(z)-.022; put(top+k*NA+a,rr*math.cos(an),rr*math.sin(an),z)
    put(len(vs)-1,0,0,.03)
    me.vertices.foreach_set('co',co); me.update()
# bolhas discretas
bol=thin_glass('bolha','#ffffff',op=.35,edge=.9)
# luz
catcher(-.16)
sun((-.55,.75,-1.05),2.4,'#fff0d2',.12)
area((-3.6,-3.2,4.2),(0,0,1),2.6,150,'#ffffff'); area((3.8,-1.6,2.2),(0,0,1),1.6,60,'#d8efff'); area((0,3.5,2.6),(0,0,1),3,110,'#bfe6ff')
cam((1.1,-7.6,3.35),(0.0,0,.98),lens=62)
for f in only:
    setw(f/N); render(f'{pre}_{f:03d}.png')
