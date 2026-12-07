import bpy, sys, json, collections
src,out=sys.argv[sys.argv.index('--')+1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
o=bpy.data.objects['Aquarium static']; me=o.data; M=o.matrix_world
ca=me.color_attributes[0]; vc={}
for l in me.loops: vc[l.vertex_index]=tuple(ca.data[l.index].color[:3])
def near(c,t,e=.02): return all(abs(a-b)<e for a,b in zip(c,t))
P=[(M@v.co, vc.get(v.index,(0,0,0))) for v in me.vertices]
def sel(col,z0,z1): return [(p.x,p.y,p.z) for p,c in P if near(c,col) and z0<=p.z<=z1]
groups={
 'poolrim':sel((0.94,0.82,0.68),0.15,0.19),
 'slab':sel((0.94,0.82,0.68),0.85,1.08),
 'deck':sel((0.82,0.67,0.48),0.0,0.12),
 'deck2':sel((0.94,0.82,0.68),0.0,0.05),
 'lobbybase':sel((0.04,0.15,0.17),0.0,0.2),
 'tankframe':sel((0.19,0.57,0.47),1.0,1.1),
 'water':sel((0.11,0.57,0.58),0.1,0.2),
 'cream':sel((1.0,0.87,0.64),0.0,1.2),
}
json.dump({k:v for k,v in groups.items()},open(out,'w'))
for k,v in groups.items():
    if v: print(k,len(v),'x',round(min(p[0] for p in v),2),round(max(p[0] for p in v),2),'y',round(min(p[1] for p in v),2),round(max(p[1] for p in v),2),'z',round(min(p[2] for p in v),2),round(max(p[2] for p in v),2))
