"""Repack the licensed CRT GLB without seven redundant baked colour textures."""
import struct,json,pathlib
source=pathlib.Path('scripts/assets/crt-original.glb').read_bytes()
size=struct.unpack_from('<I',source,12)[0];doc=json.loads(source[20:20+size]);binary=source[28+size:]
colors=[[.012,.014,.016,1],[.025,.028,.035,1],[.018,.02,.025,1],[.005,.015,.019,1],[.008,.009,.01,1],[.08,.085,.09,1],[0,.6,1,1]]
for i,m in enumerate(doc['materials']):m['pbrMetallicRoughness']={'baseColorFactor':colors[i],'metallicFactor':.18,'roughnessFactor':.12 if i==3 else .52}
needed={a['bufferView'] for a in doc['accessors'] if 'bufferView' in a};new=bytearray();views=[];mapping={}
for old in sorted(needed):
 v=doc['bufferViews'][old];mapping[old]=len(views);offset=len(new);new.extend(binary[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]);new.extend(b'\x00'*((-len(new))%4));views.append({**v,'byteOffset':offset})
for a in doc['accessors']:
 if 'bufferView' in a:a['bufferView']=mapping[a['bufferView']]
doc['bufferViews']=views;doc['buffers']=[{'byteLength':len(new)}]
for key in ['textures','images','samplers']:doc.pop(key,None)
j=json.dumps(doc,separators=(',',':')).encode();j+=b' '*((-len(j))%4);output=struct.pack('<III',0x46546c67,2,28+len(j)+len(new))+struct.pack('<II',len(j),0x4e4f534a)+j+struct.pack('<II',len(new),0x004e4942)+new
pathlib.Path('public/assets/models/crt.glb').write_bytes(output);print(f'{len(source)} -> {len(output)} bytes; 7 material batches; licensed geometry retained')
