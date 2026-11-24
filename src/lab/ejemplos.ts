// Ejemplos precargados. El cronograma A–L y el interesado/valor ganado salen de los documentos del Grupo 4 (SIGS/docs/gestion).
import type { Tarea } from "./calc.ts";

/** Actividades restantes al 26 oct. 2026 (tabla II de 02_edt_cronograma_costos.md). Plazo: día 33 (entrega 28 nov., 8:00). */
export const CURSO_TAREAS: Tarea[] = [
  { id: "A", nombre: "Validar acta, alcance y EDT", dur: 2, preds: [] },
  { id: "B", nombre: "Presentar el diseño estrella", dur: 5, o: 3, p: 6, preds: [] },
  { id: "C", nombre: "ETL con datos reales", dur: 6, o: 4, p: 10, preds: [{ id: "B" }] },
  { id: "D", nombre: "Consultas finales y EXPLAIN", dur: 5, o: 3, p: 8, preds: [{ id: "C" }] },
  { id: "E", nombre: "Documento técnico BD II", dur: 8, o: 6, p: 12, preds: [{ id: "D" }] },
  { id: "F", nombre: "Riesgos y calidad finalizados", dur: 6, preds: [{ id: "A" }] },
  { id: "G", nombre: "Comunicaciones y reportes", dur: 4, preds: [{ id: "A" }] },
  { id: "H", nombre: "Informe de cierre", dur: 5, preds: [{ id: "F" }, { id: "G" }] },
  { id: "I", nombre: "Preparar la exposición", dur: 4, preds: [{ id: "H" }] },
  { id: "J", nombre: "Exposición final", dur: 2, preds: [{ id: "I" }], inicioMin: 25, limite: 27 },
  { id: "K", nombre: "Revisión por pares", dur: 5, o: 3, p: 7, preds: [{ id: "E", lag: -2 }] },
  { id: "L", nombre: "Ajustes y entrega final", dur: 4, o: 3, p: 6, preds: [{ id: "K" }] },
];
export const CURSO_PLAZO = 33;
export const CURSO_CADENA = ["B", "C", "D", "E", "K", "L"];

/** Un ejemplo chico para empezar de cero. */
export const SIMPLE_TAREAS: Tarea[] = [
  { id: "A", nombre: "Diseñar", dur: 3, preds: [] },
  { id: "B", nombre: "Construir", dur: 5, preds: [{ id: "A" }] },
  { id: "C", nombre: "Documentar", dur: 2, preds: [{ id: "A" }] },
  { id: "D", nombre: "Entregar", dur: 1, preds: [{ id: "B" }, { id: "C" }] },
];

/** Registro de interesados (sesión 3): id, nombre, poder, interés. */
export const INTERESADOS = [
  { id: "STK-01", nombre: "Docentes", poder: 5, interes: 5 },
  { id: "STK-02", nombre: "Equipo del Grupo 4", poder: 4, interes: 5 },
  { id: "STK-03", nombre: "Gestor de plataforma (G8)", poder: 5, interes: 4 },
  { id: "STK-04", nombre: "Ministerio/INE/Estado (G2)", poder: 5, interes: 4 },
  { id: "STK-05", nombre: "Hospitales y red pública", poder: 4, interes: 4 },
  { id: "STK-06", nombre: "Seguro social (G3)", poder: 3, interes: 4 },
  { id: "STK-07", nombre: "Centros de diagnóstico", poder: 3, interes: 5 },
  { id: "STK-08", nombre: "Organismos no lucrativos", poder: 3, interes: 5 },
  { id: "STK-09", nombre: "Aseguradoras (G5)", poder: 3, interes: 3 },
  { id: "STK-10", nombre: "Organismos internacionales", poder: 3, interes: 3 },
  { id: "STK-11", nombre: "Universidades", poder: 2, interes: 3 },
  { id: "STK-12", nombre: "Pacientes", poder: 2, interes: 2 },
];

/** Paquetes de la EDT del curso, para el constructor de EDT. */
export const EDT_EJEMPLO = [
  { cod: "1", nombre: "SISG – Módulo Grupo 4", horas: 0, padre: "" },
  { cod: "1.1", nombre: "Gestión del proyecto", horas: 0, padre: "1" },
  { cod: "1.1.1", nombre: "Acta y alcance", horas: 6, padre: "1.1" },
  { cod: "1.1.2", nombre: "EDT, cronograma y costos", horas: 6, padre: "1.1" },
  { cod: "1.2", nombre: "Datos", horas: 0, padre: "1" },
  { cod: "1.2.1", nombre: "Modelo estrella", horas: 8, padre: "1.2" },
  { cod: "1.2.2", nombre: "ETL", horas: 10, padre: "1.2" },
  { cod: "1.3", nombre: "Cierre", horas: 0, padre: "1" },
  { cod: "1.3.1", nombre: "Exposición final", horas: 10, padre: "1.3" },
];
