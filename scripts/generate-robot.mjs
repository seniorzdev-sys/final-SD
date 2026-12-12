/**
 * Builds the Seniorz Dev mascot robot and exports it as a binary glTF (GLB).
 *
 *   npm run robot:build   ->   public/models/seniorz-robot.glb
 *
 * The model is authored in code with Three.js geometry (rounded shells, capsules,
 * lathe/torus details) and PBR materials, then exported with GLTFExporter, so the
 * result is a genuine GLB asset that is rendered by React Three Fiber at runtime.
 *
 * Named nodes the website animates: Head, EyeL, EyeR, Smile, ArmL, ArmR,
 * ForearmL, ForearmR, Chest, ChestLogo (logo texture is applied at runtime).
 */
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// --- Node shim: GLTFExporter reads Blobs through FileReader -------------------
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((ab) => {
      this.result = ab;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((ab) => {
      this.result = `data:${blob.type || "application/octet-stream"};base64,${Buffer.from(ab).toString("base64")}`;
      this.onloadend?.();
    });
  }
};

// --- Brand palette --------------------------------------------------------------
const C = { white: "#f3f6fb", silver: "#c7cfdb", navy: "#0b1736", navy2: "#14244a", glass: "#040a18", orange: "#f58220", blue: "#2f7bff" };

// --- Materials ------------------------------------------------------------------
const M = {
  shell: new THREE.MeshPhysicalMaterial({ name: "ShellWhite", color: C.white, metalness: 0.12, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.1 }),
  silver: new THREE.MeshStandardMaterial({ name: "BrushedSilver", color: C.silver, metalness: 0.95, roughness: 0.3 }),
  navy: new THREE.MeshPhysicalMaterial({ name: "NavyMetal", color: C.navy2, metalness: 0.65, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
  deep: new THREE.MeshStandardMaterial({ name: "DeepNavy", color: C.navy, metalness: 0.5, roughness: 0.5 }),
  glass: new THREE.MeshPhysicalMaterial({ name: "VisorGlass", color: C.glass, metalness: 0.2, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03 }),
  orange: new THREE.MeshStandardMaterial({ name: "OrangeGlow", color: C.orange, emissive: C.orange, emissiveIntensity: 0.85, roughness: 0.4 }),
  blue: new THREE.MeshStandardMaterial({ name: "BlueGlow", color: C.blue, emissive: C.blue, emissiveIntensity: 1.15, roughness: 0.4 }),
  eye: new THREE.MeshStandardMaterial({ name: "EyeGlow", color: "#5aa9ff", emissive: "#3b8cff", emissiveIntensity: 1.5, roughness: 0.3 }),
  logo: new THREE.MeshBasicMaterial({ name: "ChestLogoPlaceholder", color: "#ffffff", transparent: true }),
};

// --- Helpers ----------------------------------------------------------------------
const mesh = (geo, mat, name, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => {
  const m = new THREE.Mesh(geo, mat);
  m.name = name;
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.scale.set(...scale);
  return m;
};
const rbox = (w, h, d, r, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, r);
const group = (name, pos = [0, 0, 0], rot = [0, 0, 0]) => {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(...pos);
  g.rotation.set(...rot);
  return g;
};
const ring = (radius, tube, mat, name, pos, rot = [Math.PI / 2, 0, 0], arc = Math.PI * 2) =>
  mesh(new THREE.TorusGeometry(radius, tube, 16, 72, arc), mat, name, pos, rot);

const root = new THREE.Group();
root.name = "SeniorzRobot";

// ============================ BODY ============================
const body = group("Body");
root.add(body);

// Chest shell (broad shoulders, soft volume)
const chest = group("Chest", [0, 0.82, 0]);
chest.add(mesh(rbox(1.52, 1.04, 0.86, 0.4, 4), M.shell, "ChestShell"));
// lower chest plate (navy, reads as a mid-section break)
chest.add(mesh(rbox(1.12, 0.26, 0.8, 0.12, 4), M.navy, "ChestBelt", [0, -0.44, 0.02]));
chest.add(mesh(rbox(0.72, 0.035, 0.03, 0.012, 2), M.orange, "BeltAccent", [0, -0.44, 0.43]));
// logo medallion
chest.add(mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.05, 48), M.deep, "MedallionBase", [0, 0.0, 0.43], [Math.PI / 2, 0, 0]));
chest.add(ring(0.265, 0.016, M.silver, "MedallionRing", [0, 0, 0.455]));
const logo = mesh(new THREE.PlaneGeometry(0.34, 0.34), M.logo, "ChestLogo", [0, 0, 0.462]);
chest.add(logo);
// light strips either side of the medallion
for (const s of [-1, 1]) {
  chest.add(mesh(rbox(0.26, 0.03, 0.03, 0.012, 2), M.orange, s < 0 ? "ChestStripL" : "ChestStripR", [s * 0.5, 0.02, 0.43]));
  chest.add(mesh(rbox(0.03, 0.2, 0.03, 0.012, 2), M.blue, s < 0 ? "ChestCoreL" : "ChestCoreR", [s * 0.36, 0.2, 0.43]));
  // panel seams
  chest.add(mesh(rbox(0.012, 0.5, 0.02, 0.005, 1), M.deep, s < 0 ? "SeamL" : "SeamR", [s * 0.62, -0.02, 0.41], [0, 0.1 * s, 0]));
}
body.add(chest);

// Collar / neck base
body.add(mesh(rbox(0.82, 0.2, 0.56, 0.1, 4), M.silver, "Collar", [0, 1.36, 0]));
body.add(mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.2, 40), M.deep, "Neck", [0, 1.52, 0]));
for (const y of [1.47, 1.55]) body.add(ring(0.225, 0.012, M.silver, "NeckRing", [0, y, 0]));

// Waist taper (navy), floats above the base
const waist = mesh(new THREE.CylinderGeometry(0.5, 0.3, 0.56, 48, 1), M.silver, "Waist", [0, 0.06, 0], [0, 0, 0], [1, 1, 0.76]);
body.add(waist);
const waistGlow = ring(0.44, 0.014, M.orange, "WaistGlow", [0, 0.0, 0.0], [Math.PI / 2, 0, 0]);
waistGlow.scale.set(1, 0.76, 1);
body.add(waistGlow);
body.add(mesh(new THREE.CylinderGeometry(0.4, 0.2, 0.16, 40), M.deep, "WaistTip", [0, -0.32, 0], [0, 0, 0], [1, 1, 0.8]));

// ============================ ARMS ============================
function buildArm(side) {
  const s = side === "L" ? -1 : 1;
  const arm = group(`Arm${side}`, [s * 0.9, 1.1, 0], [0, 0, s * -0.1]);
  // shoulder: compact white cap on a navy socket with a silver band
  arm.add(mesh(new THREE.SphereGeometry(0.25, 40, 28), M.shell, `Shoulder${side}`, [0, 0, 0], [0, 0, 0], [1.05, 0.95, 1]));
  arm.add(ring(0.235, 0.016, M.orange, `ShoulderGlow${side}`, [0, -0.1, 0], [Math.PI / 2, 0, 0]));
  arm.add(mesh(new THREE.SphereGeometry(0.17, 28, 20), M.navy, `ShoulderJoint${side}`, [0, -0.2, 0]));
  // upper arm
  arm.add(mesh(new THREE.CapsuleGeometry(0.125, 0.3, 12, 28), M.shell, `UpperArm${side}`, [0, -0.46, 0]));
  arm.add(mesh(new THREE.CylinderGeometry(0.136, 0.136, 0.045, 28), M.silver, `ArmBand${side}`, [0, -0.4, 0]));
  // forearm pivots at the elbow and is bent forward in a friendly "presenting" pose
  const fore = group(`Forearm${side}`, [0, -0.74, 0], [-0.95, 0, s * 0.12]);
  fore.add(mesh(new THREE.SphereGeometry(0.145, 24, 18), M.navy, `Elbow${side}`));
  fore.add(mesh(new THREE.CapsuleGeometry(0.11, 0.26, 12, 24), M.shell, `Forearm${side}Shell`, [0, -0.27, 0]));
  fore.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 24), M.orange, `Wrist${side}`, [0, -0.5, 0]));
  // hand: palm + fingers + thumb (stylised, friendly)
  const hand = group(`Hand${side}`, [0, -0.64, 0.01]);
  hand.add(mesh(rbox(0.22, 0.2, 0.14, 0.07, 4), M.silver, `Palm${side}`));
  for (const fx of [-0.07, 0, 0.07]) hand.add(mesh(new THREE.CapsuleGeometry(0.032, 0.1, 6, 12), M.silver, `Finger${side}`, [fx, -0.15, 0.01]));
  hand.add(mesh(new THREE.CapsuleGeometry(0.034, 0.08, 6, 12), M.silver, `Thumb${side}`, [s * -0.12, -0.03, 0.03], [0, 0, s * 0.8]));
  fore.add(hand);
  arm.add(fore);
  return arm;
}
body.add(buildArm("L"), buildArm("R"));

// ============================ HEAD ============================
const head = group("Head", [0, 1.6, 0]);
// main shell
head.add(mesh(rbox(1.06, 0.84, 0.9, 0.32, 4), M.shell, "HeadShell", [0, 0.5, 0]));
// back cap detail (navy band)
head.add(mesh(rbox(0.9, 0.1, 0.5, 0.04, 3), M.navy, "HeadBand", [0, 0.95, -0.12]));
// visor
head.add(mesh(rbox(0.86, 0.56, 0.12, 0.22, 4), M.glass, "Visor", [0, 0.5, 0.4]));
head.add(mesh(rbox(0.9, 0.6, 0.04, 0.24, 4), M.silver, "VisorBezel", [0, 0.5, 0.375]));
// eyes
const eyeGeo = rbox(0.2, 0.12, 0.05, 0.055, 4);
const eyeL = mesh(eyeGeo, M.eye, "EyeL", [-0.2, 0.55, 0.465]);
const eyeR = mesh(eyeGeo, M.eye, "EyeR", [0.2, 0.55, 0.465]);
head.add(eyeL, eyeR);
// smile (subtle arc)
const arc = 1.25;
head.add(mesh(new THREE.TorusGeometry(0.11, 0.011, 10, 40, arc), M.blue, "Smile", [0, 0.5, 0.466], [0, 0, -Math.PI / 2 - arc / 2]));
// forehead light bar
head.add(mesh(rbox(0.26, 0.028, 0.03, 0.012, 2), M.orange, "ForeheadBar", [0, 0.86, 0.43]));
// ear pods
for (const s of [-1, 1]) {
  const n = s < 0 ? "L" : "R";
  head.add(mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 40), M.navy, `EarPod${n}`, [s * 0.565, 0.5, 0], [0, 0, Math.PI / 2]));
  head.add(ring(0.145, 0.016, M.orange, `EarRing${n}`, [s * 0.65, 0.5, 0], [0, Math.PI / 2, 0]));
  head.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 24), M.silver, `EarCap${n}`, [s * 0.655, 0.5, 0], [0, 0, Math.PI / 2]));
}
body.add(head);

// ============================ BASE ============================
const base = group("Base", [0, -0.62, 0]);
base.add(mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.09, 72), M.deep, "BaseDisc"));
base.add(mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 72), M.navy, "BaseTop", [0, 0.03, 0]));
base.add(ring(0.95, 0.018, M.orange, "BaseRingOrange", [0, 0.05, 0]));
base.add(ring(0.62, 0.012, M.blue, "BaseRingBlue", [0, 0.09, 0]));
root.add(base);

// ============================ EXPORT ============================
const scene = new THREE.Scene();
scene.add(root);
scene.updateMatrixWorld(true);

const exporter = new GLTFExporter();
const out = resolve(dirname(fileURLToPath(import.meta.url)), "../public/models/seniorz-robot.glb");
mkdirSync(dirname(out), { recursive: true });

exporter.parse(
  scene,
  (glb) => {
    writeFileSync(out, Buffer.from(glb));
    console.log(`Wrote ${out} (${(glb.byteLength / 1024).toFixed(0)} KB)`);
  },
  (err) => {
    console.error("GLB export failed", err);
    process.exit(1);
  },
  { binary: true, onlyVisible: true }
);
