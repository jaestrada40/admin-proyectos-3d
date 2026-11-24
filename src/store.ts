import { create } from "zustand";

export type View = "mapa" | "pmbok" | "metodos" | "normas" | "lab" | "estudio";
export type LabId = "cpm" | "ev" | "riesgos" | "interesados" | "edt" | "scrum" | "kanban";

type S = {
  view: View;
  lab: LabId;
  sel: string | null; // ficha, celda, carril, tema o riesgo seleccionado
  hover: string | null;
  home: number;
  reco: string | null; // enfoque recomendado por el cuestionario de metodologías
  setReco: (r: string | null) => void;
  setView: (v: View) => void;
  setLab: (l: LabId) => void;
  select: (id: string | null) => void;
  setHover: (id: string | null) => void;
  goHome: () => void;
  /** Abre una ficha en el mapa (para saltar entre fichas relacionadas desde cualquier vista). */
  abrirFicha: (id: string) => void;
};

export const useApp = create<S>((set) => ({
  view: "mapa",
  lab: "cpm",
  sel: null,
  hover: null,
  home: 0,
  reco: null,
  setReco: (reco) => set({ reco }),
  setView: (view) => set({ view, sel: null, hover: null }),
  setLab: (lab) => set({ lab, sel: null, hover: null }),
  select: (sel) => set({ sel }),
  setHover: (hover) => set({ hover }),
  goHome: () => set((s) => ({ home: s.home + 1, sel: null })),
  abrirFicha: (id) => set({ view: "mapa", sel: id, hover: null }),
}));
