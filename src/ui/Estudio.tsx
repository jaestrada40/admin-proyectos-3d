import { useMemo, useState } from "react";
import { FICHAS, GRUPOS, porId, type Grupo } from "../data/fichas.ts";
import { GLOSARIO, QUIZ } from "../data/vistas.ts";
import { Insignia } from "./Paneles.tsx";

type Modo = "tarjetas" | "quiz" | "glosario";

function Tarjetas() {
  const [g, setG] = useState<Grupo | "todos">("todos");
  const [abiertas, setAbiertas] = useState<Set<string>>(new Set());
  const lista = FICHAS.filter((f) => g === "todos" || f.grupo === g);
  const alt = (id: string) => setAbiertas((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <>
      <div className="chips">
        {(["todos", "estandar", "metodo", "tecnica"] as const).map((k) => (
          <button key={k} className={g === k ? "on" : ""} onClick={() => setG(k)}>{k === "todos" ? "Todas" : GRUPOS[k].nombre}</button>
        ))}
      </div>
      <p className="muted">Toca una tarjeta para ver la respuesta.</p>
      <div className="cards">
        {lista.map((f) => (
          <div key={f.id} className={"card" + (abiertas.has(f.id) ? " open" : "")} style={{ borderTopColor: GRUPOS[f.grupo].color }} onClick={() => alt(f.id)}>
            <small style={{ color: GRUPOS[f.grupo].color }}>{GRUPOS[f.grupo].nombre}</small>
            <h3>{abiertas.has(f.id) ? f.nombre : `¿Qué es ${f.nombre}?`}</h3>
            {abiertas.has(f.id) ? <><p>{f.que}</p><p className="muted">{f.corto}</p><Insignia v={f.verif} /></> : <p className="muted">Toca para ver</p>}
          </div>
        ))}
      </div>
    </>
  );
}

function Quiz() {
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [fin, setFin] = useState(false);
  const q = QUIZ[i];
  const responder = (k: number) => { if (elegida === null) { setElegida(k); if (k === q.ok) setAciertos((a) => a + 1); } };
  const sig = () => { if (i + 1 >= QUIZ.length) setFin(true); else { setI(i + 1); setElegida(null); } };
  const reiniciar = () => { setI(0); setElegida(null); setAciertos(0); setFin(false); };
  if (fin) return (
    <div className="quiz">
      <h2>Resultado: {aciertos} de {QUIZ.length}</h2>
      <p>{aciertos === QUIZ.length ? "Perfecto." : aciertos >= QUIZ.length * 0.7 ? "Muy bien. Repasa las que fallaste en las tarjetas." : "Vale la pena repasar las fichas y volver a intentarlo."}</p>
      <button className="primary" onClick={reiniciar}>Volver a intentar</button>
    </div>
  );
  return (
    <div className="quiz">
      <p className="muted">Pregunta {i + 1} de {QUIZ.length} · aciertos {aciertos}</p>
      <h2>{q.q}</h2>
      <div className="opts">
        {q.opciones.map((o, k) => (
          <button key={k} className={elegida === null ? "" : k === q.ok ? "ok" : k === elegida ? "mal" : "off"} onClick={() => responder(k)}>{o}</button>
        ))}
      </div>
      {elegida !== null && (
        <div className="note">
          <p>{elegida === q.ok ? "¡Correcto! " : "No es esa. "}{q.porque}</p>
          <p className="muted">Ficha: {porId[q.ficha].nombre} · <Insignia v={q.verif} /></p>
          <button className="primary" onClick={sig}>{i + 1 >= QUIZ.length ? "Ver resultado" : "Siguiente"}</button>
        </div>
      )}
    </div>
  );
}

function Glosario() {
  const [b, setB] = useState("");
  const lista = useMemo(() => GLOSARIO.filter((x) => (x.t + " " + x.d).toLowerCase().includes(b.toLowerCase())).sort((a, c) => a.t.localeCompare(c.t, "es")), [b]);
  return (
    <>
      <input className="buscar" placeholder="Buscar término…" value={b} onChange={(e) => setB(e.target.value)} />
      <dl className="gl">{lista.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
      {!lista.length && <p className="muted">Sin resultados.</p>}
    </>
  );
}

export function Estudio() {
  const [m, setM] = useState<Modo>("tarjetas");
  return (
    <div className="estudio">
      <div className="seg">
        {([["tarjetas", "Tarjetas"], ["quiz", "Cuestionario"], ["glosario", "Glosario"]] as [Modo, string][]).map(([k, l]) => (
          <button key={k} className={m === k ? "on" : ""} onClick={() => setM(k)}>{l}</button>
        ))}
      </div>
      {m === "tarjetas" && <Tarjetas />}
      {m === "quiz" && <Quiz />}
      {m === "glosario" && <Glosario />}
    </div>
  );
}
