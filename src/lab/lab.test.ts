// Prueba: los cálculos reproducen los números publicados en 02_edt_cronograma_costos.md del curso. Correr: npm test
import assert from "node:assert/strict";
import { cpm, pert, valorGanado, normalCdf, cuadrante } from "./calc.ts";
import { CURSO_TAREAS, CURSO_PLAZO, CURSO_CADENA, INTERESADOS } from "./ejemplos.ts";

// Tabla II del curso: id → [ES, EF, LS, LF, holgura]
const TABLA_II: Record<string, number[]> = {
  A: [0, 2, 8, 10, 8], B: [0, 5, 2, 7, 2], C: [5, 11, 7, 13, 2], D: [11, 16, 13, 18, 2], E: [16, 24, 18, 26, 2],
  F: [2, 8, 10, 16, 8], G: [2, 6, 12, 16, 10], H: [8, 13, 16, 21, 8], I: [13, 17, 21, 25, 8], J: [25, 27, 25, 27, 0],
  K: [22, 27, 24, 29, 2], L: [27, 31, 29, 33, 2],
};
const r = cpm(CURSO_TAREAS, CURSO_PLAZO);
assert.equal(r.error, undefined);
for (const f of r.filas) assert.deepEqual([f.es, f.ef, f.ls, f.lf, f.holgura], TABLA_II[f.id], `Actividad ${f.id}`);
assert.equal(r.fin, 31);

// PERT de la cadena B,C,D,E,K,L: esperado 31.8 d, σ 1.91, probabilidad 73 % exacta (74 % con los redondeos del documento)
const cadena = CURSO_TAREAS.filter((t) => CURSO_CADENA.includes(t.id));
const p = pert(cadena, CURSO_PLAZO, -2);
assert.ok(Math.abs(p.mu - 31.83) < 0.05, `mu ${p.mu}`);
assert.ok(Math.abs(p.sigma - 1.91) < 0.02, `sigma ${p.sigma}`);
// Sin redondear sale 73 %; el documento del curso redondea μ=31.8 y σ=1.91 y obtiene 74 %.
assert.equal(Math.round(p.prob * 100), 73);
assert.equal(Math.round(normalCdf((33 - 31.8) / 1.91) * 100), 74);
assert.ok(Math.abs(normalCdf(0) - 0.5) < 1e-6 && Math.abs(normalCdf(1.96) - 0.975) < 1e-3);

// Valor ganado (tabla IV): BAC 168, PV 86.6, EV 110.1, AC = EV (supuesto del curso)
const ev = valorGanado(168, 86.6 / 168, 110.1 / 168, 110.1);
assert.equal(ev.spi.toFixed(2), "1.27");
assert.equal(ev.cpi.toFixed(2), "1.00");
assert.equal(ev.eac.toFixed(0), "168");

// Cuadrantes del registro de interesados (sesión 3): regla «alto = 4 o 5»
const esperado: Record<string, string> = { "STK-01": "Gestionar atentamente", "STK-06": "Mantener informado", "STK-09": "Monitorear" };
for (const i of INTERESADOS) if (esperado[i.id]) assert.equal(cuadrante(i.poder, i.interes), esperado[i.id], i.id);
assert.equal(cuadrante(5, 2), "Mantener satisfecho");

// Errores esperados
assert.ok(cpm([{ id: "X", nombre: "x", dur: 1, preds: [{ id: "Y" }] }]).error);
assert.ok(cpm([{ id: "X", nombre: "x", dur: 1, preds: [{ id: "Y" }] }, { id: "Y", nombre: "y", dur: 1, preds: [{ id: "X" }] }]).error);

console.log("OK: CPM, PERT, valor ganado e interesados coinciden con el curso.");
