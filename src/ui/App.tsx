import { Stage } from "../scene/Stage.tsx";
import { LabPanel } from "../lab/LabPanels.tsx";
import { useApp, type View } from "../store.ts";
import { Estudio } from "./Estudio.tsx";
import { PanelMapa, PanelMetodos, PanelNormas, PanelPmbok } from "./Paneles.tsx";

const VISTAS: [View, string][] = [
  ["mapa", "Mapa"], ["pmbok", "PMBOK 8"], ["metodos", "Metodologías"], ["normas", "Normas"], ["lab", "Laboratorio"], ["estudio", "Estudio"],
];

function Lateral() {
  const view = useApp((s) => s.view);
  if (view === "mapa") return <aside className="panel"><PanelMapa /></aside>;
  if (view === "pmbok") return <aside className="panel"><PanelPmbok /></aside>;
  if (view === "metodos") return <aside className="panel"><PanelMetodos /></aside>;
  if (view === "normas") return <aside className="panel"><PanelNormas /></aside>;
  return null;
}

export function App() {
  const view = useApp((s) => s.view);
  const setView = useApp((s) => s.setView);
  const goHome = useApp((s) => s.goHome);
  return (
    <div className={"app" + (view === "lab" ? " lab" : "")}>
      {view !== "estudio" && <div className="canvas"><Stage /></div>}
      <header>
        <div className="brand"><b>Admin. de Proyectos</b><span>en 3D</span></div>
        <nav className="seg">
          {VISTAS.map(([k, l]) => <button key={k} className={view === k ? "on" : ""} onClick={() => setView(k)}>{l}</button>)}
        </nav>
        {view !== "estudio" && <button className="home" onClick={goHome}>Vista general</button>}
      </header>
      {view === "estudio" ? <main className="paginado"><Estudio /></main> : view === "lab" ? <LabPanel /> : <Lateral />}
      <footer>Contenido basado en los documentos del curso (Administración de Proyectos Tecnológicos) y en las fuentes indicadas en cada ficha. Cada dato muestra qué tan verificado está.</footer>
    </div>
  );
}
