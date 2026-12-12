import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <script dangerouslySetInnerHTML={{ __html: `(function(){
          var pos=window.__seniorzRobotPointer={x:0,y:0};
          var clamp=function(n){return Math.max(-1,Math.min(1,n));};
          var last=null, frame=0, bounds=null, stage=null;
          function invalidate(){bounds=null;if(last&&!frame)frame=requestAnimationFrame(paint);}
          window.addEventListener('resize',invalidate,{passive:true});
          window.addEventListener('scroll',invalidate,{passive:true});
          if(document.fonts)document.fonts.ready.then(invalidate);
          function paint(){
            frame=0;
            if(!last)return;
            var el=document.querySelector('.robot-tech-stage');
            if(!el)return;
            if(stage!==el){stage=el;bounds=null;}
            var r=bounds||(bounds=el.getBoundingClientRect());
            pos.x=clamp((last.x-r.left-r.width*.5)/Math.max(r.width*.5,1));
            pos.y=clamp((last.y-r.top-r.height*.18)/Math.max(r.height*.5,1));
            var boot=window.__seniorzRobotBoot;if(boot&&!boot.claimed&&!boot.failed)boot.worker.postMessage({type:"pointer",pointer:pos});

          }
          function move(e){
            if(e.pointerType==='touch')return;
            last={x:e.clientX,y:e.clientY};
            if(!frame)frame=requestAnimationFrame(paint);
          }
          function reset(){last=null;pos.x=pos.y=0;var boot=window.__seniorzRobotBoot;if(boot&&!boot.claimed&&!boot.failed)boot.worker.postMessage({type:"pointer",pointer:pos});}
          window.addEventListener('pointermove',move,{passive:true});
          document.documentElement.addEventListener('pointerleave',reset);
          window.addEventListener('blur',reset);
          // Begin real WebGL initialization before React hydration, using a detached canvas.
          var host=document.querySelector('.robot-motion-layer');
          if(host && window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen && !matchMedia('(prefers-reduced-motion: reduce)').matches){
            try {
              var c=document.createElement('canvas'), w=new Worker('/robot-runtime/worker.js',{type:'module'});
              c.style.cssText='width:100%;height:100%;display:block';
              var boot=window.__seniorzRobotBoot={canvas:c,worker:w,ready:false,failed:false,claimed:false};
              w.onmessage=function(e){if(e.data.type==='ready')boot.ready=true;if(e.data.type==='error')boot.failed=true;};
              w.onerror=function(){boot.failed=true;};
              var off=c.transferControlToOffscreen();
              w.postMessage({type:'init',canvas:off,size:{width:Math.max(1,host.clientWidth),height:Math.max(1,host.clientHeight),dpr:Math.max(1,Math.min(window.devicePixelRatio||1,2,Math.sqrt(1200000/(Math.max(1,host.clientWidth)*Math.max(1,host.clientHeight)))))},pointer:pos,active:true},[off]);
            } catch(e){if(w)w.terminate();window.__seniorzRobotBoot=null;}
          }
        })();` }} />
        <NextScript />
      </body>
    </Html>
  );
}
