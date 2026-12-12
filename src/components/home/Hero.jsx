import Head from "next/head";
import Button from "@/src/components/common/Button";
import RobotHero from "./RobotHero";

export default function Hero() {
  return (
    <section className="hero">
      <Head><link rel="modulepreload" href="/robot-runtime/worker.js" /><link rel="modulepreload" href="/robot-runtime/build/three.module.js" /><link rel="preload" href="/images/robot-poster.webp" as="image" /><link rel="preload" href="/models/seniorz-robot.glb" as="fetch" crossOrigin="anonymous" /><link rel="preload" href="/images/robot-studio.bin" as="fetch" crossOrigin="anonymous" /><link rel="preload" href="/images/icon-512.png" as="fetch" crossOrigin="anonymous" /></Head>
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="studio-kicker" data-reveal><span /> INDEPENDENT SOFTWARE & PRODUCT STUDIO</div>

          <h1 className="hero-title">
            <span className="hero-title-line" data-reveal>Build what matters.</span>{" "}
            <span className="hero-title-line hero-title-accent" data-reveal>Engineer what’s next.</span>
          </h1>
          <p className="lead" data-reveal>
            From ambitious ideas to dependable digital products. We bring design, software engineering and intelligent automation together to help your business move forward.
          </p>
          <div className="hero-actions" data-reveal>
            <Button href="/contact">Start Your Project</Button>
            <Button href="/services" variant="ghost">
              Explore Our Services
            </Button>
          </div>
          <div className="hero-proof" data-reveal><span>Strategy & design</span><span>Engineering & AI</span><span>Launch & support</span></div>
        </div>
        <div className="hero-visual">
          <RobotHero />
        </div>
      </div>
    </section>
  );
}
