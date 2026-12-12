import * as THREE from './build/three.module.js';
import { GLTFLoader } from './examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './examples/jsm/libs/meshopt_decoder.module.js';
let appliedSize, renderer, scene, camera, head, eyeL, eyeR, eyeMat, eyeY, smile, active=true, pointer={x:0,y:0}, size, frame, last=0, elapsed=0, nextBlink=2.5, disposed=false, readySent=false;
const schedule = self.requestAnimationFrame ? fn=>self.requestAnimationFrame(fn) : fn=>setTimeout(()=>fn(performance.now()),16);
function resize(){if(!renderer||!size)return;if(appliedSize&&appliedSize.width===size.width&&appliedSize.height===size.height&&appliedSize.dpr===size.dpr)return;if(!appliedSize||appliedSize.dpr!==size.dpr)renderer.setPixelRatio(size.dpr);renderer.setSize(size.width,size.height,false);appliedSize={...size};camera.aspect=size.width/size.height;camera.updateProjectionMatrix();}
function light(Type,color,intensity,pos){const l=new Type(color,intensity);l.position.set(...pos);scene.add(l);return l;}
// Small precomputed studio panorama: avoids six live scene captures at startup.
function studio(buffer){
 const pixels=new Uint16Array(buffer);
 const env=new THREE.DataTexture(pixels,128,64,THREE.RGBAFormat,THREE.HalfFloatType);
 env.mapping=THREE.EquirectangularReflectionMapping;env.colorSpace=THREE.LinearSRGBColorSpace;
 env.minFilter=env.magFilter=THREE.LinearFilter;env.needsUpdate=true;
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromEquirectangular(env).texture;pmrem.dispose();env.dispose();
}
async function init(canvas){
 const studioData=fetch('/images/robot-studio.bin').then(r=>{if(!r.ok)throw Error('studio texture');return r.arrayBuffer();});
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
 const [gltf,bitmap,buffer]=await Promise.all([loader.loadAsync(new URL('/models/seniorz-robot.glb',self.location.origin).href),fetch('/images/icon-512.png').then(r=>{if(!r.ok)throw Error('logo');return r.blob();}).then(b=>createImageBitmap(b,{imageOrientation:'flipY'})),studioData]);if(disposed)return;
 renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(30,1,.5,30);camera.position.set(0,1.15,7.4);camera.lookAt(0,.88,0);resize();
 const model=gltf.scene;scene.add(model);const find=n=>model.getObjectByName(n);head=find('Head');eyeL=find('EyeL');eyeR=find('EyeR');smile=find('Smile');const logo=find('ChestLogo');
 if(logo){const tex=new THREE.Texture(bitmap);tex.colorSpace=THREE.SRGBColorSpace;tex.flipY=false;tex.needsUpdate=true;logo.geometry=new THREE.PlaneGeometry(.36,.36);logo.position.set(0,0,.466);logo.rotation.set(0,0,0);logo.scale.set(1,1,1);logo.material=new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false});}
 if(eyeL&&eyeR){eyeMat=eyeL.material.clone();eyeL.material=eyeR.material=eyeMat;eyeY=eyeL.scale.y;}
 scene.add(new THREE.AmbientLight(0xffffff,.4));light(THREE.DirectionalLight,'#fff6ec',2.4,[-3,5,5]);light(THREE.DirectionalLight,'#4d8dff',1.4,[4,2,-3]);light(THREE.PointLight,'#f58220',14,[-3.5,.5,-2]).distance=9;
 studio(buffer);if(disposed)return;const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.45,48),new THREE.MeshBasicMaterial({color:'#000814',transparent:true,opacity:.12,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.57;scene.add(shadow);
 // Render the actual first frame directly; do not wait for a separate shader polling cycle.
 if(disposed)return;
 if(head){head.rotation.y=pointer.x*.38;head.rotation.x=pointer.y*.20;}renderer.render(scene,camera);readySent=true;self.postMessage({type:'ready'});frame=schedule(tick);
}
function tick(now){if(disposed)return;const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;if(active){elapsed+=dt;if(head){head.rotation.y=THREE.MathUtils.damp(head.rotation.y,pointer.x*.38,14,dt);head.rotation.x=THREE.MathUtils.damp(head.rotation.x,pointer.y*.20,14,dt);}if(eyeMat)eyeMat.emissiveIntensity=1.5+Math.sin(elapsed*2)*.25;if(eyeL&&eyeR){const k=(elapsed-nextBlink)/.16;const sy=k>=0&&k<1?1-Math.sin(k*Math.PI)*.9:1;eyeL.scale.y=eyeR.scale.y=eyeY*sy;if(k>=1)nextBlink=elapsed+3+Math.random()*3;}if(smile)smile.material.emissiveIntensity=1.15+Math.sin(elapsed*1.4)*.15;renderer.render(scene,camera);}frame=schedule(tick);}
self.onmessage=({data:m})=>{if(m.type==='init'){size=m.size;pointer=m.pointer;active=m.active;init(m.canvas).catch(e=>self.postMessage({type:'error',message:String(e)}));}else if(m.type==='resize'){size=m.size;resize();}else if(m.type==='pointer')pointer=m.pointer;else if(m.type==='active')active=m.active;};
