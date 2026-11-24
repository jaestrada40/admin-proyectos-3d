// Datos de las vistas: PMBOK 8, metodologías, normas y estudio.
import type { Verif } from "./fichas.ts";

// ───────── PMBOK 8 ─────────
export const AREAS = ["Inicio", "Planificación", "Ejecución", "Monitoreo y control", "Cierre"];

export const DOMINIOS: { id: string; nombre: string; que: string; celdas: string[] }[] = [
  { id: "gob", nombre: "Gobernanza", que: "Autoridad de decisión, supervisión, cumplimiento y alineación con las políticas de la organización.",
    celdas: ["Acta de constitución: autoriza el proyecto y da autoridad al director.", "Criterios de decisión, plan de calidad y estándares a cumplir (formato IEEE, declaración de IA).", "Revisiones por pares y auditoría de lo que se hace.", "Reporte de estado semanal y control de cambios.", "Aceptación formal y lecciones aprendidas."] },
  { id: "alc", nombre: "Alcance", que: "Límites del proyecto, requisitos, EDT y expectativas de calidad.",
    celdas: ["Alcance de alto nivel y exclusiones en el acta.", "EDT, diccionario de la EDT, historias de usuario y criterios de aceptación.", "Construir los entregables según la EDT.", "Control de cambios de alcance (riesgo de «crecimiento del alcance»).", "Validación y aceptación de entregables."] },
  { id: "cro", nombre: "Cronograma", que: "Actividades, secuencia, duraciones y control del calendario.",
    celdas: ["Hitos y cronograma preliminar del acta.", "Secuenciación (PDM), ruta crítica (CPM) y estimación PERT.", "Trabajar por sprints o por fases según el calendario.", "Seguir el SPI, la ruta crítica y la holgura.", "Comparar cronograma real contra el plan."] },
  { id: "fin", nombre: "Finanzas", que: "Presupuesto, control de costos y decisiones de inversión.",
    celdas: ["Presupuesto estimado en el acta.", "Presupuesto base (BAC) y reservas de contingencia y de gestión.", "Registrar el costo real (horas trabajadas).", "Valor ganado: CPI, EAC y proyecciones.", "Costo final y lecciones sobre estimación."] },
  { id: "int", nombre: "Interesados", que: "Identificación, participación y comunicación con quienes afectan o son afectados.",
    celdas: ["Registro de interesados (ID, tipo, expectativa, poder e interés).", "Matriz poder/interés y plan de comunicaciones.", "Reuniones y reportes según el plan.", "Revisar el compromiso y las expectativas.", "Entrega final y cierre de comunicaciones."] },
  { id: "rec", nombre: "Recursos", que: "Personas, materiales, herramientas e instalaciones.",
    celdas: ["Roles y autoridad del director del proyecto.", "Asignar responsables por paquete de trabajo y por rol.", "El equipo hace el trabajo; revisión por pares.", "Registrar horas reales; vigilar sobrecarga.", "Liberar al equipo y evaluar el desempeño."] },
  { id: "rie", nombre: "Riesgo", que: "Amenazas, oportunidades e incertidumbre.",
    celdas: ["Riesgos y supuestos iniciales del acta.", "RBS, matriz de probabilidad × impacto, reservas y respuestas.", "Aplicar las respuestas planificadas.", "Revisar la matriz cada semana y al cerrar cada sprint.", "Los riesgos ocurridos pasan a las lecciones aprendidas."] },
];

export const PRINCIPIOS = [
  "Adoptar una visión holística", "Centrarse en el valor", "Incorporar la calidad",
  "Ser un líder responsable", "Integrar la sostenibilidad", "Construir una cultura empoderada",
];

export const EVOLUCION: { ed: string; texto: string }[] = [
  { ed: "PMBOK 6 (2017)", texto: "Organizado por procesos: 5 grupos de procesos × 10 áreas de conocimiento = 49 procesos, cada uno con entradas, herramientas y salidas." },
  { ed: "PMBOK 7 (2021)", texto: "Pasa a principios y dominios: 12 principios y 8 dominios de desempeño; los procesos salen de la guía principal." },
  { ed: "PMBOK 8 (2025)", texto: "6 principios, 7 dominios de desempeño y 5 áreas de enfoque (los antiguos grupos de procesos), con unos 40 procesos adaptables. Las áreas de conocimiento dejan de ser la estructura." },
];

// ───────── Metodologías ─────────
export type Bloque = { t0: number; dur: number; txt: string; valor?: boolean };
export const CARRILES: { id: string; nombre: string; ficha: string; color: string; bloques: Bloque[]; lectura: string }[] = [
  { id: "predictivo", nombre: "Predictivo (cascada)", ficha: "predictivo", color: "#6aa7d8",
    bloques: [{ t0: 0, dur: 2, txt: "Requisitos" }, { t0: 2, dur: 2, txt: "Diseño" }, { t0: 4, dur: 4, txt: "Construcción" }, { t0: 8, dur: 2, txt: "Pruebas" }, { t0: 10, dur: 1, txt: "Entrega", valor: true }],
    lectura: "Todo el valor llega al final. Si un requisito estaba mal, se descubre en la entrega." },
  { id: "scrum", nombre: "Scrum", ficha: "scrum", color: "#9b8cf0",
    bloques: [1, 2, 3, 4, 5, 6].map((n) => ({ t0: (n - 1) * 11 / 6, dur: 11 / 6 - 0.15, txt: `Sprint ${n}`, valor: true })),
    lectura: "Cada Sprint termina con un incremento que cumple la Definition of Done: el cliente ve valor cada pocas semanas y se ajusta el rumbo." },
  { id: "kanban", nombre: "Kanban", ficha: "kanban", color: "#4fc3a1",
    bloques: Array.from({ length: 11 }, (_, i) => ({ t0: i, dur: 0.8, txt: "", valor: i > 1 })),
    lectura: "Sin iteraciones fijas: los ítems fluyen y se entregan cuando terminan. Se controla cuánto trabajo hay en curso." },
  { id: "hibrido", nombre: "Híbrido (como SISG)", ficha: "hibrido", color: "#f2a65a",
    bloques: [{ t0: 0, dur: 1.5, txt: "Fase 0" }, ...[1, 2, 3, 4, 5].map((n) => ({ t0: 1.5 + (n - 1) * 1.9, dur: 1.75, txt: `Sprint ${n}`, valor: true }))],
    lectura: "Una fase inicial predictiva fija alcance y fechas; luego sprints con meta y criterio de terminado. Hay hitos entre sprints." },
];

export type Pregunta = { id: string; txt: string; pesos: Record<string, number> };
/** Orientación didáctica, no una norma: cada respuesta «sí» suma puntos a los enfoques que suelen encajar mejor. */
export const PREGUNTAS: Pregunta[] = [
  { id: "estables", txt: "¿Los requisitos están claros y es poco probable que cambien?", pesos: { predictivo: 2, hibrido: 1 } },
  { id: "feedback", txt: "¿Hay alguien del lado del cliente que pueda dar retroalimentación cada pocas semanas?", pesos: { scrum: 2, hibrido: 1, kanban: 1 } },
  { id: "fecha", txt: "¿Hay una fecha o un presupuesto fijos por contrato o calendario?", pesos: { predictivo: 1, hibrido: 2 } },
  { id: "flujo", txt: "¿El trabajo llega de forma continua e impredecible (soporte, mantenimiento)?", pesos: { kanban: 3 } },
  { id: "valor", txt: "¿Conviene entregar partes utilizables antes de terminar todo?", pesos: { scrum: 2, hibrido: 2, kanban: 1 } },
  { id: "regulado", txt: "¿Hay regulación o aprobaciones formales que exigen documentar el plan al inicio?", pesos: { predictivo: 2, hibrido: 1 } },
];

// ───────── Normas × temas ─────────
export const TEMAS = ["Dirección general", "Riesgos", "Calidad", "Entrega ágil", "Seguridad de la información", "Documentación del curso"];
/** Qué tema trata cada documento. Solo se marca lo respaldado por una fuente leída o por el curso. */
export const COBERTURA: Record<string, string[]> = {
  pmbok8: ["Dirección general", "Riesgos", "Calidad", "Entrega ágil"],
  iso21500: ["Dirección general"],
  iso21502: ["Dirección general", "Riesgos", "Calidad"],
  prince2: ["Dirección general", "Riesgos", "Calidad"],
  scrum: ["Entrega ágil"],
  kanban: ["Entrega ágil"],
  manifiesto: ["Entrega ágil"],
  xp: ["Entrega ágil"],
  iso31000: ["Riesgos"],
  nist80030: ["Riesgos", "Seguridad de la información"],
  iso25010: ["Calidad", "Seguridad de la información"],
  ieee: ["Documentación del curso"],
  declia: ["Documentación del curso"],
  watt: ["Dirección general", "Riesgos"],
};

// ───────── Estudio ─────────
export type Quiz = { q: string; opciones: string[]; ok: number; porque: string; ficha: string; verif: Verif };
export const QUIZ: Quiz[] = [
  { q: "¿Cuántos dominios de desempeño tiene el PMBOK 8?", opciones: ["5", "7", "8", "10"], ok: 1, porque: "Son 7: Gobernanza, Alcance, Cronograma, Finanzas, Interesados, Recursos y Riesgo. La 7.ª ed. tenía 8.", ficha: "pmbok8", verif: "secundaria" },
  { q: "¿Cómo se llaman en el PMBOK 8 los antiguos «grupos de procesos»?", opciones: ["Dominios de desempeño", "Áreas de enfoque", "Áreas de conocimiento", "Principios"], ok: 1, porque: "Las cinco fases (Inicio, Planificación, Ejecución, Monitoreo y control, Cierre) pasan a llamarse áreas de enfoque.", ficha: "pmbok8", verif: "secundaria" },
  { q: "En el PMBOK 6 había…", opciones: ["12 principios y 8 dominios", "5 grupos de procesos, 10 áreas de conocimiento y 49 procesos", "7 dominios y 6 principios", "3 fases y 20 procesos"], ok: 1, porque: "El PMBOK 6 se organizaba por procesos: 5 grupos × 10 áreas de conocimiento = 49 procesos.", ficha: "pmbok8", verif: "secundaria" },
  { q: "Según el curso, ¿qué práctica de ISO 21502 corresponde a la gestión de riesgos?", opciones: ["7.2", "7.8", "7.11", "7.18"], ok: 1, porque: "El curso cita ISO 21502 7.8 para riesgos y 7.11 para calidad; 7.18 trata las lecciones aprendidas.", ficha: "iso21502", verif: "curso" },
  { q: "¿Qué cubre ISO 21502:2020?", opciones: ["Proyectos, programas y portafolios", "Solo la dirección de proyectos", "Solo gestión de riesgos", "Calidad del software"], ok: 1, porque: "Es una guía de dirección de proyectos y no trata programas ni portafolios.", ficha: "iso21502", verif: "secundaria" },
  { q: "¿Cuántos eventos tiene Scrum (Guía 2020)?", opciones: ["3", "4", "5", "6"], ok: 2, porque: "Sprint, Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective.", ficha: "scrum", verif: "oficial" },
  { q: "¿Cuál es el compromiso del Incremento en Scrum?", opciones: ["Product Goal", "Sprint Goal", "Definition of Done", "Velocidad"], ok: 2, porque: "Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Incremento → Definition of Done.", ficha: "scrum", verif: "oficial" },
  { q: "¿Cuánto dura como máximo la Sprint Retrospective en un Sprint de un mes?", opciones: ["1 hora", "3 horas", "4 horas", "8 horas"], ok: 1, porque: "Retrospective: hasta 3 h. Review: hasta 4 h. Planning: hasta 8 h. Daily: 15 minutos.", ficha: "scrum", verif: "oficial" },
  { q: "¿Cuáles son las cuatro métricas de flujo de la Guía Kanban?", opciones: ["WIP, throughput, edad del ítem y tiempo de ciclo", "Velocidad, burn-down, burn-up y SPI", "Costo, tiempo, alcance y calidad", "Lead time, MTTR, MTBF y uptime"], ok: 0, porque: "La guía exige WIP, throughput, edad del ítem de trabajo y tiempo de ciclo.", ficha: "kanban", verif: "oficial" },
  { q: "¿Cuál es el primer valor del Manifiesto Ágil?", opciones: ["Software funcionando sobre documentación exhaustiva", "Individuos e interacciones sobre procesos y herramientas", "Responder al cambio sobre seguir un plan", "Colaboración con el cliente sobre negociación contractual"], ok: 1, porque: "Se enuncian como pares: se valora lo primero más, sin descartar lo segundo.", ficha: "manifiesto", verif: "oficial" },
  { q: "La «regla del 100 %» de la EDT significa que…", opciones: ["Todo paquete debe llevar 100 % de avance", "Los hijos suman exactamente el alcance del padre", "El proyecto no puede tener reservas", "Hay que tener 100 paquetes"], ok: 1, porque: "No debe faltar ni sobrar trabajo al descomponer.", ficha: "edt", verif: "curso" },
  { q: "En el método de la ruta crítica, la holgura de una actividad es…", opciones: ["EF − ES", "LS − ES", "LF + EF", "Duración / 2"], ok: 1, porque: "Holgura = inicio tardío − inicio temprano (equivale a LF − EF).", ficha: "cpm", verif: "curso" },
  { q: "Una actividad con holgura 0 se llama…", opciones: ["Hito", "Crítica", "Paralela", "Opcional"], ok: 1, porque: "Si se atrasa, atrasa la entrega del proyecto.", ficha: "cpm", verif: "curso" },
  { q: "Con O=3, M=5 y P=6, ¿cuál es la duración esperada PERT?", opciones: ["4.67", "4.83", "5.00", "5.33"], ok: 1, porque: "(3 + 4×5 + 6) / 6 = 29 / 6 ≈ 4.83. La desviación es (6 − 3) / 6 = 0.5.", ficha: "pert", verif: "curso" },
  { q: "Si SPI = 1.27, el proyecto va…", opciones: ["Atrasado en calendario", "Adelantado respecto del plan", "Sobre el presupuesto", "Terminado"], ok: 1, porque: "SPI = EV/PV mayor que 1: se ha ganado más de lo planificado a la fecha.", ficha: "valorganado", verif: "curso" },
  { q: "¿Qué fórmula da la estimación al terminar si el desempeño de costo continúa?", opciones: ["EAC = BAC / CPI", "EAC = EV − AC", "EAC = PV / EV", "EAC = BAC × SPI"], ok: 0, porque: "EAC = BAC / CPI. Si CPI = 1, el proyecto termina en el presupuesto.", ficha: "valorganado", verif: "curso" },
  { q: "En el curso, ¿qué significa «alto» en poder e interés?", opciones: ["3, 4 o 5", "4 o 5", "Solo 5", "Más de 2"], ok: 1, porque: "Regla del curso: alto = 4 o 5, en una escala de 1 a 5.", ficha: "interesados", verif: "curso" },
  { q: "Un interesado con alto poder y bajo interés debe…", opciones: ["Gestionarse atentamente", "Mantenerse satisfecho", "Mantenerse informado", "Monitorearse"], ok: 1, porque: "Alto poder + bajo interés → mantener satisfecho.", ficha: "interesados", verif: "curso" },
  { q: "¿Qué cubre la reserva de contingencia?", opciones: ["Imprevistos no identificados", "Riesgos identificados", "El sueldo del equipo", "Cambios de alcance aprobados"], ok: 1, porque: "La de gestión cubre imprevistos no identificados; la de contingencia, los riesgos identificados.", ficha: "riesgos", verif: "curso" },
  { q: "¿Cuáles son los cuatro pasos del ciclo de riesgos que sigue el curso?", opciones: ["Preparar, conducir, comunicar y mantener", "Identificar, medir, mitigar y cerrar", "Planear, hacer, verificar y actuar", "Iniciar, planificar, ejecutar y cerrar"], ok: 0, porque: "Es el ciclo común a Watt, ISO 21502, PMBOK 8 y NIST SP 800-30.", ficha: "nist80030", verif: "curso" },
  { q: "«Severidad no es riesgo» quiere decir que…", opciones: ["Los riesgos graves no existen", "Una vulnerabilidad muy grave puede dejar un riesgo residual bajo si ya está corregida", "El riesgo siempre es menor que la severidad", "No se deben valorar vulnerabilidades"], ok: 1, porque: "El riesgo depende de la probabilidad y del contexto, no solo de qué tan grave sea el fallo.", ficha: "nist80030", verif: "curso" },
  { q: "En el curso, ¿cómo se define la calidad?", opciones: ["Según la opinión del equipo", "Contra requisitos documentados y medibles", "Por el costo del producto", "Por el número de pruebas"], ok: 1, porque: "Se planifica, asegura y controla contra requisitos escritos, con mínimo y meta.", ficha: "calidad", verif: "curso" },
  { q: "Si una entrega usó IA y no la declaró, la nota máxima es…", opciones: ["100 %", "80 %", "60 %", "0 %"], ok: 2, porque: "Estándar del curso: sin declaración, máximo 60 % de la puntuación.", ficha: "declia", verif: "curso" },
  { q: "¿Qué caracteriza al enfoque híbrido de SISG?", opciones: ["Solo sprints, sin plan inicial", "Fase 0 predictiva y ejecución ágil por sprints", "Solo cascada", "Solo Kanban"], ok: 1, porque: "Fase 0 para fijar alcance y cronograma de hitos; luego sprints con meta y Definition of Done.", ficha: "hibrido", verif: "curso" },
];

export const GLOSARIO: { t: string; d: string }[] = [
  { t: "BAC", d: "Presupuesto total del proyecto (Budget At Completion)." },
  { t: "PV", d: "Valor planificado: lo que debería llevar gastado/hecho a la fecha." },
  { t: "EV", d: "Valor ganado: presupuesto del trabajo realmente terminado." },
  { t: "AC", d: "Costo real incurrido a la fecha." },
  { t: "SPI", d: "Índice de desempeño del cronograma = EV / PV." },
  { t: "CPI", d: "Índice de desempeño del costo = EV / AC." },
  { t: "EAC", d: "Estimación al terminar. Con desempeño de costo constante: BAC / CPI." },
  { t: "EDT / WBS", d: "Estructura de Desglose del Trabajo: descomposición jerárquica del alcance." },
  { t: "Paquete de trabajo", d: "Nivel más bajo de la EDT; se estima y se asigna." },
  { t: "PDM", d: "Método de Diagramación por Precedencia: actividades como nodos y dependencias como flechas." },
  { t: "CPM", d: "Método de la ruta crítica: calcula fechas tempranas y tardías y la holgura." },
  { t: "Holgura", d: "Cuánto puede atrasarse una actividad sin atrasar el fin (LS − ES)." },
  { t: "Ruta crítica", d: "Secuencia de actividades con menor holgura; determina la duración del proyecto." },
  { t: "PERT", d: "Estimación con tres valores (optimista, más probable, pesimista)." },
  { t: "RBS", d: "Estructura de desglose de riesgos: categorías para identificarlos." },
  { t: "Reserva de contingencia", d: "Tiempo o dinero para riesgos identificados." },
  { t: "Reserva de gestión", d: "Tiempo o dinero para imprevistos no identificados." },
  { t: "Sprint Goal", d: "Objetivo único del Sprint; compromiso del Sprint Backlog." },
  { t: "Definition of Done", d: "Criterio que debe cumplir un ítem para considerarse terminado; compromiso del Incremento." },
  { t: "Product Goal", d: "Objetivo a largo plazo del producto; compromiso del Product Backlog." },
  { t: "WIP", d: "Trabajo en curso: cantidad de ítems empezados y no terminados." },
  { t: "Throughput", d: "Cantidad de ítems terminados por unidad de tiempo." },
  { t: "Tiempo de ciclo", d: "Tiempo desde que un ítem empieza hasta que termina." },
  { t: "Interesado", d: "Persona o grupo que afecta al proyecto o es afectado por él." },
  { t: "Hito", d: "Punto significativo del cronograma, sin duración." },
  { t: "Supuesto", d: "Algo que se da por cierto para planificar, sin haberlo verificado." },
  { t: "Línea base", d: "Versión aprobada del alcance, cronograma o costo contra la que se mide." },
  { t: "Lecciones aprendidas", d: "Conocimiento sobre qué funcionó y qué no, registrado para el futuro." },
];
