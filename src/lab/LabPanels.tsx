import { useEffect, useMemo, useState } from "react";
import { cpm, cuadrante, normalCdf, pert, valorGanado, type Pred, type Tarea } from "./calc.ts";
import { CURSO_CADENA, CURSO_PLAZO, CURSO_TAREAS, EDT_EJEMPLO, SIMPLE_TAREAS } from "./ejemplos.ts";
import { useLab, type EdtFila } from "./labStore.ts";
import { COLOR_NIVEL, COLS, NIVEL_LAB } from "./LabScenes.tsx";
import { useApp, type LabId } from "../store.ts";

export const LABS: [LabId, string][] = [
  ["cpm", "Ruta crítica y PERT"], ["ev", "Valor ganado"], ["riesgos", "Matriz de riesgos"], ["interesados", "Interesados"],
  ["edt", "Constructor de EDT"], ["scrum", "Scrum: burn-down"], ["kanban", "Kanban"],
];

const num = (v: string, min = -Infinity, max = Infinity) => Math.min(max, Math.max(min, Number(v) || 0));
const f1 = (n: number) => (isFinite(n) ? n.toFixed(2) : "—");

const fmtPreds = (p: Pred[]) => p.map((x) => x.id + (x.lag ? `(${x.lag})` : "")).join(", ");
const parsePreds = (s: string): Pred[] =>
  s.split(",").map((x) => x.trim()).filter(Boolean).map((x) => {
    const m = x.match(/^([^()\s]+)\s*(?:\(\s*(-?\d+(?:\.\d+)?)\s*\))?$/);
    return m ? { id: m[1], lag: m[2] ? Number(m[2]) : undefined } : { id: x };
  });

function PredInput({ value, onCommit }: { value: Pred[]; onCommit: (p: Pred[]) => void }) {
  const [txt, setTxt] = useState(fmtPreds(value));
  useEffect(() => setTxt(fmtPreds(value)), [value]);
  return <input className="w60" value={txt} placeholder="B, C(-2)" onChange={(e) => setTxt(e.target.value)} onBlur={() => onCommit(parsePreds(txt))} />;
}

// ───────── CPM + PERT ─────────
function CpmPanel() {
  const { tareas, plazo, cadena, set } = useLab();
  const r = useMemo(() => cpm(tareas, plazo), [tareas, plazo]);
  const filas = new Map(r.filas.map((f) => [f.id, f]));
  const upd = (id: string, patch: Partial<Tarea>) => set("tareas", tareas.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const enCadena = tareas.filter((t) => cadena.includes(t.id));
  const solape = enCadena.reduce((a, t) => a + t.preds.filter((p) => cadena.includes(p.id)).reduce((b, p) => b + Math.min(p.lag ?? 0, 0), 0), 0);
  const pr = enCadena.length ? pert(enCadena, plazo, solape) : null;
  const nuevoId = () => {
    for (let i = 0; i < 26; i++) { const c = String.fromCharCode(65 + i); if (!tareas.some((t) => t.id === c)) return c; }
    return "T" + (tareas.length + 1);
  };
  return (
    <>
      <p className="como">
        Cada barra es una actividad: su largo es la duración y se coloca según sus predecesoras. <b>Rojo</b> = ruta crítica (menor holgura); la franja gris detrás de la barra es la <b>holgura</b>;
        la línea amarilla es el plazo. En la columna <i>Predecesoras</i> escribe ids separados por coma; un número entre paréntesis es un desfase, por ejemplo <code>E(-2)</code> = solapar 2 días.
      </p>
      <div className="row">
        <button onClick={() => { set("tareas", CURSO_TAREAS); set("plazo", CURSO_PLAZO); set("cadena", CURSO_CADENA); }}>Cargar el cronograma del curso (A–L)</button>
        <button onClick={() => { set("tareas", SIMPLE_TAREAS); set("plazo", 11); set("cadena", ["A", "B", "D"]); }}>Ejemplo simple</button>
        <label>Plazo (día) <input className="w50" type="number" value={plazo} onChange={(e) => set("plazo", num(e.target.value, 1))} /></label>
      </div>
      {r.error && <p className="err">{r.error}</p>}
      <div className="scroll">
        <table className="t">
          <thead><tr><th title="Incluir en la cadena PERT">PERT</th><th>ID</th><th>Actividad</th><th>M</th><th>O</th><th>P</th><th>Predecesoras</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Holg.</th><th /></tr></thead>
          <tbody>
            {tareas.map((t) => {
              const f = filas.get(t.id);
              return (
                <tr key={t.id} className={f?.critica ? "crit" : ""}>
                  <td><input type="checkbox" checked={cadena.includes(t.id)} onChange={(e) => set("cadena", e.target.checked ? [...cadena, t.id] : cadena.filter((x) => x !== t.id))} /></td>
                  <td><b>{t.id}</b></td>
                  <td><input className="w120" value={t.nombre} onChange={(e) => upd(t.id, { nombre: e.target.value })} /></td>
                  <td><input className="w40" type="number" value={t.dur} onChange={(e) => upd(t.id, { dur: num(e.target.value, 0) })} /></td>
                  <td><input className="w40" type="number" value={t.o ?? ""} placeholder="—" onChange={(e) => upd(t.id, { o: e.target.value === "" ? undefined : num(e.target.value, 0) })} /></td>
                  <td><input className="w40" type="number" value={t.p ?? ""} placeholder="—" onChange={(e) => upd(t.id, { p: e.target.value === "" ? undefined : num(e.target.value, 0) })} /></td>
                  <td><PredInput value={t.preds} onCommit={(p) => upd(t.id, { preds: p })} /></td>
                  <td>{f?.es ?? ""}</td><td>{f?.ef ?? ""}</td><td>{f?.ls ?? ""}</td><td>{f?.lf ?? ""}</td><td><b>{f?.holgura ?? ""}</b></td>
                  <td><button className="mini" onClick={() => set("tareas", tareas.filter((x) => x.id !== t.id).map((x) => ({ ...x, preds: x.preds.filter((p) => p.id !== t.id) })))} aria-label="Quitar">×</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button onClick={() => set("tareas", [...tareas, { id: nuevoId(), nombre: "Nueva actividad", dur: 1, preds: [] }])}>+ Agregar actividad</button>
      {!r.error && <p className="muted">Fin más temprano del proyecto: día <b>{r.fin}</b>. Holgura del proyecto frente al plazo: <b>{r.plazo - r.fin}</b> días. Las actividades marcadas con «PERT» forman la cadena evaluada abajo.</p>}
      <h3>PERT de la cadena seleccionada</h3>
      {pr ? (
        <>
          <dl className="kv">
            <dt>Duración esperada (μ)</dt><dd>{f1(pr.mu)} días{solape ? ` (incluye ${solape} de solape)` : ""}</dd>
            <dt>Desviación (σ)</dt><dd>{f1(pr.sigma)}</dd>
            <dt>z = (plazo − μ) / σ</dt><dd>{isFinite(pr.z) ? f1(pr.z) : pr.z > 0 ? "+∞" : "−∞"}</dd>
            <dt>Probabilidad de cumplir el plazo</dt><dd><b>{(pr.prob * 100).toFixed(1)} %</b></dd>
          </dl>
          {tareas.some((t) => cadena.includes(t.id) && (t.o === undefined || t.p === undefined)) && <p className="muted">Las actividades sin O y P se tratan como si no tuvieran incertidumbre.</p>}
          {plazo === CURSO_PLAZO && cadena.join() === CURSO_CADENA.join() && (
            <p className="note">El documento del curso informa ≈ 74 %. Aquí sale {(pr.prob * 100).toFixed(1)} %: el documento redondea μ = 31.8 y σ = 1.91 antes de calcular z, y con esos redondeos {(normalCdf((CURSO_PLAZO - 31.8) / 1.91) * 100).toFixed(1)} %. Es una diferencia de redondeo, no de método.</p>
          )}
        </>
      ) : <p className="muted">Marca actividades en la columna PERT.</p>}
    </>
  );
}

// ───────── Valor ganado ─────────
function EvPanel() {
  const { ev, set } = useLab();
  const r = valorGanado(ev.bac, ev.plan, ev.real, ev.ac);
  const sp = r.spi, cp = r.cpi;
  const lect = (v: number, bueno: string, malo: string) => (!isFinite(v) ? "—" : v > 1.0001 ? bueno : v < 0.9999 ? malo : "Exactamente según lo planificado");
  const up = (p: Partial<typeof ev>) => set("ev", { ...ev, ...p });
  return (
    <>
      <p className="como">Cada barra compara lo planificado (PV), lo realmente hecho (EV) y lo gastado (AC), todo en la misma unidad. La caja amarilla es el presupuesto total (BAC). Mueve los controles y mira cómo cambian los índices.</p>
      <div className="grid2">
        <label>BAC (presupuesto total)<input type="number" value={ev.bac} onChange={(e) => up({ bac: num(e.target.value, 1) })} /></label>
        <label>AC (costo real a la fecha)<input type="number" value={ev.ac} onChange={(e) => up({ ac: num(e.target.value, 0) })} /></label>
        <label>% planificado a la fecha: <b>{(ev.plan * 100).toFixed(0)} %</b><input type="range" min={0} max={100} value={ev.plan * 100} onChange={(e) => up({ plan: Number(e.target.value) / 100 })} /></label>
        <label>% realmente terminado: <b>{(ev.real * 100).toFixed(0)} %</b><input type="range" min={0} max={100} value={ev.real * 100} onChange={(e) => up({ real: Number(e.target.value) / 100 })} /></label>
      </div>
      <div className="row"><button onClick={() => set("ev", { bac: 168, plan: 86.6 / 168, real: 110.1 / 168, ac: 110.1 })}>Cargar el ejemplo del curso (SISG)</button></div>
      <table className="t">
        <tbody>
          <tr><td>PV = BAC × % planificado</td><td>{f1(r.pv)}</td><td /></tr>
          <tr><td>EV = BAC × % terminado</td><td>{f1(r.ev)}</td><td /></tr>
          <tr><td>SV = EV − PV</td><td>{f1(r.sv)}</td><td>{r.sv >= 0 ? "Adelantado" : "Atrasado"}</td></tr>
          <tr><td>CV = EV − AC</td><td>{f1(r.cv)}</td><td>{r.cv >= 0 ? "Bajo el presupuesto" : "Sobre el presupuesto"}</td></tr>
          <tr className="crit0"><td>SPI = EV / PV</td><td><b>{f1(sp)}</b></td><td>{lect(sp, "Adelantado", "Atrasado")}</td></tr>
          <tr className="crit0"><td>CPI = EV / AC</td><td><b>{f1(cp)}</b></td><td>{lect(cp, "Gastando menos de lo previsto", "Gastando más de lo previsto")}</td></tr>
          <tr><td>EAC = BAC / CPI</td><td>{f1(r.eac)}</td><td>Costo estimado al terminar</td></tr>
          <tr><td>ETC = EAC − AC</td><td>{f1(r.etc)}</td><td>Falta gastar</td></tr>
          <tr><td>VAC = BAC − EAC</td><td>{f1(r.vac)}</td><td>{r.vac >= 0 ? "Se espera ahorro" : "Se espera sobrecosto"}</td></tr>
          <tr><td>TCPI = (BAC − EV) / (BAC − AC)</td><td>{f1(r.tcpi)}</td><td>Rendimiento necesario para cerrar en BAC</td></tr>
        </tbody>
      </table>
      <p className="muted">En SISG el costo real no se registró, así que se supuso AC = EV (CPI = 1.00). Es un supuesto, no una medición.</p>
    </>
  );
}

// ───────── Riesgos ─────────
const NP = ["", "Baja", "Media", "Alta"], NI = ["", "Bajo", "Medio", "Alto"];
function RiesgosPanel() {
  const { riesgos, set } = useLab();
  const upd = (id: string, patch: Partial<(typeof riesgos)[number]>) => set("riesgos", riesgos.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  return (
    <>
      <p className="como">Cada esfera es un riesgo. Se coloca según qué tan <b>probable</b> es y cuánto <b>impacto</b> tendría; el color del bloque es el nivel (matriz 3×3 del curso). Cambia la probabilidad o el impacto y mira cómo se mueve.</p>
      <table className="t">
        <thead><tr><th>ID</th><th>Riesgo</th><th>Prob.</th><th>Impacto</th><th>Nivel</th><th /></tr></thead>
        <tbody>
          {riesgos.map((r) => {
            const n = NIVEL_LAB[r.imp][r.prob];
            return (
              <tr key={r.id}>
                <td><b>{r.id}</b></td>
                <td><input className="w160" value={r.nombre} onChange={(e) => upd(r.id, { nombre: e.target.value })} /></td>
                <td><select value={r.prob} onChange={(e) => upd(r.id, { prob: Number(e.target.value) as 1 | 2 | 3 })}>{[1, 2, 3].map((v) => <option key={v} value={v}>{NP[v]}</option>)}</select></td>
                <td><select value={r.imp} onChange={(e) => upd(r.id, { imp: Number(e.target.value) as 1 | 2 | 3 })}>{[1, 2, 3].map((v) => <option key={v} value={v}>{NI[v]}</option>)}</select></td>
                <td><span className="chip" style={{ background: COLOR_NIVEL[n] }}>{n}</span></td>
                <td><button className="mini" onClick={() => set("riesgos", riesgos.filter((x) => x.id !== r.id))} aria-label="Quitar">×</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button onClick={() => set("riesgos", [...riesgos, { id: "R" + (Math.max(0, ...riesgos.map((r) => Number(r.id.slice(1)) || 0)) + 1), nombre: "Nuevo riesgo", prob: 2, imp: 2 }])}>+ Agregar riesgo</button>
      <p className="muted">Recuerda: severidad no es riesgo. Un fallo muy grave ya corregido puede tener probabilidad baja. Y cada valoración debería explicar su porqué.</p>
    </>
  );
}

// ───────── Interesados ─────────
function InteresadosPanel() {
  const { interesados, set } = useLab();
  const sel = useApp((s) => s.sel);
  const select = useApp((s) => s.select);
  const upd = (id: string, patch: Partial<(typeof interesados)[number]>) => set("interesados", interesados.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  return (
    <>
      <p className="como">Cada esfera es un interesado. Se coloca por su <b>interés</b> (derecha = más) y su <b>poder</b> (al fondo = más). La regla del curso: «alto» es 4 o 5. El cuadrante dice cómo gestionarlo.</p>
      <table className="t">
        <thead><tr><th>ID</th><th>Interesado</th><th>Poder</th><th>Interés</th><th>Cuadrante</th><th /></tr></thead>
        <tbody>
          {interesados.map((i) => (
            <tr key={i.id} className={sel === i.id ? "crit0" : ""} onClick={() => select(i.id)}>
              <td><b>{i.id.replace("STK-", "")}</b></td>
              <td><input className="w160" value={i.nombre} onChange={(e) => upd(i.id, { nombre: e.target.value })} /></td>
              <td><select value={i.poder} onChange={(e) => upd(i.id, { poder: Number(e.target.value) })}>{[1, 2, 3, 4, 5].map((v) => <option key={v}>{v}</option>)}</select></td>
              <td><select value={i.interes} onChange={(e) => upd(i.id, { interes: Number(e.target.value) })}>{[1, 2, 3, 4, 5].map((v) => <option key={v}>{v}</option>)}</select></td>
              <td>{cuadrante(i.poder, i.interes)}</td>
              <td><button className="mini" onClick={() => set("interesados", interesados.filter((x) => x.id !== i.id))} aria-label="Quitar">×</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => set("interesados", [...interesados, { id: "STK-" + String(interesados.length + 1).padStart(2, "0") + "x", nombre: "Nuevo interesado", poder: 3, interes: 3 }])}>+ Agregar interesado</button>
      <p className="muted">Los datos precargados son los de SISG. Poder e interés son una valoración inicial del equipo y se validan con el grupo.</p>
    </>
  );
}

// ───────── EDT ─────────
function EdtPanel() {
  const { edt, set } = useLab();
  const upd = (cod: string, patch: Partial<EdtFila>) => set("edt", edt.map((r) => (r.cod === cod ? { ...r, ...patch } : r)));
  const hijos = (cod: string) => edt.filter((r) => r.padre === cod);
  const total = (cod: string): number => { const h = hijos(cod); return h.length ? h.reduce((a, r) => a + total(r.cod), 0) : edt.find((r) => r.cod === cod)?.horas ?? 0; };
  const raices = edt.filter((r) => !edt.some((x) => x.cod === r.padre));
  const duplicados = edt.filter((r, i) => edt.findIndex((x) => x.cod === r.cod) !== i);
  const nuevoHijo = (padre: string) => {
    const n = hijos(padre).length + 1;
    set("edt", [...edt, { cod: `${padre}.${n}`, nombre: "Nuevo paquete", horas: 4, padre }]);
  };
  const quitar = (cod: string) => {
    const fuera = new Set<string>();
    const rec = (c: string) => { fuera.add(c); hijos(c).forEach((h) => rec(h.cod)); };
    rec(cod);
    set("edt", edt.filter((r) => !fuera.has(r.cod)));
  };
  const nivel = (r: EdtFila) => r.cod.split(".").length - 1;
  return (
    <>
      <p className="como">Arma la estructura de desglose: cada nivel parte el de arriba. Solo las <b>hojas</b> (paquetes de trabajo) llevan horas; los padres suman las de sus hijos. Esa suma es la <b>regla del 100 %</b>: el padre es exactamente la suma de sus hijos, sin faltar ni sobrar trabajo.</p>
      <div className="row"><button onClick={() => set("edt", EDT_EJEMPLO.map((r) => ({ ...r })))}>Restaurar ejemplo</button></div>
      {duplicados.length > 0 && <p className="err">Códigos repetidos: {duplicados.map((d) => d.cod).join(", ")}.</p>}
      <table className="t">
        <thead><tr><th>Código</th><th>Nombre</th><th>Horas</th><th /></tr></thead>
        <tbody>
          {edt.map((r) => {
            const esPadre = hijos(r.cod).length > 0;
            return (
              <tr key={r.cod}>
                <td style={{ paddingLeft: 6 + nivel(r) * 14 }}><b>{r.cod}</b></td>
                <td><input className="w160" value={r.nombre} onChange={(e) => upd(r.cod, { nombre: e.target.value })} /></td>
                <td>{esPadre ? <b>{total(r.cod)}</b> : <input className="w50" type="number" value={r.horas} onChange={(e) => upd(r.cod, { horas: num(e.target.value, 0) })} />}</td>
                <td className="nowrap"><button className="mini" onClick={() => nuevoHijo(r.cod)} title="Agregar hijo">+</button> <button className="mini" onClick={() => quitar(r.cod)} aria-label="Quitar">×</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="muted">Total del proyecto (BAC): <b>{raices.reduce((a, r) => a + total(r.cod), 0)} h</b>. Con «+» agregas un hijo a esa fila; con «×» quitas la fila y sus hijos.</p>
    </>
  );
}

// ───────── Scrum ─────────
function ScrumPanel() {
  const { scrum, set } = useLab();
  const hechos = Array.from({ length: scrum.dias }, (_, i) => scrum.hechos[i] ?? 0);
  const hecho = hechos.reduce((a, b) => a + b, 0);
  const resta = Math.max(0, scrum.puntos - hecho);
  const vel = hecho / scrum.dias;
  const ideal = scrum.puntos / scrum.dias;
  const diasFalt = vel > 0 ? resta / vel : Infinity;
  const up = (p: Partial<typeof scrum>) => set("scrum", { ...scrum, ...p });
  return (
    <>
      <p className="como">El <b>burn-down</b> muestra cuánto trabajo (en puntos) queda cada día del Sprint. La línea amarilla es el ritmo ideal. Barras verdes = a tiempo o mejor; naranjas = por encima del ideal (atrasado). Escribe cuántos puntos se terminaron cada día.</p>
      <div className="grid2">
        <label>Puntos en el Sprint Backlog<input type="number" value={scrum.puntos} onChange={(e) => up({ puntos: num(e.target.value, 1) })} /></label>
        <label>Días del Sprint<input type="number" value={scrum.dias} onChange={(e) => up({ dias: num(e.target.value, 1, 30) })} /></label>
      </div>
      <div className="days">{hechos.map((h, i) => (
        <label key={i}>d{i + 1}<input type="number" value={h} onChange={(e) => { const n = [...hechos]; n[i] = num(e.target.value, 0); up({ hechos: n }); }} /></label>
      ))}</div>
      <dl className="kv">
        <dt>Puntos terminados</dt><dd>{hecho} de {scrum.puntos}</dd>
        <dt>Quedan</dt><dd>{resta}</dd>
        <dt>Velocidad real / ideal</dt><dd>{f1(vel)} / {f1(ideal)} puntos por día</dd>
        <dt>Lectura</dt><dd>{resta === 0 ? "Sprint Goal alcanzable: todo terminado." : vel >= ideal ? "Ritmo igual o mejor que el ideal." : `Ritmo por debajo del ideal: con esta velocidad faltarían ${isFinite(diasFalt) ? Math.ceil(diasFalt) : "∞"} día(s) más.`}</dd>
      </dl>
      <p className="muted">En Scrum, si el trabajo no cabe, se renegocia el alcance con el Product Owner sin cambiar el Sprint Goal; no se alarga el Sprint.</p>
    </>
  );
}

// ───────── Kanban ─────────
function KanbanPanel() {
  const { kanban, set } = useLab();
  const [txt, setTxt] = useState("");
  const en = (c: number) => kanban.tarjetas.filter((t) => t.col === c).length;
  const mover = (id: number, d: -1 | 1) => set("kanban", { ...kanban, tarjetas: kanban.tarjetas.map((t) => (t.id === id ? { ...t, col: Math.min(2, Math.max(0, t.col + d)) as 0 | 1 | 2 } : t)) });
  const excede = en(1) > kanban.wip;
  return (
    <>
      <p className="como">Tablero Kanban: las tarjetas fluyen de «Por hacer» a «Hecho». La placa amarilla marca el <b>límite de trabajo en curso (WIP)</b>; si hay más tarjetas en curso que el límite, se pone roja. Mueve tarjetas con las flechas.</p>
      <div className="row">
        <label>Límite de WIP en «En curso» <input className="w50" type="number" value={kanban.wip} onChange={(e) => set("kanban", { ...kanban, wip: num(e.target.value, 1, 9) })} /></label>
      </div>
      <table className="t">
        <tbody>
          {kanban.tarjetas.map((t) => (
            <tr key={t.id}>
              <td>{t.txt}</td><td>{COLS[t.col]}</td>
              <td className="nowrap"><button className="mini" disabled={t.col === 0} onClick={() => mover(t.id, -1)}>←</button> <button className="mini" disabled={t.col === 2} onClick={() => mover(t.id, 1)}>→</button> <button className="mini" onClick={() => set("kanban", { ...kanban, tarjetas: kanban.tarjetas.filter((x) => x.id !== t.id) })} aria-label="Quitar">×</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row">
        <input value={txt} placeholder="Nueva tarjeta" onChange={(e) => setTxt(e.target.value)} />
        <button onClick={() => { if (txt.trim()) { set("kanban", { ...kanban, tarjetas: [...kanban.tarjetas, { id: kanban.sig, txt: txt.trim(), col: 0 }], sig: kanban.sig + 1 }); setTxt(""); } }}>+ Agregar</button>
      </div>
      <dl className="kv">
        <dt>WIP actual</dt><dd className={excede ? "bad" : ""}>{en(1)} (límite {kanban.wip}){excede ? " — excede el límite: terminar antes de empezar más" : ""}</dd>
        <dt>Throughput (terminadas)</dt><dd>{en(2)}</dd>
        <dt>Por hacer</dt><dd>{en(0)}</dd>
      </dl>
      <p className="muted">La Guía Kanban pide medir también la edad del ítem y el tiempo de ciclo; aquí no hay reloj, así que solo se muestran WIP y throughput.</p>
    </>
  );
}

const PANELES: Record<LabId, () => React.JSX.Element> = { cpm: CpmPanel, ev: EvPanel, riesgos: RiesgosPanel, interesados: InteresadosPanel, edt: EdtPanel, scrum: ScrumPanel, kanban: KanbanPanel };
export function LabPanel() {
  const lab = useApp((s) => s.lab);
  const setLab = useApp((s) => s.setLab);
  const P = PANELES[lab];
  return (
    <aside className="labpanel">
      <div className="labtabs">{LABS.map(([id, n]) => <button key={id} className={lab === id ? "on" : ""} onClick={() => setLab(id)}>{n}</button>)}</div>
      <P />
    </aside>
  );
}
