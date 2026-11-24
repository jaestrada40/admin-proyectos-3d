// Escenas 3D del laboratorio. Leen el estado de useLab y lo muestran.
import { useMemo } from "react";
import { Billboard, Line } from "@react-three/drei";
import * as THREE from "three";
import { cpm, cuadrante, valorGanado } from "./calc.ts";
import { useLab } from "./labStore.ts";
import { Label } from "../scene/common.tsx";
import { useApp } from "../store.ts";

const Suelo = ({ x = 0, z = 0, w, d }: { x?: number; z?: number; w: number; d: number }) => (
  <mesh position={[x, -0.2, z]} receiveShadow>
    <boxGeometry args={[w, 0.4, d]} />
    <meshStandardMaterial color="#141c2b" roughness={0.9} />
  </mesh>
);
const Plano = ({ children, x, z }: { children: React.ReactNode; x: number; z: number }) => (
  <group position={[x, 0.03, z]} rotation-x={-Math.PI / 2}>{children}</group>
);

// ───────── Ruta crítica ─────────
const S = 0.55;
export function CpmScene() {
  const tareas = useLab((s) => s.tareas);
  const plazo = useLab((s) => s.plazo);
  const r = useMemo(() => cpm(tareas, plazo), [tareas, plazo]);
  const filas = r.filas;
  const filaZ = useMemo(() => {
    const fin: number[] = [];
    const m = new Map<string, number>();
    [...filas].sort((a, b) => a.es - b.es).forEach((f) => {
      let k = fin.findIndex((e) => e <= f.es);
      if (k < 0) { k = fin.length; fin.push(0); }
      fin[k] = f.ef;
      m.set(f.id, k);
    });
    return m;
  }, [filas]);
  if (r.error || !filas.length) return <Suelo x={9} w={26} d={12} />;
  const pos = (id: string) => {
    const f = filas.find((x) => x.id === id)!;
    return { x0: f.es * S, x1: f.ef * S, z: (filaZ.get(id) ?? 0) * 1.7 };
  };
  const maxZ = Math.max(...[...filaZ.values()]) * 1.7;
  return (
    <group position={[0, 0, -maxZ / 2]}>
      <Suelo x={Math.max(r.plazo, r.fin) * S / 2} z={maxZ / 2} w={Math.max(r.plazo, r.fin) * S + 6} d={maxZ + 6} />
      {/* línea del plazo */}
      <Line points={[[r.plazo * S, 0.05, -1.5], [r.plazo * S, 0.05, maxZ + 1.5]]} color="#ffd166" lineWidth={3} />
      <Billboard position={[r.plazo * S, 1.4, -1.5]}><Label size={0.4} color="#ffd166">{`Plazo: día ${r.plazo}`}</Label></Billboard>
      {filas.map((f) => {
        const p = pos(f.id);
        const w = Math.max(f.dur * S, 0.2);
        return (
          <group key={f.id} position={[0, 0, p.z]}>
            <mesh position={[p.x0 + w / 2, 0.4, 0]} castShadow>
              <boxGeometry args={[w, 0.8, 1.1]} />
              <meshStandardMaterial color={f.critica ? "#e5484d" : "#4a6fa5"} roughness={0.5} emissive={f.critica ? "#7a1f23" : "#1b2d4a"} emissiveIntensity={0.6} />
            </mesh>
            {f.holgura > 0 && (
              <mesh position={[f.ef * S + (f.holgura * S) / 2, 0.12, 0]}>
                <boxGeometry args={[f.holgura * S, 0.24, 0.8]} />
                <meshStandardMaterial color="#9db0c7" transparent opacity={0.35} />
              </mesh>
            )}
            <Billboard position={[p.x0 + w / 2, 1.3, 0]}><Label size={0.42}>{f.id}</Label></Billboard>
          </group>
        );
      })}
      {filas.flatMap((f) =>
        f.preds.map((pr) => {
          const a = pos(pr.id), b = pos(f.id);
          return <Line key={pr.id + f.id} points={[[a.x1, 0.5, a.z], [b.x0, 0.5, b.z]]} color="#9db0c7" lineWidth={1} transparent opacity={0.6} />;
        }),
      )}
    </group>
  );
}

// ───────── Valor ganado ─────────
export function EvScene() {
  const ev = useLab((s) => s.ev);
  const r = useMemo(() => valorGanado(ev.bac, ev.plan, ev.real, ev.ac), [ev]);
  const H = 8;
  const h = (v: number) => Math.max(0.05, Math.min((v / ev.bac) * H, 16));
  const barras = [
    { n: "PV planificado", v: r.pv, c: "#6aa7d8", x: -6 },
    { n: "EV ganado", v: r.ev, c: "#4fc3a1", x: -2 },
    { n: "AC costo real", v: r.ac, c: "#f2a65a", x: 2 },
    ...(isFinite(r.eac) ? [{ n: "EAC proyección", v: r.eac, c: "#9b8cf0", x: 6 }] : []),
  ];
  return (
    <group>
      <Suelo w={22} d={9} />
      <mesh position={[0, H / 2, 0]}>
        <boxGeometry args={[19, H, 3]} />
        <meshBasicMaterial color="#ffd166" transparent opacity={0.05} depthWrite={false} />
      </mesh>
      <Line points={[[-10, H, 1.6], [10, H, 1.6]]} color="#ffd166" lineWidth={2} />
      <Billboard position={[-10.3, H, 1.6]}><Label size={0.42} color="#ffd166">{`BAC ${ev.bac}`}</Label></Billboard>
      {barras.map((b) => (
        <group key={b.n} position={[b.x, 0, 0]}>
          <mesh position={[0, h(b.v) / 2, 0]} castShadow>
            <boxGeometry args={[2.2, h(b.v), 2.2]} />
            <meshStandardMaterial color={b.c} roughness={0.5} emissive={b.c} emissiveIntensity={0.15} />
          </mesh>
          <Billboard position={[0, h(b.v) + 0.9, 0]}>
            <Label size={0.5}>{b.v.toFixed(1)}</Label>
          </Billboard>
          <Plano x={0} z={2.3}><Label size={0.4} color="#9db0c7" maxWidth={3.5}>{b.n}</Label></Plano>
        </group>
      ))}
    </group>
  );
}

// ───────── Matriz de riesgos ─────────
export const NIVEL_LAB: Record<number, Record<number, "Crítico" | "Alto" | "Medio" | "Bajo">> = {
  3: { 1: "Medio", 2: "Alto", 3: "Crítico" },
  2: { 1: "Bajo", 2: "Medio", 3: "Alto" },
  1: { 1: "Bajo", 2: "Bajo", 3: "Medio" },
};
export const COLOR_NIVEL = { Crítico: "#e5484d", Alto: "#f2994a", Medio: "#f5d90a", Bajo: "#46a758" } as const;
const ALTO_N = { Crítico: 1.3, Alto: 0.95, Medio: 0.6, Bajo: 0.3 } as const;
const SLOTS: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]];

export function RiesgosScene() {
  const riesgos = useLab((s) => s.riesgos);
  return (
    <group>
      <Suelo w={22} d={18} />
      {[1, 2, 3].map((p) =>
        [1, 2, 3].map((im) => {
          const nivel = NIVEL_LAB[im][p];
          const h = ALTO_N[nivel];
          const x = (p - 2) * 4.8, z = (2 - im) * 4.8;
          const aqui = riesgos.filter((r) => r.prob === p && r.imp === im);
          return (
            <group key={p + "-" + im} position={[x, 0, z]}>
              <mesh position={[0, h / 2, 0]} receiveShadow>
                <boxGeometry args={[4.4, h, 4.4]} />
                <meshStandardMaterial color={COLOR_NIVEL[nivel]} transparent opacity={0.55} roughness={0.7} />
              </mesh>
              {aqui.map((r, k) => (
                <group key={r.id} position={[SLOTS[k % 5][0] * 0.95, h + 0.55, SLOTS[k % 5][1] * 0.95]}>
                  <mesh castShadow>
                    <sphereGeometry args={[0.5, 20, 16]} />
                    <meshStandardMaterial color={COLOR_NIVEL[nivel]} emissive={COLOR_NIVEL[nivel]} emissiveIntensity={0.2} roughness={0.35} />
                  </mesh>
                  <Billboard position={[0, 0.95, 0]}><Label size={0.42}>{r.id}</Label></Billboard>
                </group>
              ))}
            </group>
          );
        }),
      )}
      {["Baja", "Media", "Alta"].map((t, i) => <Plano key={t} x={(i - 1) * 4.8} z={8.4}><Label size={0.55} color="#9db0c7">{t}</Label></Plano>)}
      <Plano x={0} z={9.8}><Label size={0.65}>PROBABILIDAD →</Label></Plano>
      {["Bajo", "Medio", "Alto"].map((t, i) => <Plano key={t} x={-8.6} z={(1 - i) * 4.8}><Label size={0.55} color="#9db0c7">{t}</Label></Plano>)}
      <group position={[-10.4, 0.03, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}><Label size={0.65}>IMPACTO →</Label></group>
    </group>
  );
}

// ───────── Interesados ─────────
const COL_CUAD = { "Gestionar atentamente": "#4fc3a1", "Mantener satisfecho": "#f2a65a", "Mantener informado": "#6aa7d8", "Monitorear": "#7d8aa0" } as const;
export function InteresadosScene() {
  const lista = useLab((s) => s.interesados);
  const sel = useApp((s) => s.sel);
  const cuenta: Record<string, number> = {};
  const X = (i: number) => (i - 3) * 3, Z = (p: number) => (3 - p) * 3;
  return (
    <group>
      <Suelo w={22} d={18} />
      {([["Mantener satisfecho", -3, -4.5, 9, 6], ["Gestionar atentamente", 4.5, -4.5, 6, 6], ["Monitorear", -3, 3, 9, 9], ["Mantener informado", 4.5, 3, 6, 9]] as const).map(([n, x, z, w, d]) => (
        <group key={n} position={[x, 0, z]}>
          <mesh position={[0, 0.02, 0]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[w - 0.2, d - 0.2]} />
            <meshBasicMaterial color={COL_CUAD[n]} transparent opacity={0.16} />
          </mesh>
          <Plano x={0} z={d / 2 - 0.8}><Label size={0.5} color={COL_CUAD[n]}>{n}</Label></Plano>
        </group>
      ))}
      {lista.map((i) => {
        const llave = i.poder + "," + i.interes;
        const k = (cuenta[llave] = (cuenta[llave] ?? -1) + 1);
        const c = cuadrante(i.poder, i.interes);
        return (
          <group key={i.id} position={[X(i.interes) + (k % 3) * 0.7 - 0.6, 0.6, Z(i.poder) + Math.floor(k / 3) * 0.7]}>
            <mesh castShadow>
              <sphereGeometry args={[sel === i.id ? 0.6 : 0.42, 18, 14]} />
              <meshStandardMaterial color={COL_CUAD[c]} emissive={COL_CUAD[c]} emissiveIntensity={sel === i.id ? 0.8 : 0.25} />
            </mesh>
            <Billboard position={[0, 0.9, 0]}><Label size={0.34}>{i.id.replace("STK-", "")}</Label></Billboard>
          </group>
        );
      })}
      <Plano x={0} z={9.9}><Label size={0.6}>INTERÉS (1 → 5) →</Label></Plano>
      <group position={[-11.2, 0.03, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}><Label size={0.6}>PODER (1 → 5) →</Label></group>
    </group>
  );
}

// ───────── Constructor de EDT ─────────
export function EdtScene() {
  const rows = useLab((s) => s.edt);
  const nodos = useMemo(() => {
    const hijos = new Map<string, typeof rows>();
    rows.forEach((r) => hijos.set(r.padre, [...(hijos.get(r.padre) ?? []), r]));
    const out: { r: (typeof rows)[number]; x: number; z: number; horas: number; hoja: boolean }[] = [];
    let hojas = 0;
    const visita = (r: (typeof rows)[number], nivel: number): { x: number; horas: number } => {
      const hs = hijos.get(r.cod) ?? [];
      if (!hs.length) {
        const x = hojas++ * 4.4;
        out.push({ r, x, z: nivel * 4.6, horas: r.horas, hoja: true });
        return { x, horas: r.horas };
      }
      const res = hs.map((h) => visita(h, nivel + 1));
      const x = res.reduce((a, b) => a + b.x, 0) / res.length;
      const horas = res.reduce((a, b) => a + b.horas, 0);
      out.push({ r, x, z: nivel * 4.6, horas, hoja: false });
      return { x, horas };
    };
    rows.filter((r) => !r.padre || !rows.some((x) => x.cod === r.padre)).forEach((r) => visita(r, 0));
    return out;
  }, [rows]);
  const ancho = Math.max(...nodos.map((n) => n.x), 4);
  const porCod = new Map(nodos.map((n) => [n.r.cod, n]));
  return (
    <group position={[-ancho / 2, 0, -3]}>
      <Suelo x={ancho / 2} z={5} w={ancho + 8} d={16} />
      {nodos.map((n) => (
        <group key={n.r.cod} position={[n.x, 0, n.z]}>
          {n.hoja ? (
            <mesh position={[0, Math.max(n.horas * 0.25, 0.1) / 2, 0]} castShadow>
              <boxGeometry args={[1.5, Math.max(n.horas * 0.25, 0.1), 1.5]} />
              <meshStandardMaterial color="#4fc3a1" roughness={0.5} emissive="#4fc3a1" emissiveIntensity={0.15} />
            </mesh>
          ) : (
            <mesh position={[0, 0.15, 0]} castShadow>
              <boxGeometry args={[2.1, 0.3, 1.2]} />
              <meshStandardMaterial color="#9b8cf0" emissive="#4b3fa0" emissiveIntensity={0.5} />
            </mesh>
          )}
          <Billboard position={[0, (n.hoja ? Math.max(n.horas * 0.25, 0.1) : 0.3) + 1.0, 0]}>
            <Label size={0.36} maxWidth={3.4}>{`${n.r.cod} ${n.r.nombre}`}</Label>
            <Label size={0.34} color="#ffd166" position={[0, -0.6, 0]}>{`${n.horas} h`}</Label>
          </Billboard>
        </group>
      ))}
      {rows.map((r) => {
        const a = porCod.get(r.padre), b = porCod.get(r.cod);
        if (!a || !b) return null;
        return <Line key={r.cod} points={[[a.x, 0.3, a.z], [b.x, 0.3, b.z]]} color="#9db0c7" lineWidth={1.2} />;
      })}
    </group>
  );
}

// ───────── Scrum: burndown ─────────
export function ScrumScene() {
  const sc = useLab((s) => s.scrum);
  const restos = useMemo(() => {
    const out = [sc.puntos];
    for (let d = 0; d < sc.dias; d++) out.push(Math.max(0, out[d] - (sc.hechos[d] ?? 0)));
    return out;
  }, [sc]);
  const W = 1.5, H = 8;
  const x = (d: number) => (d - sc.dias / 2) * W;
  const alto = (v: number) => Math.max((v / Math.max(sc.puntos, 1)) * H, 0.04);
  return (
    <group>
      <Suelo w={sc.dias * W + 6} d={9} />
      {restos.map((v, d) => (
        <group key={d} position={[x(d), 0, 0]}>
          <mesh position={[0, alto(v) / 2, 0]} castShadow>
            <boxGeometry args={[W * 0.7, alto(v), 1.6]} />
            <meshStandardMaterial color={v <= sc.puntos - (sc.puntos / sc.dias) * d + 1e-6 ? "#4fc3a1" : "#f2a65a"} roughness={0.5} emissive="#244a3e" emissiveIntensity={0.3} />
          </mesh>
          <Billboard position={[0, alto(v) + 0.7, 0]}><Label size={0.4}>{String(v)}</Label></Billboard>
          <Plano x={0} z={1.6}><Label size={0.4} color="#9db0c7">{`d${d}`}</Label></Plano>
        </group>
      ))}
      <Line points={[[x(0), alto(sc.puntos), 1], [x(sc.dias), 0.04, 1]]} color="#ffd166" lineWidth={3} />
      <Billboard position={[x(sc.dias) + 1.8, 1.2, 1]}><Label size={0.4} color="#ffd166">Ideal</Label></Billboard>
    </group>
  );
}

// ───────── Kanban ─────────
export const COLS = ["Por hacer", "En curso", "Hecho"];
export function KanbanScene() {
  const k = useLab((s) => s.kanban);
  const enCurso = k.tarjetas.filter((t) => t.col === 1).length;
  return (
    <group>
      <Suelo w={24} d={10} />
      {COLS.map((c, i) => {
        const items = k.tarjetas.filter((t) => t.col === i);
        const x = (i - 1) * 7.5;
        const excede = i === 1 && enCurso > k.wip;
        return (
          <group key={c} position={[x, 0, 0]}>
            <mesh position={[0, 0.05, 0]}>
              <boxGeometry args={[6, 0.1, 5]} />
              <meshStandardMaterial color={i === 1 ? (excede ? "#e5484d" : "#4fc3a1") : "#4a5a75"} transparent opacity={0.5} />
            </mesh>
            <Plano x={0} z={3.2}><Label size={0.55} color="#9db0c7">{c + (i === 1 ? ` (límite ${k.wip})` : "")}</Label></Plano>
            {items.map((t, n) => (
              <group key={t.id} position={[0, 0.65 + n * 1.0, 0]}>
                <mesh castShadow>
                  <boxGeometry args={[4.8, 0.85, 3]} />
                  <meshStandardMaterial color={i === 2 ? "#4fc3a1" : i === 1 ? (n >= k.wip ? "#e5484d" : "#6aa7d8") : "#9b8cf0"} roughness={0.5} emissive="#10203a" emissiveIntensity={0.3} />
                </mesh>
                <group position={[0, 0.44, 0]} rotation-x={-Math.PI / 2}><Label size={0.4} maxWidth={4.4}>{t.txt}</Label></group>
              </group>
            ))}
            {i === 1 && (
              <mesh position={[0, 0.65 + k.wip * 1.0 - 0.5, 0]}>
                <boxGeometry args={[5.6, 0.04, 4.6]} />
                <meshBasicMaterial color={excede ? "#e5484d" : "#ffd166"} transparent opacity={0.8} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
