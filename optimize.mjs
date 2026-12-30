import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, textureCompress } from '@gltf-transform/functions';
import fs from 'fs';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
await MeshoptDecoder.ready;await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
let before=0,after=0;
for(const f of fs.readdirSync('assets/avatars').filter(f=>f.endsWith('.glb'))){
 const path='assets/avatars/'+f;
 before+=fs.statSync(path).size;
 try{
  const doc=await io.read(path);
  await doc.transform(dedup(),prune());
  await io.write(path+'.tmp',doc);
  const tmp=fs.statSync(path+'.tmp').size;
  if(tmp<fs.statSync(path).size)fs.renameSync(path+'.tmp',path);else fs.unlinkSync(path+'.tmp');
 }catch(e){console.log(f,'skip',e.message.slice(0,80));}
 after+=fs.statSync(path).size;
}
console.log('avatars MB',(before/1048576).toFixed(2),'->',(after/1048576).toFixed(2));
