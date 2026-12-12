import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF, useTexture } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const MODEL = "/models/seniorz-robot.glb";
const LOGO = "/images/icon-512.png";
useGLTF.preload(MODEL);
useTexture.preload(LOGO);

const damp = THREE.MathUtils.damp;


function Robot({ pointer, onReady, onSlow }) {
  const gltf = useGLTF(MODEL);
  const logo = useTexture(LOGO);
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const parts = useRef({});
  const blink = useRef({ next: 2.5, t: -1 });
  const start = useRef(0);
  const readyFrame = useRef(0);
  const compile = useRef({ started: false, done: false });
  const readySent = useRef(false);
  const perf = useRef({ warm: 0, time: 0, frames: 0, poor: 0, failed: false });

  // Resolve named nodes once, apply the logo texture and give the eyes their own material.
  useLayoutEffect(() => {
    const find = (n) => scene.getObjectByName(n);
    const p = parts.current;
    ["Body", "Head", "Chest", "ArmL", "ArmR", "ForearmL", "ForearmR", "EyeL", "EyeR", "Smile", "ChestLogo"].forEach((n) => (p[n] = find(n)));

    logo.colorSpace = THREE.SRGBColorSpace;
    logo.anisotropy = 2;
    if (p.ChestLogo) {
      // The exporter prunes UVs on texture-less meshes, so rebuild the plane with fresh UVs.
      // Meshopt quantization also bakes a scale/offset into the node, so reset its transform.
      p.ChestLogo.geometry = new THREE.PlaneGeometry(0.36, 0.36);
      p.ChestLogo.position.set(0, 0, 0.466);
      p.ChestLogo.rotation.set(0, 0, 0);
      p.ChestLogo.scale.set(1, 1, 1);
      p.ChestLogo.material = new THREE.MeshBasicMaterial({ map: logo, transparent: true, toneMapped: false });
      logo.needsUpdate = true;
    }
    if (p.EyeL && p.EyeR) {
      const m = p.EyeL.material.clone();
      p.EyeL.material = m;
      p.EyeR.material = m;
      p.eyeMat = m;
      p.eyeBaseY = p.EyeL.scale.y;
    }
    scene.traverse((o) => {
      if (o.isMesh) o.frustumCulled = true;
    });
    p.bodyBaseY = p.Body?.position.y ?? 0;
    p.chestBaseScale = p.Chest?.scale.clone();
    compile.current = { started: false, done: false };
    readyFrame.current = 0;
    readySent.current = false;
  }, [scene, logo, onReady]);

  useFrame((state, dt) => {
    const monitor = perf.current;
    if (dt >= 0.5) { monitor.time = 0; monitor.frames = 0; monitor.poor = 0; }
    if (dt > 0 && dt < 1 && !monitor.failed) {
      monitor.warm += dt;
      if (monitor.warm > 2) {
        monitor.time += dt; monitor.frames++;
        if (monitor.time >= 1.5) {
          monitor.poor = monitor.frames / monitor.time < 12 ? monitor.poor + 1 : 0;
          monitor.time = 0; monitor.frames = 0;
          if (monitor.poor >= 4) { monitor.failed = true; onSlow?.(); }
        }
      }
    }
    const p = parts.current;
    if (!p.Body) return;
    const step = Math.min(Math.max(dt, 0), 0.05);
    const t = start.current + 0.35;
    start.current += step;
    // Warm shaders while the responsive poster is visible. Never reveal an unrendered canvas.
    if (!compile.current.started) {
      const job = compile.current;
      job.started = true;
      if (typeof state.gl.compileAsync === "function") {
        state.gl.compileAsync(state.scene, state.camera).then(() => { job.done = true; }, () => { job.done = true; });
      } else { job.done = true; }
    }
    const first = readyFrame.current === 0;
    if (!readySent.current) {
      readyFrame.current++;
      if (compile.current.done && readyFrame.current >= 3) {
        readySent.current = true;
        onReady?.();
      }
    }

    // Vertical movement is handled by the shared compositor layer only.
    // Rotate the head only, with no autonomous yaw, roll or body sway.
    const px = pointer.current.x;
    const py = pointer.current.y;
    if (p.Head) {
      p.Head.rotation.y = first ? px * 0.38 : damp(p.Head.rotation.y, px * 0.38, 14, step);
      p.Head.rotation.x = first ? py * 0.20 : damp(p.Head.rotation.x, py * 0.20, 14, step);
    }

    // Eyes: soft pulse plus an occasional blink.
    if (p.eyeMat) p.eyeMat.emissiveIntensity = 1.5 + Math.sin(t * 2.0) * 0.25;
    const b = blink.current;
    // On slow frames (low-end devices) skip blinking entirely rather than show a one-frame glitch.
    if (dt > 0.1) b.t = -1;
    else if (t > b.next && b.t < 0) b.t = t;
    let sy = 1;
    if (b.t >= 0) {
      const k = (t - b.t) / 0.16;
      sy = k < 1 ? 1 - Math.sin(k * Math.PI) * 0.9 : 1;
      if (k >= 1) {
        b.t = -1;
        b.next = t + 3 + Math.random() * 3;
      }
    }
    // Blink relative to the node's own (quantization-baked) scale, never an absolute value.
    if (p.EyeL) p.EyeL.scale.y = p.eyeBaseY * sy;
    if (p.EyeR) p.EyeR.scale.y = p.eyeBaseY * sy;
    if (p.Smile) p.Smile.material.emissiveIntensity = 1.15 + Math.sin(t * 1.4) * 0.15;
  });

  return <primitive object={scene} />;
}

function Studio() {
  // Procedural studio lighting for the reflections: no HDR download needed.
  return (
    <Environment resolution={16} frames={1}>
      <color attach="background" args={["#0a1226"]} />
      <Lightformer form="rect" intensity={3.2} position={[0, 5, 3]} scale={[9, 3, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={2.2} position={[-5, 1.5, 3]} scale={[3, 5, 1]} color="#dfe9ff" />
      <Lightformer form="rect" intensity={3.2} position={[5, 1, -2]} rotation-y={-Math.PI / 2.4} scale={[2, 6, 1]} color="#2f7bff" />
      <Lightformer form="rect" intensity={3.4} position={[-5, 0.5, -3]} rotation-y={Math.PI / 2.4} scale={[2, 6, 1]} color="#f58220" />
      <Lightformer form="ring" intensity={1.2} position={[0, -3, 2]} scale={4} color="#4a6fb5" />
    </Environment>
  );
}

const VIEWS = {
  hero: { position: [0, 1.15, 7.4], target: [0, 0.88, 0] },
  close: { position: [0.3, 1.78, 4.3], target: [0, 1.5, 0] },
};

export default function RobotScene({ pointer, active, onReady, onSlow, compact = false, view = "hero" }) {
  const v = VIEWS[view] || VIEWS.hero;
  return (
    <Canvas
      className="robot-canvas"
      aria-hidden="true"
      frameloop={active ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{ fov: 30, position: v.position, near: 0.5, far: 30 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(...v.target)}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[-3, 5, 5]} intensity={2.4} color="#fff6ec" />
      <directionalLight position={[4, 2, -3]} intensity={1.4} color="#4d8dff" />
      <pointLight position={[-3.5, 0.5, -2]} intensity={14} distance={9} color="#f58220" />
      <Studio />
      <Robot pointer={pointer} onReady={onReady} onSlow={onSlow} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.57, 0]}><circleGeometry args={[1.45, 48]} /><meshBasicMaterial color="#000814" transparent opacity={0.12} depthWrite={false} /></mesh>
    </Canvas>
  );
}


