import bpy, math, os, sys
from mathutils import Vector
OUT='out/'
os.makedirs(OUT,exist_ok=True)

def srgb(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)

def reset(w,h,samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; c=s.cycles
    c.samples=samples; c.use_denoising=True; c.use_adaptive_sampling=True
    c.max_bounces=8; c.transparent_max_bounces=12; c.transmission_bounces=6; c.film_transparent_glass=True
    c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
    s.render.film_transparent=True
    s.render.resolution_x=w; s.render.resolution_y=h
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.render.use_persistent_data=True
    s.view_settings.view_transform='Khronos PBR Neutral'
    try: s.view_settings.look='None'
    except Exception as e: print(e)
    s.view_settings.exposure=-.1
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True
    bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value=srgb('#cfe6f5'); bg.inputs[1].default_value=.5
    o=wd.node_tree.nodes.get('World Output') or wd.node_tree.nodes.new('ShaderNodeOutputWorld')
    wd.node_tree.links.new(bg.outputs[0],o.inputs[0])
    return s

def link(o): bpy.context.scene.collection.objects.link(o); return o

def mat(name,hex,rough=.5,metal=0,trans=0,ior=1.45,coat=0,alpha=1,emit=None,es=0,sss=0):
    m=bpy.data.materials.new(name); m.use_nodes=True
    p=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    I=p.inputs
    I['Base Color'].default_value=srgb(hex); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['IOR'].default_value=ior; I['Transmission Weight'].default_value=trans; I['Coat Weight'].default_value=coat
    I['Alpha'].default_value=alpha
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.1,.1,.1)
    if emit: I['Emission Color'].default_value=srgb(emit); I['Emission Strength'].default_value=es
    return m

def thin_glass(name,hex='#e8f6ff',op=.10,edge=.55):
    """parede fina de acrilico: transparente de frente, reflexo na borda, sem refracao"""
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear()
    out=t.nodes.new('ShaderNodeOutputMaterial'); mix=t.nodes.new('ShaderNodeMixShader')
    tr=t.nodes.new('ShaderNodeBsdfTransparent'); gl=t.nodes.new('ShaderNodeBsdfPrincipled')
    gl.inputs['Base Color'].default_value=srgb(hex); gl.inputs['Roughness'].default_value=.06; gl.inputs['Coat Weight'].default_value=1
    lw=t.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.25
    mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=op; mr.inputs['To Max'].default_value=edge
    t.links.new(lw.outputs['Facing'],mr.inputs['Value']); t.links.new(mr.outputs[0],mix.inputs[0])
    t.links.new(tr.outputs[0],mix.inputs[1]); t.links.new(gl.outputs[0],mix.inputs[2]); t.links.new(mix.outputs[0],out.inputs[0])
    return m

def bevel(o,w=.03,seg=4):
    b=o.modifiers.new('b','BEVEL'); b.width=w; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(40)
    smooth(o); return o

def smooth(o):
    for p in o.data.polygons: p.use_smooth=True
    if o.type=='MESH':
        bpy.context.view_layer.objects.active=o; o.select_set(True)
        try: bpy.ops.object.shade_auto_smooth(angle=math.radians(35))
        except Exception:
            pass
        o.select_set(False)
    return o

def box(x,y,z,sx,sy,sz,m,bv=.03,rot=0,parent=None):
    """x,y centro; z base"""
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z+sz/2)); o=bpy.context.object
    o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler=(0,0,rot); o.data.materials.append(m)
    if bv: bevel(o,min(bv,min(sx,sy,sz)*.45))
    o.select_set(False)
    return o

def cyl(x,y,z,r,h,m,bv=.03,v=64,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=(x,y,z+h/2))
    else: bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2,depth=h,location=(x,y,z+h/2))
    o=bpy.context.object; o.data.materials.append(m)
    if bv: bevel(o,min(bv,h*.45,r*.45))
    else: smooth(o)
    o.select_set(False)
    return o

def sphere(x,y,z,r,m,scale=(1,1,1),seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=(x,y,z)); o=bpy.context.object
    o.scale=scale; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    o.select_set(False)
    return o

def lathe(profile,m,x=0,y=0,z=0,n=96):
    """profile: [(r,z)...] de baixo pra cima; revolucao em Z"""
    vs=[];fs=[];k=len(profile)
    for i in range(n):
        a=2*math.pi*i/n
        for r,h in profile: vs.append((r*math.cos(a),r*math.sin(a),h))
    for i in range(n):
        j=(i+1)%n
        for q in range(k-1): fs.append((i*k+q,j*k+q,j*k+q+1,i*k+q+1))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.update()
    o=link(bpy.data.objects.new('l',me)); o.location=(x,y,z); me.materials.append(m); smooth(o); return o

def tube(pts,r,m,closed=False):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.resolution_u=12; c.use_fill_caps=True
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,p in zip(s.bezier_points,pts): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
    s.use_cyclic_u=closed
    o=link(bpy.data.objects.new('c',c)); c.materials.append(m); return o

def area(loc,target,size,power,color='#ffffff'):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=srgb(color)[:3]
    o=link(bpy.data.objects.new('a',l)); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o

def sun(direction,strength,color='#fff1d6',angle=.06):
    l=bpy.data.lights.new('s','SUN'); l.energy=strength; l.angle=angle; l.color=srgb(color)[:3]
    o=link(bpy.data.objects.new('s',l)); o.rotation_euler=Vector(direction).to_track_quat('-Z','Y').to_euler(); return o

def cam(loc,target,ortho=None,lens=50):
    c=bpy.data.cameras.new('c'); o=link(bpy.data.objects.new('c',c)); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    else: c.lens=lens
    bpy.context.scene.camera=o; return o

def catcher(z=0,size=40):
    bpy.ops.mesh.primitive_plane_add(size=size,location=(0,0,z)); o=bpy.context.object; o.is_shadow_catcher=True; o.select_set(False); return o

def render(name):
    bpy.context.scene.render.filepath=OUT+name; bpy.ops.render.render(write_still=True); print('OK',name,flush=True)

def cr(p,k=8):
    """suaviza perfil (Catmull-Rom)"""
    q=[p[0]]+list(p)+[p[-1]]; o=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1],q[i],q[i+1],q[i+2]
        for j in range(k):
            u=j/k; o.append(tuple(max(0,.5*(2*b[n]+(c[n]-a[n])*u+(2*a[n]-5*b[n]+4*c[n]-d[n])*u*u+(3*b[n]-a[n]-3*c[n]+d[n])*u**3)) for n in (0,1)))
    return o+[p[-1]]
