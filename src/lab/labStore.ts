import { create } from "zustand";
import type { Tarea } from "./calc.ts";
import { CURSO_CADENA, CURSO_PLAZO, CURSO_TAREAS, EDT_EJEMPLO, INTERESADOS } from "./ejemplos.ts";

export type RiesgoLab = { id: string; nombre: string; prob: 1 | 2 | 3; imp: 1 | 2 | 3 };
export type EdtFila = { cod: string; nombre: string; horas: number; padre: string };
export type Tarjeta = { id: number; txt: string; col: 0 | 1 | 2 };
export type Interesado = { id: string; nombre: string; poder: number; interes: number };

type L = {
  tareas: Tarea[];
  plazo: number;
  cadena: string[];
  ev: { bac: number; plan: number; real: number; ac: number };
  riesgos: RiesgoLab[];
  interesados: Interesado[];
  edt: EdtFila[];
  scrum: { puntos: number; dias: number; hechos: number[] };
  kanban: { wip: number; tarjetas: Tarjeta[]; sig: number };
  set: <K extends keyof Omit<L, "set">>(k: K, v: L[K]) => void;
};

export const useLab = create<L>((set) => ({
  tareas: CURSO_TAREAS,
  plazo: CURSO_PLAZO,
  cadena: CURSO_CADENA,
  ev: { bac: 168, plan: 86.6 / 168, real: 110.1 / 168, ac: 110.1 },
  riesgos: [
    { id: "R1", nombre: "Atraso del ETL", prob: 3, imp: 3 },
    { id: "R2", nombre: "Datos sensibles expuestos", prob: 1, imp: 3 },
    { id: "R3", nombre: "Sobrecarga de un integrante", prob: 2, imp: 3 },
    { id: "R4", nombre: "Equipo sin parche", prob: 1, imp: 2 },
    { id: "R5", nombre: "Datos poco realistas", prob: 2, imp: 1 },
  ],
  interesados: INTERESADOS.map((i) => ({ ...i })),
  edt: EDT_EJEMPLO.map((r) => ({ ...r })),
  scrum: { puntos: 40, dias: 10, hechos: [3, 5, 2, 0, 6, 4, 3, 5, 4, 5] },
  kanban: {
    wip: 3,
    sig: 8,
    tarjetas: [
      { id: 1, txt: "Diseño del modelo", col: 2 },
      { id: 2, txt: "ETL", col: 1 },
      { id: 3, txt: "Consultas", col: 1 },
      { id: 4, txt: "Pruebas", col: 1 },
      { id: 5, txt: "Documento", col: 0 },
      { id: 6, txt: "Exposición", col: 0 },
      { id: 7, txt: "Revisión", col: 0 },
    ],
  },
  set: (k, v) => set({ [k]: v } as Partial<L>),
}));
