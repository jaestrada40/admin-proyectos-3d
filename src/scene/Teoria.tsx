// Escenas 3D de teoría: mapa del conocimiento, PMBOK 8, metodologías y normas.
import { useMemo } from "react";
import { Billboard, Line } from "@react-three/drei";
import * as THREE from "three";
import { FICHAS, GRUPOS, porId, type Ficha } from "../data/fichas.ts";
import { AREAS, CARRILES, COBERTURA, DOMINIOS, PRINCIPIOS, TEMAS } from "../data/vistas.ts";
import { useApp } from "../store.ts";
import { Label, usePick } from "./common.tsx";

const arc = (a: THREE.Vector3, b: THREE.Vector3, lift = 1) => {
  const m = a.clone().lerp(b, 0.5);
  m.y += lift + a.distanceTo(b) * 0.15;
  return new THREE.QuadraticBezierCurve3(a, m, b).getPoints(20);
};

function Plataforma(p: { x: number; z: number; w: number; d: number; titulo: string; color: string }) {
  return (
    <group position={[p.x, 0, p.z]}>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[p.w, 0.4, p.d]} />
        <meshStandardMaterial color="#141c2b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[p.w - 0.5, p.d - 0.5]} />
        <meshBasicMaterial color={p.color} transparent opacity={0.07} />
      </mesh>
      <group position={[0, 0.03, p.d / 2 + 0.2]} rotation-x={-Math.PI / 2}>
        <Label size={0.75} color={p.color}>{p.titulo}</Label>
      </group>
    </group>
  );
}

// ───────── Mapa del conocimiento ─────────
const CELDA = 4.3;
function posMapa(f: Ficha, i: number): [number, number] {
  if (f.grupo === "estandar") return [-15 + (i % 5) * CELDA, -8 + Math.floor(i / 5) * CELDA];
  if (f.grupo === "metodo") return [9 + (i % 3) * CELDA, -8 + Math.floor(i / 3) * CELDA];
  return [-14 + (i % 4) * CELDA * 1.25, 4.5 + Math.floor(i / 4) * CELDA];
}
const POS: Record<string, [number, number]> = {};
(["estandar", "metodo", "tecnica"] as const).forEach((g) => FICHAS.filter((f) => f.grupo === g).forEach((f, i) => (POS[f.id] = posMapa(f, i))));
const alto = (f: Ficha) => 1.2 + f.puntos.length * 0.35;

function Edificio({ f, rel }: { f: Ficha; rel: Set<string> | null }) {
  const pick = usePick(f.id);
  const sel = useApp((s) => s.sel === f.id);
  const hov = useApp((s) => s.hover === f.id);
  const [x, z] = POS[f.id];
  const h = alto(f);
  const dim = !!rel && !rel.has(f.id);
  const c = GRUPOS[f.grupo].color;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow {...pick}>
        <boxGeometry args={[2.6, h, 2.6]} />
        <meshStandardMaterial color={c} roughness={0.55} transparent opacity={dim ? 0.15 : 1} emissive={c} emissiveIntensity={sel ? 0.7 : hov ? 0.4 : 0.07} />
      </mesh>
      {sel && (
        <mesh position={[0, 0.03, 0]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[2.2, 2.45, 40]} />
          <meshBasicMaterial color="#ffd166" />
        </mesh>
      )}
      <Billboard position={[0, h + 0.9, 0]}>
        <Label size={0.4} maxWidth={3.9} color={dim ? "#4a5566" : "#f4f7fb"}>{f.nombre}</Label>
      </Billboard>
    </group>
  );
}

export function Mapa() {
  const sel = useApp((s) => s.sel);
  const f = sel ? porId[sel] : null;
  const rel = useMemo(() => (f ? new Set([f.id, ...f.rel]) : null), [f]);
  const lineas = useMemo(
    () => (f ? f.rel.filter((r) => POS[r]).map((r) => ({ id: r, pts: arc(new THREE.Vector3(POS[f.id][0], alto(f), POS[f.id][1]), new THREE.Vector3(POS[r][0], alto(porId[r]), POS[r][1]), 0.8) })) : []),
    [f],
  );
  return (
    <group>
      <Plataforma x={-4.7} z={-5.8} w={23} d={11} titulo="ESTÁNDARES Y GUÍAS" color={GRUPOS.estandar.color} />
      <Plataforma x={14.6} z={-5.8} w={13} d={11} titulo="METODOLOGÍAS" color={GRUPOS.metodo.color} />
      <Plataforma x={0} z={9.7} w={32} d={13.5} titulo="TÉCNICAS DEL CURSO" color={GRUPOS.tecnica.color} />
      {FICHAS.map((x) => <Edificio key={x.id} f={x} rel={rel} />)}
      {lineas.map((l) => <Line key={l.id} points={l.pts} color="#ffd166" lineWidth={2} />)}
    </group>
  );
}

// ───────── PMBOK 8 ─────────
export function Pmbok() {
  const sel = useApp((s) => s.sel);
  const setSel = useApp((s) => s.select);
  const setHover = useApp((s) => s.setHover);
  return (
    <group position={[0, 0, 1]}>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[24, 0.4, 17]} />
        <meshStandardMaterial color="#141c2b" roughness={0.9} />
      </mesh>
      {AREAS.map((a, j) => (
        <group key={a} position={[(j - 2) * 4.1 + 0.9, 0.03, -5.3]} rotation-x={-Math.PI / 2}>
          <Label size={0.42} color="#ffd166" maxWidth={3.6}>{a}</Label>
        </group>
      ))}
      {DOMINIOS.map((d, i) => (
        <group key={d.id}>
          <group position={[-11.0, 0.03, -3.5 + i * 1.65]} rotation-x={-Math.PI / 2}>
            <Label size={0.5} color="#9db0c7">{d.nombre}</Label>
          </group>
          {AREAS.map((a, j) => {
            const id = `${d.id}:${j}`;
            const on = sel === id;
            return (
              <mesh
                key={id}
                position={[(j - 2) * 4.1 + 0.9, on ? 0.45 : 0.25, -3.5 + i * 1.65]}
                castShadow
                onClick={(e) => { e.stopPropagation(); if (e.delta <= 6) setSel(id); }}
                onPointerOver={(e) => { e.stopPropagation(); setHover(id); document.body.style.cursor = "pointer"; }}
                onPointerOut={() => { setHover(null); document.body.style.cursor = ""; }}
              >
                <boxGeometry args={[3.8, on ? 0.9 : 0.5, 1.4]} />
                <meshStandardMaterial color={on ? "#ffd166" : "#4a6fa5"} roughness={0.6} emissive={on ? "#ffd166" : "#27406b"} emissiveIntensity={on ? 0.5 : 0.35} />
              </mesh>
            );
          })}
        </group>
      ))}
      {/* Principios al fondo */}
      {PRINCIPIOS.map((p, i) => (
        <group key={p} position={[(i - 2.5) * 3.6, 0, -8.6]}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.45, 0.55, 2.4, 6]} />
            <meshStandardMaterial color="#9b8cf0" roughness={0.5} emissive="#4b3fa0" emissiveIntensity={0.4} />
          </mesh>
          <Billboard position={[0, 3.2, 0]}>
            <Label size={0.34} maxWidth={3.3}>{p}</Label>
          </Billboard>
        </group>
      ))}
      <group position={[0, 0.03, -6.7]} rotation-x={-Math.PI / 2}>
        <Label size={0.5} color="#9b8cf0">6 PRINCIPIOS (según una fuente secundaria)</Label>
      </group>
    </group>
  );
}

// ───────── Metodologías ─────────
export function Metodos({ recomendado }: { recomendado: string | null }) {
  const sel = useApp((s) => s.sel);
  const setSel = useApp((s) => s.select);
  const ESC = 2.1;
  return (
    <group>
      <mesh position={[11.5, -0.2, 0]} receiveShadow>
        <boxGeometry args={[28, 0.4, 18]} />
        <meshStandardMaterial color="#141c2b" roughness={0.9} />
      </mesh>
      <group position={[11.5, 0.03, 8.2]} rotation-x={-Math.PI / 2}>
        <Label size={0.55} color="#9db0c7">TIEMPO →  (lo verde-amarillo brillante es valor entregado)</Label>
      </group>
      {CARRILES.map((c, i) => {
        const z = -6.5 + i * 4.4;
        const on = sel === c.id;
        return (
          <group key={c.id} position={[0, 0, z]}>
            <mesh position={[11.5, 0.01, 0]} rotation-x={-Math.PI / 2}>
              <planeGeometry args={[25, 3.4]} />
              <meshBasicMaterial color={c.color} transparent opacity={on ? 0.2 : 0.07} />
            </mesh>
            <group position={[-2.2, 0.03, 0]} rotation-x={-Math.PI / 2}>
              <Label size={0.5} color={c.color} maxWidth={4}>{c.nombre}</Label>
            </group>
            {c.bloques.map((b, k) => {
              const w = b.dur * ESC;
              return (
                <group key={k} position={[b.t0 * ESC + w / 2 + 0.3, 0, 0]}>
                  <mesh
                    position={[0, 0.6, 0]}
                    castShadow
                    onClick={(e) => { e.stopPropagation(); if (e.delta <= 6) setSel(c.id); }}
                    onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
                    onPointerOut={() => { document.body.style.cursor = ""; }}
                  >
                    <boxGeometry args={[w - 0.1, 1.2, 2.4]} />
                    <meshStandardMaterial color={c.color} roughness={0.5} emissive={c.color} emissiveIntensity={on ? 0.5 : 0.12} />
                  </mesh>
                  {b.valor && (
                    <mesh position={[0, 1.5, 0]}>
                      <octahedronGeometry args={[0.38]} />
                      <meshStandardMaterial color="#ffe36b" emissive="#ffd166" emissiveIntensity={0.9} />
                    </mesh>
                  )}
                  {b.txt && w > 1.2 && (
                    <group position={[0, 1.22, 1.25]} rotation-x={-Math.PI / 2}>
                      <Label size={0.36}>{b.txt}</Label>
                    </group>
                  )}
                </group>
              );
            })}
            {recomendado === c.id && (
              <Billboard position={[11.5, 3.3, 0]}>
                <Label size={0.55} color="#ffd166">★ Recomendado para tus respuestas</Label>
              </Billboard>
            )}
          </group>
        );
      })}
    </group>
  );
}

// ───────── Normas × temas ─────────
const ESTANDARES = FICHAS.filter((f) => f.grupo === "estandar");
const xE = (i: number) => (i - (ESTANDARES.length - 1) / 2) * 2.55;
const xT = (i: number) => (i - (TEMAS.length - 1) / 2) * 4.7;

export function Normas() {
  const sel = useApp((s) => s.sel);
  const select = useApp((s) => s.select);
  const setHover = useApp((s) => s.setHover);
  const enlaces = ESTANDARES.flatMap((f, i) => (COBERTURA[f.id] ?? []).map((t) => ({ f: f.id, t, i, j: TEMAS.indexOf(t) })));
  const activo = (e: { f: string; t: string }) => !sel || sel === e.f || sel === "tema:" + e.t;
  const toca = (id: string) => !sel || sel === id || enlaces.some((e) => activo(e) && e.f === id);
  const tocaT = (t: string) => !sel || sel === "tema:" + t || enlaces.some((e) => activo(e) && e.t === t);
  const eventos = (id: string) => ({
    onClick: (e: { stopPropagation: () => void; delta: number }) => { e.stopPropagation(); if (e.delta <= 6) select(id); },
    onPointerOver: (e: { stopPropagation: () => void }) => { e.stopPropagation(); setHover(id); document.body.style.cursor = "pointer"; },
    onPointerOut: () => { setHover(null); document.body.style.cursor = ""; },
  });
  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[34, 0.4, 18]} />
        <meshStandardMaterial color="#141c2b" roughness={0.9} />
      </mesh>
      {TEMAS.map((t, j) => (
        <group key={t} position={[xT(j), 0, -5.5]}>
          <mesh position={[0, 0.7, 0]} castShadow {...eventos("tema:" + t)}>
            <boxGeometry args={[4.4, 1.4, 1.8]} />
            <meshStandardMaterial color="#f2a65a" transparent opacity={tocaT(t) ? 1 : 0.15} emissive="#f2a65a" emissiveIntensity={sel === "tema:" + t ? 0.6 : 0.1} />
          </mesh>
          <Billboard position={[0, 2.2, 0]}><Label size={0.38} maxWidth={4.2} color={tocaT(t) ? "#f4f7fb" : "#4a5566"}>{t}</Label></Billboard>
        </group>
      ))}
      {ESTANDARES.map((f, i) => (
        <group key={f.id} position={[xE(i), 0, 5.5]}>
          <mesh position={[0, 0.9, 0]} castShadow {...eventos(f.id)}>
            <boxGeometry args={[2.1, 1.8, 2.1]} />
            <meshStandardMaterial color="#6aa7d8" transparent opacity={toca(f.id) ? 1 : 0.15} emissive="#6aa7d8" emissiveIntensity={sel === f.id ? 0.6 : 0.1} />
          </mesh>
          <Billboard position={[0, 2.7, 0]}><Label size={0.3} maxWidth={2.4} color={toca(f.id) ? "#f4f7fb" : "#4a5566"}>{f.nombre}</Label></Billboard>
        </group>
      ))}
      {enlaces.map((e) => (
        <Line
          key={e.f + e.t}
          points={[new THREE.Vector3(xE(e.i), 1.8, 5.5), new THREE.Vector3(xT(e.j), 1.4, -5.5)]}
          color={sel && activo(e) ? "#ffd166" : "#5d6b7e"}
          lineWidth={sel && activo(e) ? 2.5 : 1}
          transparent
          opacity={!sel ? 0.5 : activo(e) ? 1 : 0.08}
        />
      ))}
    </group>
  );
}
