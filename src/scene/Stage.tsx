import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { CameraControls } from "@react-three/drei";
import type { CameraControls as CC } from "@react-three/drei";
import { useApp } from "../store.ts";
import { Mapa, Metodos, Normas, Pmbok } from "./Teoria.tsx";
import { CpmScene, EdtScene, EvScene, InteresadosScene, KanbanScene, RiesgosScene, ScrumScene } from "../lab/LabScenes.tsx";

type V = { pos: [number, number, number]; tgt: [number, number, number] };
const VISTAS: Record<string, V> = {
  mapa: { pos: [4, 28, 33], tgt: [4, 0, 2.5] },
  pmbok: { pos: [0, 19, 21], tgt: [0, 0, -1] },
  metodos: { pos: [12, 21, 22], tgt: [12, 0, 0] },
  normas: { pos: [-3, 19, 25], tgt: [-3, 0, 0] },
  cpm: { pos: [9, 19, 18], tgt: [9, 0, 0] },
  ev: { pos: [0, 13, 22], tgt: [0, 3.5, 0] },
  riesgos: { pos: [0, 17, 18], tgt: [0, 0, 0] },
  interesados: { pos: [0, 18, 17], tgt: [0, 0, 0] },
  edt: { pos: [0, 17, 25], tgt: [0, 0, 1] },
  scrum: { pos: [0, 13, 27], tgt: [0, 3, 0] },
  kanban: { pos: [0, 14, 22], tgt: [0, 1, 0] },
};

function Rig() {
  const ref = useRef<CC>(null);
  const view = useApp((s) => s.view);
  const lab = useApp((s) => s.lab);
  const home = useApp((s) => s.home);
  const clave = view === "lab" ? lab : view;
  useEffect(() => {
    const v = VISTAS[clave] ?? VISTAS.mapa;
    ref.current?.setLookAt(...v.pos, ...v.tgt, true);
  }, [clave, home]);
  return <CameraControls ref={ref} makeDefault minDistance={6} maxDistance={80} maxPolarAngle={1.45} smoothTime={0.35} />;
}

function Contenido() {
  const view = useApp((s) => s.view);
  const lab = useApp((s) => s.lab);
  const reco = useApp((s) => s.reco);
  if (view === "mapa") return <Mapa />;
  if (view === "pmbok") return <Pmbok />;
  if (view === "metodos") return <Metodos recomendado={reco} />;
  if (view === "normas") return <Normas />;
  return { cpm: <CpmScene />, ev: <EvScene />, riesgos: <RiesgosScene />, interesados: <InteresadosScene />, edt: <EdtScene />, scrum: <ScrumScene />, kanban: <KanbanScene /> }[lab];
}

export function Stage() {
  const select = useApp((s) => s.select);
  return (
    <Canvas shadows="percentage" dpr={[1, 2]} camera={{ position: VISTAS.mapa.pos, fov: 40, near: 0.5, far: 300 }} onPointerMissed={() => select(null)}>
      <color attach="background" args={["#0b1220"]} />
      <fog attach="fog" args={["#0b1220", 70, 140]} />
      <hemisphereLight args={["#bcd0ff", "#1a2233", 0.9]} />
      <directionalLight position={[14, 30, 18]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-34} shadow-camera-right={34} shadow-camera-top={34} shadow-camera-bottom={-34} shadow-camera-far={100} shadow-bias={-0.0004} />
      <Contenido />
      <Rig />
    </Canvas>
  );
}
