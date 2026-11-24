// Cálculos del laboratorio: ruta crítica (CPM), PERT y valor ganado. Funciones puras, sin React.

export type Pred = { id: string; lag?: number }; // relación fin-inicio con desfase (negativo = solape)
export type Tarea = {
  id: string;
  nombre: string;
  dur: number; // duración más probable (días)
  o?: number; // optimista
  p?: number; // pesimista
  preds: Pred[];
  limite?: number; // fecha tope fija (día en que debe terminar a más tardar)
  inicioMin?: number; // restricción de calendario: no puede empezar antes de este día
};
export type FilaCpm = Tarea & { es: number; ef: number; ls: number; lf: number; holgura: number; critica: boolean };
export type ResCpm = { filas: FilaCpm[]; fin: number; plazo: number; error?: string };

/** Pasada hacia adelante y hacia atrás. plazo = día límite del proyecto (por omisión, el fin más temprano). */
export function cpm(tareas: Tarea[], plazo?: number): ResCpm {
  const por = new Map(tareas.map((t) => [t.id, t]));
  for (const t of tareas) for (const p of t.preds) if (!por.has(p.id)) return { filas: [], fin: 0, plazo: 0, error: `La tarea ${t.id} depende de «${p.id}», que no existe.` };

  // Orden topológico (detecta ciclos)
  const orden: Tarea[] = [];
  const estado = new Map<string, 1 | 2>();
  let ciclo = false;
  const visita = (t: Tarea) => {
    const e = estado.get(t.id);
    if (e === 2) return;
    if (e === 1) { ciclo = true; return; }
    estado.set(t.id, 1);
    for (const p of t.preds) visita(por.get(p.id)!);
    estado.set(t.id, 2);
    orden.push(t);
  };
  tareas.forEach(visita);
  if (ciclo) return { filas: [], fin: 0, plazo: 0, error: "Hay un ciclo en las predecesoras." };

  const es = new Map<string, number>(), ef = new Map<string, number>();
  for (const t of orden) {
    const e = Math.max(0, t.inicioMin ?? 0, ...t.preds.map((p) => ef.get(p.id)! + (p.lag ?? 0)));
    es.set(t.id, e);
    ef.set(t.id, e + t.dur);
  }
  const fin = Math.max(0, ...orden.map((t) => ef.get(t.id)!));
  const tope = plazo ?? fin;

  const ls = new Map<string, number>(), lf = new Map<string, number>();
  const sucs = new Map<string, { id: string; lag: number }[]>();
  for (const t of tareas) for (const p of t.preds) sucs.set(p.id, [...(sucs.get(p.id) ?? []), { id: t.id, lag: p.lag ?? 0 }]);
  for (const t of [...orden].reverse()) {
    let f = tope;
    for (const s of sucs.get(t.id) ?? []) f = Math.min(f, ls.get(s.id)! - s.lag);
    if (t.limite !== undefined) f = Math.min(f, t.limite);
    lf.set(t.id, f);
    ls.set(t.id, f - t.dur);
  }
  const eps = 1e-9;
  const filas = tareas.map((t) => {
    const h = round(ls.get(t.id)! - es.get(t.id)!);
    return { ...t, es: es.get(t.id)!, ef: ef.get(t.id)!, ls: ls.get(t.id)!, lf: lf.get(t.id)!, holgura: h, critica: false };
  });
  const minH = Math.min(...filas.map((f) => f.holgura));
  filas.forEach((f) => (f.critica = Math.abs(f.holgura - minH) < eps));
  return { filas, fin, plazo: tope };
}

const round = (n: number) => Math.round(n * 100) / 100;

// ── PERT ──
export const esperado = (o: number, m: number, p: number) => (o + 4 * m + p) / 6;
export const desv = (o: number, p: number) => (p - o) / 6;

/** Función de distribución normal estándar (aprox. de Abramowitz y Stegun 7.1.26). */
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}

export type ResPert = { mu: number; sigma: number; z: number; prob: number };
/** cadena: tareas consecutivas; solape = suma de los desfases negativos (se restan de la duración esperada). */
export function pert(cadena: Tarea[], plazo: number, solape = 0): ResPert {
  let mu = 0, v = 0;
  for (const t of cadena) {
    const o = t.o ?? t.dur, p = t.p ?? t.dur;
    mu += esperado(o, t.dur, p);
    v += desv(o, p) ** 2;
  }
  mu += solape;
  const sigma = Math.sqrt(v);
  const z = sigma === 0 ? (plazo >= mu ? Infinity : -Infinity) : (plazo - mu) / sigma;
  return { mu, sigma, z, prob: sigma === 0 ? (plazo >= mu ? 1 : 0) : normalCdf(z) };
}

// ── Valor ganado ──
export type ResEv = { pv: number; ev: number; ac: number; sv: number; cv: number; spi: number; cpi: number; eac: number; etc: number; vac: number; tcpi: number };
export function valorGanado(bac: number, pctPlan: number, pctReal: number, ac: number): ResEv {
  const pv = bac * pctPlan, ev = bac * pctReal;
  const cpi = ac === 0 ? NaN : ev / ac;
  const eac = cpi && isFinite(cpi) && cpi !== 0 ? bac / cpi : NaN;
  return {
    pv, ev, ac, sv: ev - pv, cv: ev - ac,
    spi: pv === 0 ? NaN : ev / pv, cpi, eac, etc: eac - ac, vac: bac - eac,
    tcpi: bac - ac === 0 ? NaN : (bac - ev) / (bac - ac),
  };
}

// ── Poder / interés (regla del curso: alto = 4 o 5) ──
export type Cuadrante = "Gestionar atentamente" | "Mantener satisfecho" | "Mantener informado" | "Monitorear";
export const cuadrante = (poder: number, interes: number): Cuadrante =>
  poder >= 4 ? (interes >= 4 ? "Gestionar atentamente" : "Mantener satisfecho") : interes >= 4 ? "Mantener informado" : "Monitorear";
