import dynamic from "next/dynamic";
import Image from "next/image";
import WorkerRobot from "./WorkerRobot";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { Code2, Cpu, Cloud, Smartphone } from "lucide-react";

const RobotScene = dynamic(() => import("./RobotScene"), { ssr: false });
class RobotBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail?.(); }
  render() { return this.state.failed ? null : this.props.children; }
}
const technologies = [
  { Icon: Code2, label: "Web Engineering", className: "tech-web" },
  { Icon: Cpu, label: "AI & Automation", className: "tech-ai" },
  { Icon: Cloud, label: "Cloud Systems", className: "tech-cloud" },
  { Icon: Smartphone, label: "Mobile Apps", className: "tech-mobile" },
];
export default function RobotHero() {
  const stageRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [run, setRun] = useState(false);
  const [useWorker, setUseWorker] = useState(false);
  const [live, setLive] = useState(false);
  
  const [visible, setVisible] = useState(true);
  const [tabActive, setTabActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const ready = useCallback(() => setLive(true), []);
  const fallback = useCallback(() => { setLive(false); setRun(false); }, []);
  const workerFallback = useCallback(() => { setLive(false); setUseWorker(false); }, []);
  useEffect(() => {
    if (window.__seniorzRobotPointer) pointer.current = window.__seniorzRobotPointer;
    setUseWorker(typeof Worker !== "undefined" && typeof HTMLCanvasElement.prototype.transferControlToOffscreen === "function" && typeof ResizeObserver !== "undefined");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 960px), (pointer: coarse)");
    const sync = () => {
      setReduced(motion.matches); setCompact(small.matches);
      if (motion.matches) { fallback(); return; }
      setRun(true);
    };
    sync();
    motion.addEventListener?.("change", sync); small.addEventListener?.("change", sync);
    return () => { motion.removeEventListener?.("change", sync); small.removeEventListener?.("change", sync); };
  }, [fallback]);
  useEffect(() => {
    const el = stageRef.current;
    const io = el && "IntersectionObserver" in window ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 }) : null;
    io?.observe(el);
    const onVis = () => setTabActive(!document.hidden);
    onVis(); document.addEventListener("visibilitychange", onVis);
    return () => { io?.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  useEffect(() => {
    if (window.__seniorzRobotPointer) pointer.current = window.__seniorzRobotPointer;
  }, []);
  const active = visible && tabActive && !reduced;
  return (
    <div className={`robot-stage robot-tech-stage${active ? " is-moving" : ""}${live ? " is-live" : ""}`} ref={stageRef}>
      <div className="robot-glow" aria-hidden="true" />
      <div className="robot-orbit" aria-hidden="true"><span/><span/><span/></div>
      <div className="robot-motion-layer">
      {(
        <div className={`robot-poster-stack${live ? " is-hidden" : ""}`} aria-hidden={live}>
          <Image className="robot-poster" src="/images/robot-poster.webp" alt="Seniorz Dev robot mascot" width={1200} height={1200} priority unoptimized />
        </div>
      )}
      {run && <RobotBoundary onFail={fallback}>{useWorker ? <WorkerRobot pointer={pointer} active={active} compact={compact} onReady={ready} onFail={workerFallback} /> : <RobotScene pointer={pointer} active={active} compact={compact} onReady={ready} />}</RobotBoundary>}
      </div>
      <div className="robot-tech-layer" aria-hidden="true">
        {technologies.map(({Icon,label,className}) => <div key={label} className={`robot-tech-chip ${className}`}><Icon size={20}/><span>{label}</span></div>)}
      </div>
    </div>
  );
}
