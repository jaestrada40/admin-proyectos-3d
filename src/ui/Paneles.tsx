import { useState } from "react";
import { FICHAS, GRUPOS, VERIF, porId } from "../data/fichas.ts";
import { AREAS, CARRILES, COBERTURA, DOMINIOS, EVOLUCION, PREGUNTAS, PRINCIPIOS } from "../data/vistas.ts";
import { useApp } from "../store.ts";

export function Insignia({ v }: { v: keyof typeof VERIF }) {
  const x = VERIF[v];
  return <span className="tag" style={{ background: x.color }} title={x.ayuda}>{x.etiqueta}</span>;
}

export function FichaView({ id }: { id: string }) {
  const f = porId[id];
  const abrir = useApp((s) => s.abrirFicha);
  if (!f) return null;
  return (
    <>
      <div className="tags">
        <span className="tag" style={{ background: GRUPOS[f.grupo].color }}>{GRUPOS[f.grupo].nombre}</span>
        <Insignia v={f.verif} />
      </div>
      <h2>{f.nombre}</h2>
      <p>{f.que}</p>
      <h3>Para qué sirve</h3><p>{f.paraQue}</p>
      <h3>Cuándo usarlo</h3><p>{f.cuando}</p>
      <h3>Puntos clave</h3>
      <ul>{f.puntos.map((p) => <li key={p}>{p}</li>)}</ul>
      {f.usoCurso && <><h3>Cómo lo usó el Grupo 4 (SISG)</h3><p className="note">{f.usoCurso}</p></>}
      {f.nota && <p className="warn"><b>Por verificar:</b> {f.nota}</p>}
      <h3>Relacionado</h3>
      <div className="chips">{f.rel.map((r) => porId[r] && <button key={r} onClick={() => abrir(r)}>{porId[r].nombre}</button>)}</div>
      <h3>Fuente</h3><p className="muted">{f.fuente}</p>
    </>
  );
}

function Leyenda() {
  return (
    <div className="verifs">
      <h3>Qué tan verificado está cada dato</h3>
      {(Object.keys(VERIF) as (keyof typeof VERIF)[]).map((k) => <p key={k}><Insignia v={k} /> {VERIF[k].ayuda}</p>)}
    </div>
  );
}

export function PanelMapa() {
  const sel = useApp((s) => s.sel);
  if (sel) return <FichaView id={sel} />;
  return (
    <>
      <h2>Mapa del conocimiento</h2>
      <p>Tres distritos: <b>estándares y guías</b> (arriba a la izquierda), <b>metodologías</b> (arriba a la derecha) y las <b>técnicas del curso</b> (abajo). Cada edificio es una ficha; su altura crece con la cantidad de puntos clave.</p>
      <p>Haz clic en uno para leer qué es, para qué sirve y cuándo usarlo. Se dibujan arcos hacia lo que está relacionado.</p>
      <p className="muted">{FICHAS.length} fichas. Las explicaciones están escritas con palabras propias a partir de las fuentes que se indican.</p>
      <Leyenda />
    </>
  );
}

export function PanelPmbok() {
  const sel = useApp((s) => s.sel);
  if (sel && sel.includes(":")) {
    const [d, j] = sel.split(":");
    const dom = DOMINIOS.find((x) => x.id === d);
    if (dom) return (
      <>
        <div className="tags"><span className="tag" style={{ background: "#6aa7d8" }}>Dominio</span><span className="tag ghost">{AREAS[Number(j)]}</span></div>
        <h2>{dom.nombre} · {AREAS[Number(j)]}</h2>
        <p className="muted">{dom.que}</p>
        <h3>Cómo se aplica en el curso</h3>
        <p className="note">{dom.celdas[Number(j)]}</p>
        <p className="warn">Esta tabla es un mapa didáctico propio que relaciona cada dominio y área con las técnicas del curso. <b>No es una tabla del PMBOK.</b></p>
      </>
    );
  }
  return (
    <>
      <h2>PMBOK 8 en una mirada</h2>
      <p>Las <b>filas</b> son los 7 dominios de desempeño (<i>qué</i> trabajo se gestiona) y las <b>columnas</b> las 5 áreas de enfoque (<i>cuándo</i> ocurre). Al fondo, los 6 principios. Haz clic en una celda.</p>
      <h3>De dónde viene</h3>
      <ul>{EVOLUCION.map((e) => <li key={e.ed}><b>{e.ed}.</b> {e.texto}</li>)}</ul>
      <h3>Los 6 principios</h3>
      <ol>{PRINCIPIOS.map((p) => <li key={p}>{p}</li>)}</ol>
      <p className="warn"><b>Por verificar:</b> los nombres de los principios solo aparecen con exactitud en una fuente secundaria; las otras difieren. La lista de dominios sí coincide en tres fuentes. Contrastar con la guía de PMI.</p>
      <Insignia v="secundaria" />
    </>
  );
}

export function PanelMetodos() {
  const sel = useApp((s) => s.sel);
  const abrir = useApp((s) => s.abrirFicha);
  const setReco = useApp((s) => s.setReco);
  const [resp, setResp] = useState<Record<string, boolean>>({});
  const puntos: Record<string, number> = {};
  PREGUNTAS.forEach((p) => resp[p.id] && Object.entries(p.pesos).forEach(([k, v]) => (puntos[k] = (puntos[k] ?? 0) + v)));
  const orden = CARRILES.map((c) => ({ c, v: puntos[c.id] ?? 0 })).sort((a, b) => b.v - a.v);
  const max = orden[0].v;
  const marcar = (id: string, v: boolean) => {
    const n = { ...resp, [id]: v };
    setResp(n);
    const pts: Record<string, number> = {};
    PREGUNTAS.forEach((p) => n[p.id] && Object.entries(p.pesos).forEach(([k, w]) => (pts[k] = (pts[k] ?? 0) + w)));
    const top = Object.entries(pts).sort((a, b) => b[1] - a[1])[0];
    setReco(top && top[1] > 0 ? top[0] : null);
  };
  const lane = CARRILES.find((c) => c.id === sel);
  return (
    <>
      {lane && (
        <>
          <div className="tags"><span className="tag" style={{ background: lane.color }}>{lane.nombre}</span></div>
          <p className="note">{lane.lectura}</p>
          <button onClick={() => abrir(lane.ficha)}>Ver la ficha de «{porId[lane.ficha].nombre}»</button>
          <hr />
        </>
      )}
      <h2>¿Qué enfoque conviene?</h2>
      <p className="muted">Las barras muestran cómo se entrega valor en el tiempo (los rombos amarillos son entregas). Responde para ver una orientación.</p>
      {PREGUNTAS.map((p) => (
        <label key={p.id} className="chk"><input type="checkbox" checked={!!resp[p.id]} onChange={(e) => marcar(p.id, e.target.checked)} /> {p.txt}</label>
      ))}
      {max > 0 ? (
        <div className="bars">
          {orden.map(({ c, v }) => (
            <div key={c.id}><span>{c.nombre}</span><i style={{ width: (v / max) * 100 + "%", background: c.color }} /><b>{v}</b></div>
          ))}
        </div>
      ) : <p className="muted">Marca lo que aplica a tu proyecto.</p>}
      <p className="warn">Es una <b>orientación didáctica</b> con pesos propios, no una norma. La decisión real depende del contexto y de lo que acuerden las partes.</p>
    </>
  );
}

export function PanelNormas() {
  const sel = useApp((s) => s.sel);
  if (sel && sel.startsWith("tema:")) {
    const t = sel.slice(5);
    const lista = FICHAS.filter((f) => (COBERTURA[f.id] ?? []).includes(t));
    return (
      <>
        <h2>{t}</h2>
        <p>Documentos del mapa que tratan este tema:</p>
        <ul>{lista.map((f) => <li key={f.id}><b>{f.nombre}</b>: {f.corto}</li>)}</ul>
      </>
    );
  }
  if (sel && porId[sel]) {
    return (
      <>
        <FichaView id={sel} />
        <h3>Temas que trata</h3>
        <p>{(COBERTURA[sel] ?? []).join(" · ")}</p>
      </>
    );
  }
  return (
    <>
      <h2>¿Qué norma cubre qué?</h2>
      <p>Abajo, los estándares y guías; arriba, los temas. Una línea significa que el documento trata ese tema. Haz clic en un estándar o en un tema para resaltar las conexiones.</p>
      <p className="warn">Solo se marca lo respaldado por una fuente leída o por el propio curso. Si una norma toca un tema que no aparece aquí, es que no se pudo verificar.</p>
    </>
  );
}
