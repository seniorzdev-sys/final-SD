import { useEffect, useRef } from 'react';
export default function WorkerRobot({ pointer, active, compact, onReady, onFail }) {
  const host=useRef(null), worker=useRef(null), latest=useRef({active,compact});
  latest.current={active,compact};
  useEffect(()=>{
    const el=host.current;if(!el)return;
    let w, observer, raf, timeout, dead=false;
    let canvas=document.createElement('canvas');canvas.style.cssText='width:100%;height:100%;display:block';el.appendChild(canvas);
    const size=()=>{const width=Math.max(1,el.clientWidth),height=Math.max(1,el.clientHeight);return {width,height,dpr:Math.max(1,Math.min(window.devicePixelRatio||1,2,Math.sqrt(1200000/(width*height))))};};
    const fail=()=>{if(!dead){dead=true;clearTimeout(timeout);w?.terminate();onFail();}};
    const start=()=>{if(dead)return;try {
      const boot=window.__seniorzRobotBoot;
      const reuse=boot&&!boot.failed&&!boot.claimed;
      if(reuse){boot.claimed=true;canvas.remove();canvas=boot.canvas;el.appendChild(canvas);w=boot.worker;}else{if(boot&&!boot.claimed)boot.worker.terminate();w=new Worker(new URL('./robot-render.worker.js',import.meta.url),{type:'module'});}
      worker.current=w;
      w.onmessage=({data})=>{if(dead)return;if(data.type==='ready'){clearTimeout(timeout);onReady();}else if(data.type==='error')fail();};w.onerror=fail;
      if(reuse){w.postMessage({type:'pointer',pointer:{...pointer.current}});w.postMessage({type:'resize',size:size()});w.postMessage({type:'active',active:latest.current.active});if(boot.ready)onReady();}else{const off=canvas.transferControlToOffscreen();w.postMessage({type:'init',canvas:off,size:size(),pointer:{...pointer.current},active:latest.current.active},[off]);}
      observer=new ResizeObserver(()=>{if(!dead)w.postMessage({type:'resize',size:size()});});observer.observe(el);
      let x,y;const sync=()=>{if(dead)return;const p=pointer.current;if(p.x!==x||p.y!==y){x=p.x;y=p.y;w.postMessage({type:'pointer',pointer:{x,y}});}raf=requestAnimationFrame(sync);};sync();
      if(!reuse||!boot.ready)timeout=setTimeout(fail,15000);
    } catch {fail();}};
    // Start immediately after effect setup; skip discarded StrictMode mounts.
    queueMicrotask(start);
    return()=>{dead=true;clearTimeout(timeout);cancelAnimationFrame(raf);observer?.disconnect();w?.terminate();worker.current=null;canvas.remove();};
  },[pointer,onReady,onFail]);
  useEffect(()=>{worker.current?.postMessage({type:'active',active});},[active]);
  return <div ref={host} className="robot-canvas" aria-hidden="true"/>;
}
