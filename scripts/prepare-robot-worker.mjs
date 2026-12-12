import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd(), out=path.join(root,'public/robot-runtime'), three=path.join(root,'node_modules/three');
const seen=new Set();
async function copy(rel){
 if(seen.has(rel))return;seen.add(rel);
 const source=await readFile(path.join(three,rel),'utf8');
 const deps=[];
 const code=source.replace(/(\bfrom\s*|\bimport\s*)(['"])(three|\.\.?\/[^'"\n]+)\2/g,(all,p,q,s)=>{
  const target=s==='three'?'build/three.module.js':path.posix.normalize(path.posix.join(path.posix.dirname(rel),s));
  deps.push(target);let dest=path.posix.relative(path.posix.dirname(rel),target);if(!dest.startsWith('.'))dest='./'+dest;return p+q+dest+q;
 });
 await mkdir(path.dirname(path.join(out,rel)),{recursive:true});await writeFile(path.join(out,rel),code);await Promise.all(deps.map(copy));
}
await mkdir(out,{recursive:true});
const worker=await readFile('src/components/home/robot-render.worker.js','utf8');
await writeFile(path.join(out,'worker.js'),worker.replace(/from 'three'/g,"from './build/three.module.js'").replace(/from 'three\/examples\//g,"from './examples/"));
await Promise.all(['build/three.module.js','examples/jsm/loaders/GLTFLoader.js','examples/jsm/libs/meshopt_decoder.module.js'].map(copy));
