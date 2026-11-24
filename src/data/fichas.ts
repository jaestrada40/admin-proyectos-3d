// Contenido de las fichas. Cada ficha declara qué tan verificado está su dato:
//  curso      = sale de los documentos y sesiones del curso (SIGS/docs/gestion)
//  oficial    = leído en la fuente oficial durante esta sesión
//  secundaria = leído en sitios de terceros (blogs, capacitación, Wikipedia): contrastar con la fuente
//  general    = conocimiento general del campo, no verificado en esta sesión: contrastar
// Las explicaciones están escritas con palabras propias; no se copia texto de normas con derechos de autor.

export type Verif = "curso" | "oficial" | "secundaria" | "general";
export type Grupo = "estandar" | "metodo" | "tecnica";

export type Ficha = {
  id: string;
  grupo: Grupo;
  nombre: string;
  corto: string; // una línea
  que: string;
  paraQue: string;
  cuando: string;
  puntos: string[];
  usoCurso?: string; // cómo lo aplicó el Grupo 4 en SISG
  rel: string[]; // ids relacionados
  fuente: string;
  verif: Verif;
  nota?: string; // advertencia sobre lo no verificado
};

export const VERIF: Record<Verif, { etiqueta: string; color: string; ayuda: string }> = {
  curso: { etiqueta: "Del curso", color: "#4fc3a1", ayuda: "Sale de los documentos y sesiones del curso." },
  oficial: { etiqueta: "Fuente oficial", color: "#6aa7d8", ayuda: "Leído en la fuente oficial durante esta sesión." },
  secundaria: { etiqueta: "Fuente secundaria", color: "#f2a65a", ayuda: "Leído en sitios de terceros: contrastar con la fuente." },
  general: { etiqueta: "Por contrastar", color: "#ef6f8e", ayuda: "Conocimiento general del campo, sin verificar en esta sesión." },
};

export const GRUPOS: Record<Grupo, { nombre: string; color: string }> = {
  estandar: { nombre: "Estándares y guías", color: "#6aa7d8" },
  metodo: { nombre: "Metodologías", color: "#9b8cf0" },
  tecnica: { nombre: "Técnicas del curso", color: "#4fc3a1" },
};

export const FICHAS: Ficha[] = [
  // ───────── Estándares y guías ─────────
  {
    id: "pmbok8", grupo: "estandar", nombre: "Guía del PMBOK, 8.ª edición", corto: "Fundamentos de PMI: 6 principios, 7 dominios, 5 áreas de enfoque",
    que: "Guía del Project Management Institute (PMI) con los fundamentos de la dirección de proyectos. La 8.ª edición (nov. 2025) se organiza en principios, dominios de desempeño y áreas de enfoque, con unos 40 procesos que se pueden adaptar.",
    paraQue: "Dar un lenguaje y un marco común para dirigir cualquier proyecto, sea predictivo, ágil o híbrido.",
    cuando: "Siempre que se necesite un marco general de referencia; es la base del curso.",
    puntos: [
      "6 principios (según una fuente; otras difieren): visión holística, centrarse en el valor, incorporar calidad, ser un líder responsable, integrar la sostenibilidad y construir una cultura empoderada.",
      "7 dominios de desempeño: Gobernanza, Alcance, Cronograma, Finanzas, Interesados, Recursos y Riesgo.",
      "5 áreas de enfoque (los antiguos grupos de procesos): Inicio, Planificación, Ejecución, Monitoreo y control, y Cierre.",
      "Frente a la 7.ª ed. (12 principios, 8 dominios) y a la 6.ª (10 áreas de conocimiento, 49 procesos).",
    ],
    usoCurso: "El Grupo 4 cita PMBOK 8: riesgos (sec. 2.7) y la calidad como principio presente en los siete dominios.",
    rel: ["iso21502", "prince2", "riesgos", "calidad"],
    fuente: "4pmti.com, pmtycoon.app y pmnotebooks.com (ninguna es PMI); el curso cita la guía en sus referencias.",
    verif: "secundaria",
    nota: "Los nombres de los 6 principios solo aparecen con exactitud en una fuente y las demás difieren. Contrastar con la guía de PMI.",
  },
  {
    id: "iso21500", grupo: "estandar", nombre: "ISO 21500", corto: "Primera guía ISO de dirección de proyectos (2012)",
    que: "Guía de ISO sobre dirección de proyectos publicada por primera vez en 2012. Es orientación, no una norma para certificar.",
    paraQue: "Ofrecer conceptos y buenas prácticas internacionales de dirección de proyectos.",
    cuando: "Como referencia histórica o conceptual; para prácticas actuales se usa ISO 21502.",
    puntos: [
      "Es una guía: no se certifica a una organización con ella.",
      "Según Wikipedia, ISO 21500:2021 se retituló «Project, programme and portfolio management — Context and concepts»; la página es confusa en este punto.",
    ],
    rel: ["iso21502", "pmbok8"],
    fuente: "Wikipedia, «ISO 21500».",
    verif: "secundaria",
    nota: "El estado exacto (vigente o reemplazada) y el título de cada edición se deben confirmar en el catálogo de ISO.",
  },
  {
    id: "iso21502", grupo: "estandar", nombre: "ISO 21502:2020", corto: "Guía de prácticas para dirigir proyectos",
    que: "Guía de ISO sobre dirección de proyectos. Su edición de 2020 cambió el enfoque: pasó de describir procesos a describir prácticas, y dejó los procesos en un anexo informativo. No trata programas ni portafolios.",
    paraQue: "Describir de forma general las prácticas que suelen dar buenos resultados al dirigir un proyecto.",
    cuando: "Como referencia internacional para planificar, controlar y mejorar la gestión de un proyecto.",
    puntos: [
      "Estructura: cláusula 4 conceptos, 5 requisitos previos para formalizar la dirección de proyectos, 6 prácticas integradas, 7 prácticas de gestión de un proyecto y anexo A (procesos).",
      "La cláusula 7 incluye planificación, beneficios, alcance, recursos y, al final (7.18), lecciones aprendidas.",
      "El curso la usa para riesgos (7.8) y calidad (7.11: planificar 7.11.2, asegurar 7.11.3 y controlar 7.11.4).",
    ],
    usoCurso: "El plan de calidad de SISG se organiza con las prácticas 7.11.2 a 7.11.4.",
    rel: ["pmbok8", "iso21500", "riesgos", "calidad", "cierre"],
    fuente: "Sitios de AFNOR, ISO/TC 258 y ANSI (extractos); numeración 7.8 y 7.11 según el curso.",
    verif: "secundaria",
    nota: "No se pudo leer el índice completo de la cláusula 7; los títulos de 7.1 a 7.17 no se verificaron salvo 7.8 y 7.11 (del curso).",
  },
  {
    id: "prince2", grupo: "estandar", nombre: "PRINCE2, 7.ª edición", corto: "Método por etapas con control por excepción",
    que: "Método de dirección de proyectos (PeopleCert, 2023). La 7.ª edición integra cinco elementos: principios, prácticas, procesos, personas y contexto del proyecto.",
    paraQue: "Dirigir proyectos con roles claros, justificación de negocio continua y control por etapas.",
    cuando: "Proyectos que requieren gobierno formal y puntos de decisión claros (muy usado en el sector público y en el Reino Unido).",
    puntos: [
      "7 prácticas (antes «temas»), según una fuente: caso de negocio, organización, calidad, planes, riesgo, incidencias y progreso.",
      "La 7.ª ed. agrega un capítulo de personas y añade la sostenibilidad como un objetivo de desempeño más.",
      "7 principios y 7 procesos (por contrastar): justificación continua, aprender de la experiencia, definir roles, gestionar por etapas, gestionar por excepción, enfocarse en productos y adaptar al proyecto; y los procesos desde «Preparar el proyecto» hasta «Cerrar el proyecto».",
    ],
    rel: ["pmbok8", "iso21502"],
    fuente: "PeopleCert, Learning Tree y Knowledge Train (artículos); la lista de principios y procesos no se verificó en fuente.",
    verif: "secundaria",
    nota: "Solo se confirmaron las 7 prácticas (una fuente) y dos nombres de principios. La lista completa de principios y procesos es conocimiento general.",
  },
  {
    id: "iso31000", grupo: "estandar", nombre: "ISO 31000:2018", corto: "Directrices generales de gestión del riesgo",
    que: "Directrices de ISO para gestionar el riesgo en cualquier organización. La edición 2018 es la vigente y fue confirmada en 2023.",
    paraQue: "Dar principios, un marco y un proceso comunes para gestionar riesgos de todo tipo.",
    cuando: "Cuando se quiere un enfoque de riesgos reutilizable más allá de un proyecto concreto.",
    puntos: [
      "El proceso incluye: comunicar y consultar, establecer el contexto, identificar, analizar, evaluar, tratar y hacer seguimiento y revisión del riesgo.",
      "Se estructura en principios, marco y proceso (por contrastar).",
    ],
    rel: ["riesgos", "nist80030", "pmbok8"],
    fuente: "Wikipedia, «ISO 31000» (la página de ISO no estuvo accesible).",
    verif: "secundaria",
  },
  {
    id: "nist80030", grupo: "estandar", nombre: "NIST SP 800-30 Rev. 1", corto: "Guía para evaluar riesgos de seguridad de la información",
    que: "Publicación del Instituto Nacional de Estándares y Tecnología de EE. UU. (NIST), de septiembre de 2012, titulada «Guide for Conducting Risk Assessments». Reemplaza a la versión de 2002.",
    paraQue: "Evaluar riesgos de seguridad con un método que otra persona pueda repetir y llegar al mismo resultado.",
    cuando: "Cuando el proyecto maneja información sensible (por ejemplo, datos de salud).",
    puntos: [
      "Ciclo de cuatro pasos: preparar, conducir, comunicar y mantener la evaluación.",
      "Modelo de riesgo: fuente de amenaza → evento de amenaza → vulnerabilidad → impacto adverso, con su condición predisponente.",
      "Buena práctica: explicar el porqué de cada valor de probabilidad e impacto.",
      "Severidad no es riesgo: una vulnerabilidad muy grave puede dejar riesgo bajo si el equipo ya está corregido.",
    ],
    usoCurso: "Los riesgos de seguridad R12 a R14 de SISG se describen con este modelo.",
    rel: ["iso31000", "riesgos"],
    fuente: "csrc.nist.gov (título, fecha y reemplazo); los cuatro pasos y el modelo, según los documentos del curso.",
    verif: "oficial",
  },
  {
    id: "iso25010", grupo: "estandar", nombre: "ISO/IEC 25010", corto: "Modelo de calidad del producto de software",
    que: "Norma que define un modelo de calidad para sistemas y software. Reemplazó a la ISO/IEC 9126 en 2011. El curso usa la edición 2023.",
    paraQue: "Tener un vocabulario común para decir qué significa «calidad» de un producto y poder medirla.",
    cuando: "Al definir requisitos de calidad medibles de un sistema.",
    puntos: [
      "Edición 2011: 8 características (adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad).",
      "La edición 2023 actualiza el modelo; su lista exacta no se verificó.",
      "SISG evaluó cinco: adecuación funcional, fiabilidad, seguridad, usabilidad y eficiencia de desempeño.",
    ],
    usoCurso: "La especificación de calidad de SISG (tabla de qué, unidad, cómo, mínimo y meta) se apoya en estas características.",
    rel: ["calidad", "pmbok8"],
    fuente: "Wikipedia (edición 2011) y documentos del curso (edición 2023).",
    verif: "secundaria",
    nota: "Confirmar en la norma la lista de características de la edición 2023.",
  },
  {
    id: "ieee", grupo: "estandar", nombre: "Formato IEEE de entregables", corto: "Cómo se presentan los documentos del curso",
    que: "Formato que exige el curso para los documentos: tamaño carta, Times New Roman, dos columnas y citas numeradas entre corchetes [1].",
    paraQue: "Que todos los entregables se vean y se citen igual, y sean fáciles de revisar.",
    cuando: "En cada entrega escrita del curso, con carátula.",
    puntos: ["Carátula, texto a dos columnas y referencias numeradas.", "Va acompañado del apéndice de declaración de uso de IA."],
    rel: ["declia"],
    fuente: "Documentos del curso (acta y lista de verificación de entrega).",
    verif: "curso",
  },
  {
    id: "declia", grupo: "estandar", nombre: "Estándar de declaración de uso de IA", corto: "Sin declarar la IA, la nota máxima es 60 %",
    que: "Regla del curso: todo uso de inteligencia artificial en una entrega debe declararse en un apéndice. Si no se declara, la entrega obtiene como máximo el 60 % de la puntuación.",
    paraQue: "Dar transparencia sobre qué hizo una herramienta y qué hizo el equipo.",
    cuando: "En toda entrega que use IA; si no se usó, se escribe «No se utilizó IA en este documento».",
    puntos: ["Campos: herramienta, prompt, propósito, secciones afectadas y nivel de modificación.", "El nivel de modificación es lo que el equipo reescribió o validó por su cuenta."],
    rel: ["ieee"],
    fuente: "Apéndice A de los documentos del Grupo 4, según el estándar del curso.",
    verif: "curso",
  },
  {
    id: "watt", grupo: "estandar", nombre: "Watt, Project Management (BCcampus)", corto: "Libro abierto que usa el curso",
    que: "Libro de Adrienne Watt, «Project Management», 2.ª edición, BCcampus, 2014. El curso lo usa como lectura, por ejemplo el capítulo 16 sobre riesgos.",
    paraQue: "Dar una explicación didáctica de los temas del curso.",
    cuando: "Como lectura de apoyo para el estudio.",
    puntos: ["El proceso de riesgos del curso sigue el ciclo común a Watt, ISO 21502, PMBOK 8 y NIST."],
    rel: ["riesgos"],
    fuente: "Referencia [6] de los documentos del curso. No se pudo abrir el libro para verificar su contenido.",
    verif: "curso",
  },

  // ───────── Metodologías ─────────
  {
    id: "predictivo", grupo: "metodo", nombre: "Predictivo (cascada)", corto: "Planificar todo al inicio y ejecutar por fases",
    que: "Enfoque en el que el alcance, el cronograma y el costo se definen al comienzo y el trabajo avanza por fases en orden (requisitos, diseño, construcción, pruebas, entrega).",
    paraQue: "Dar previsibilidad y control cuando se sabe bien qué hay que hacer.",
    cuando: "Requisitos estables, contratos cerrados, regulación estricta o alto costo de cambiar tarde.",
    puntos: ["Fortaleza: plan claro, hitos y control de costos.", "Riesgo: el cliente ve el resultado tarde y un error de requisitos se descubre al final.", "Herramientas típicas: EDT, ruta crítica, valor ganado."],
    usoCurso: "SISG usa una Fase 0 predictiva y hitos fin-a-inicio en la ruta crítica.",
    rel: ["hibrido", "edt", "cpm", "valorganado"],
    fuente: "Concepto general de dirección de proyectos.",
    verif: "general",
  },
  {
    id: "manifiesto", grupo: "metodo", nombre: "Manifiesto Ágil", corto: "Cuatro valores y doce principios (2001)",
    que: "Declaración de 2001 de un grupo de profesionales de software que fija una forma de pensar: valorar más unas cosas que otras, sin descartar las segundas.",
    paraQue: "Orientar a los equipos a entregar valor con feedback frecuente y a adaptarse al cambio.",
    cuando: "Cuando los requisitos cambian o se descubren mientras se construye.",
    puntos: [
      "Individuos e interacciones sobre procesos y herramientas.",
      "Software funcionando sobre documentación exhaustiva.",
      "Colaboración con el cliente sobre negociación contractual.",
      "Responder al cambio sobre seguir un plan.",
      "Acompañan 12 principios.",
    ],
    rel: ["scrum", "kanban", "xp", "hibrido"],
    fuente: "agilemanifesto.org (valores y principios).",
    verif: "oficial",
  },
  {
    id: "scrum", grupo: "metodo", nombre: "Scrum (Guía 2020)", corto: "Sprints de hasta un mes con incremento terminado",
    que: "Marco ligero para equipos que entregan un producto en iteraciones cortas llamadas Sprints, con un Product Backlog priorizado.",
    paraQue: "Entregar un incremento útil y terminado en cada Sprint y aprender de lo que pasó.",
    cuando: "Trabajo complejo cuyos requisitos se afinan con el uso; equipos pequeños con un dueño de producto disponible.",
    puntos: [
      "5 valores: compromiso, enfoque, apertura, respeto y coraje.",
      "3 responsabilidades: Developers, Product Owner y Scrum Master.",
      "5 eventos: Sprint (hasta 1 mes), Sprint Planning (hasta 8 h en un Sprint de un mes), Daily Scrum (15 min), Sprint Review (hasta 4 h) y Sprint Retrospective (hasta 3 h).",
      "3 artefactos y su compromiso: Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Incremento → Definition of Done.",
      "Un ítem que no cumple la Definition of Done no se puede entregar ni presentar en la Review.",
    ],
    usoCurso: "SISG define un Sprint Goal y una Definition of Done por etapa.",
    rel: ["manifiesto", "kanban", "hibrido"],
    fuente: "scrumguides.org (Guía de Scrum, nov. 2020).",
    verif: "oficial",
  },
  {
    id: "kanban", grupo: "metodo", nombre: "Kanban (Guía)", corto: "Flujo continuo visible con control del trabajo en curso",
    que: "Método para gestionar el flujo de trabajo: se visualiza el trabajo en un tablero y se controla cuánto hay en curso al mismo tiempo.",
    paraQue: "Terminar más rápido lo que se empieza y detectar cuellos de botella.",
    cuando: "Trabajo que llega de forma continua (soporte, mantenimiento) y no encaja bien en sprints.",
    puntos: [
      "3 prácticas: definir y visualizar el flujo, gestionar activamente los ítems y mejorar el flujo.",
      "Se define el flujo con: ítems, puntos de inicio y fin, estados, control del trabajo en curso (WIP), políticas y una expectativa de nivel de servicio.",
      "4 métricas de flujo: WIP, throughput, edad del ítem y tiempo de ciclo.",
      "La guía dice «controlar el WIP»; la expresión «limitar el WIP» es común pero no es la palabra de la guía.",
    ],
    rel: ["scrum", "manifiesto"],
    fuente: "kanbanguides.org (versión de mayo de 2025).",
    verif: "oficial",
  },
  {
    id: "xp", grupo: "metodo", nombre: "Extreme Programming (XP)", corto: "Prácticas técnicas para software de calidad",
    que: "Metodología ágil centrada en prácticas de ingeniería: programar en pareja, pruebas primero, integración continua y entregas pequeñas.",
    paraQue: "Mantener alta la calidad técnica mientras el producto cambia rápido.",
    cuando: "Equipos de software que quieren cambiar el código con seguridad.",
    puntos: [
      "Valores: comunicación, simplicidad, retroalimentación y coraje (el respeto se agregó en la 2.ª edición).",
      "Prácticas: programación en pareja, juego de planificación, desarrollo guiado por pruebas, equipo completo, integración continua, refactorización, entregas pequeñas, estándares de código, propiedad colectiva, diseño simple, metáfora del sistema y ritmo sostenible.",
    ],
    rel: ["manifiesto", "scrum"],
    fuente: "Wikipedia, «Extreme programming» (parte de la lista de prácticas, de un resumen).",
    verif: "secundaria",
    nota: "La lista de prácticas se leyó en un resumen; confirmar con la fuente de Beck.",
  },
  {
    id: "hibrido", grupo: "metodo", nombre: "Enfoque híbrido", corto: "Fase 0 predictiva + ejecución ágil por sprints",
    que: "Combina un marco predictivo (planificación inicial, hitos y ruta crítica) con ejecución ágil por sprints, cada uno con su meta y su criterio de terminado.",
    paraQue: "Tener fechas y alcance comprometidos y, a la vez, entregar y aprender por incrementos.",
    cuando: "Proyectos con una fecha dura (como una entrega académica) y requisitos que se afinan.",
    puntos: [
      "Fase 0: requisitos, alcance y cronograma de hitos aprobados.",
      "Sprints con su Sprint Goal y Definition of Done verificable.",
      "Entre sprints hay un hito: si uno se atrasa, se mueve el inicio del siguiente.",
      "Regla del curso: el modelo de datos verificado va antes que las consultas.",
    ],
    usoCurso: "SISG: Fase 0, Sprint 1 (fuente operativa), 2 (modelo estrella), 3 (ETL con datos reales), 4 (consultas y documento técnico) y 5 (cierre).",
    rel: ["predictivo", "scrum", "edt"],
    fuente: "Sección 6 del documento de EDT y cronograma del Grupo 4 (Scrum Guide 2020 y sesión del 24 de octubre).",
    verif: "curso",
  },

  // ───────── Técnicas del curso ─────────
  {
    id: "acta", grupo: "tecnica", nombre: "Acta de constitución", corto: "Autoriza el proyecto y fija su alcance de alto nivel",
    que: "Documento que formaliza el inicio del proyecto: por qué existe, qué incluye, quién lo patrocina y qué autoridad tiene el director.",
    paraQue: "Que haya un acuerdo escrito y una autorización antes de gastar tiempo o dinero.",
    cuando: "Al inicio del proyecto, antes de planificar en detalle.",
    puntos: [
      "Orden de la plantilla del curso (sesión 2): título y propósito, justificación, objetivos y criterios de éxito, alcance de alto nivel y exclusiones, interesados clave, hitos y cronograma preliminar, presupuesto estimado, riesgos y supuestos, director y su autoridad, y firma del patrocinador.",
    ],
    usoCurso: "El Grupo 4 la escribió con la plantilla de la sesión 2 y la completó con historias de usuario y criterios de aceptación.",
    rel: ["edt", "interesados", "riesgos"],
    fuente: "Documento 01 del Grupo 4 (plantilla de la sesión 2).",
    verif: "curso",
  },
  {
    id: "edt", grupo: "tecnica", nombre: "EDT (WBS)", corto: "Partir el alcance en paquetes de trabajo",
    que: "Estructura de Desglose del Trabajo: una descomposición jerárquica de todo el alcance en niveles cada vez más pequeños, hasta llegar a paquetes de trabajo que se pueden estimar y asignar.",
    paraQue: "Asegurar que no falte ni sobre trabajo y poder estimar, asignar y controlar.",
    cuando: "Después del acta, antes de armar el cronograma y el presupuesto.",
    puntos: [
      "Regla del 100 %: los hijos suman exactamente el alcance del padre.",
      "Cada paquete tiene código, horas, fechas, avance y responsable (diccionario de la EDT).",
      "Es la base del cronograma y del valor ganado.",
    ],
    usoCurso: "SISG: 5 ramas y 20 paquetes que suman 168 horas.",
    rel: ["acta", "cpm", "valorganado", "predictivo"],
    fuente: "Documento 02 del Grupo 4 (EDT y diccionario).",
    verif: "curso",
  },
  {
    id: "cpm", grupo: "tecnica", nombre: "PDM y ruta crítica (CPM)", corto: "Secuenciar actividades y encontrar la ruta sin holgura",
    que: "El Método de Diagramación por Precedencia (PDM) dibuja las actividades como nodos unidos por dependencias. El método de la ruta crítica (CPM) calcula fechas tempranas y tardías para encontrar qué actividades no admiten retraso.",
    paraQue: "Saber cuánto dura el proyecto, qué retrasa la entrega y dónde hay margen.",
    cuando: "Al armar el cronograma y cada vez que algo se atrasa.",
    puntos: [
      "Pasada hacia adelante: inicio temprano (ES) = el mayor fin temprano de las predecesoras (más el desfase); fin temprano (EF) = ES + duración.",
      "Pasada hacia atrás: fin tardío (LF) = el menor inicio tardío de las sucesoras; inicio tardío (LS) = LF − duración.",
      "Holgura = LS − ES. La ruta crítica es la de menor holgura (cero si no hay restricciones de plazo).",
      "Un desfase negativo (por ejemplo −2) es un solape: la siguiente puede empezar antes de que termine la anterior.",
    ],
    usoCurso: "La cadena de Bases de Datos II (B→C→D→E→K→L) tiene 2 días de holgura frente al límite del 28 de noviembre.",
    rel: ["edt", "pert", "predictivo"],
    fuente: "Documento 02 del Grupo 4 (tabla de actividades, ES/EF/LS/LF y holgura).",
    verif: "curso",
  },
  {
    id: "pert", grupo: "tecnica", nombre: "Estimación PERT", corto: "Tres valores para estimar y medir la probabilidad",
    que: "Se estima cada actividad con tres valores: optimista (O), más probable (M) y pesimista (P). Con ellos se calcula una duración esperada y qué tan incierta es.",
    paraQue: "Convertir la incertidumbre en un número: la probabilidad de cumplir un plazo.",
    cuando: "Cuando el plazo es duro y las estimaciones son inciertas.",
    puntos: [
      "Esperado = (O + 4M + P) / 6. Desviación = (P − O) / 6.",
      "En una cadena: las esperadas se suman y las varianzas (desviación al cuadrado) también; la desviación de la cadena es la raíz de esa suma.",
      "z = (plazo − duración esperada) / desviación; la probabilidad sale de la curva normal.",
    ],
    usoCurso: "El curso obtiene ≈ 74 % de probabilidad de entregar a tiempo. Sin redondear los pasos intermedios sale 73 %; la diferencia es solo de redondeo.",
    rel: ["cpm", "riesgos"],
    fuente: "Documento 02 del Grupo 4; recalculado en el laboratorio de esta aplicación.",
    verif: "curso",
  },
  {
    id: "valorganado", grupo: "tecnica", nombre: "Valor ganado (EVM)", corto: "Medir avance y costo contra el plan con un mismo idioma",
    que: "Técnica que compara lo planificado, lo hecho y lo gastado, todo expresado en la misma unidad (dinero u horas).",
    paraQue: "Saber si el proyecto va adelantado o atrasado y si va dentro o fuera del presupuesto, y proyectar el final.",
    cuando: "En cada corte de seguimiento.",
    puntos: [
      "BAC: presupuesto total. PV: valor planificado a la fecha. EV: valor ganado = presupuesto del trabajo realmente hecho. AC: costo real.",
      "SV = EV − PV, CV = EV − AC. SPI = EV / PV (calendario), CPI = EV / AC (costo): menor que 1 es malo.",
      "EAC = BAC / CPI (si el desempeño de costo continúa), ETC = EAC − AC, VAC = BAC − EAC.",
      "TCPI = (BAC − EV) / (BAC − AC): el rendimiento que hace falta para terminar en presupuesto.",
    ],
    usoCurso: "SISG: BAC 168 h, PV 86.6 h, EV 110.1 h, SPI 1.27. El costo real no se registró, así que CPI = 1.00 es un supuesto, no una medición.",
    rel: ["edt", "cpm", "calidad"],
    fuente: "Documento 02 del Grupo 4 (tabla de indicadores).",
    verif: "curso",
  },
  {
    id: "riesgos", grupo: "tecnica", nombre: "Gestión de riesgos", corto: "Identificar, valorar, responder y vigilar lo incierto",
    que: "Proceso para tratar lo que podría pasar y afectar el proyecto. El curso sigue el ciclo común a Watt, ISO 21502 (7.8), PMBOK 8 (sec. 2.7) y NIST: preparar, conducir, comunicar y mantener.",
    paraQue: "Actuar antes de que el problema ocurra y apartar tiempo o dinero para cuando ocurra.",
    cuando: "Desde el inicio y de forma continua; el curso revisa la matriz cada semana y al cerrar cada sprint.",
    puntos: [
      "RBS (estructura de desglose de riesgos): categorías para no olvidar tipos de riesgo.",
      "Matriz probabilidad × impacto (3×3 en el curso: baja/media/alta por bajo/medio/alto).",
      "Respuestas a amenazas: evitar, mitigar, transferir o aceptar (por contrastar).",
      "Reserva de contingencia: para riesgos identificados. Reserva de gestión: para imprevistos no identificados.",
      "Cada valoración debe explicar su porqué para que otra persona llegue al mismo resultado.",
    ],
    usoCurso: "SISG: 13 riesgos (R2 a R14) y reservas de 21.8 h de contingencia (13 %) y 8.4 h de gestión (5 %).",
    rel: ["pmbok8", "iso31000", "nist80030", "iso21502", "pert"],
    fuente: "Documento 04 del Grupo 4 (sesión 10 y sesión del 24 de octubre).",
    verif: "curso",
  },
  {
    id: "interesados", grupo: "tecnica", nombre: "Interesados: poder e interés", corto: "Quién importa y cómo gestionarlo",
    que: "Registro de las personas y grupos afectados por el proyecto o que lo afectan, con su expectativa, su poder y su interés, de 1 a 5 (sesión 3).",
    paraQue: "Decidir cuánta atención y qué tipo de comunicación necesita cada quien.",
    cuando: "Al inicio y cada vez que cambie el contexto.",
    puntos: [
      "Registro: ID, nombre/rol, tipo (interno/externo), expectativa, poder, interés y cuadrante.",
      "Regla del curso: alto = 4 o 5.",
      "Alto poder y alto interés: gestionar atentamente. Alto poder, bajo interés: mantener satisfecho. Bajo poder, alto interés: mantener informado. Bajo y bajo: monitorear.",
      "Poder e interés son una valoración inicial del equipo y se deben validar.",
    ],
    usoCurso: "SISG: 12 interesados; los docentes, el equipo, el gestor de plataforma, el Ministerio y los hospitales caen en «gestionar atentamente».",
    rel: ["acta", "comunicaciones"],
    fuente: "Documento 03 del Grupo 4 (sesión 3).",
    verif: "curso",
  },
  {
    id: "comunicaciones", grupo: "tecnica", nombre: "Comunicaciones y reporte de estado", corto: "Qué se informa, a quién y cada cuándo",
    que: "Plan que define para cada interesado qué información necesita, por qué medio y con qué frecuencia, más un reporte de estado periódico (sesión 13).",
    paraQue: "Evitar sorpresas y que las decisiones se tomen con información al día.",
    cuando: "Después de identificar a los interesados; el reporte, cada semana.",
    puntos: ["El reporte de estado resume avance, indicadores, riesgos y próximos pasos.", "Un riesgo alto o crítico se informa al docente en la misma semana."],
    rel: ["interesados", "valorganado", "riesgos"],
    fuente: "Documento 03 del Grupo 4 (plantilla de la sesión 13).",
    verif: "curso",
  },
  {
    id: "calidad", grupo: "tecnica", nombre: "Gestión de la calidad", corto: "Calidad medida contra requisitos documentados",
    que: "Planificar, asegurar y controlar que el producto y el proceso cumplan requisitos escritos y medibles, no opiniones.",
    paraQue: "Evitar defectos caros detectados tarde y saber cuándo algo está terminado.",
    cuando: "Desde la planificación: la prevención y las pruebas forman parte de cada entregable.",
    puntos: [
      "Planificar (ISO 21502 7.11.2), asegurar (7.11.3) y controlar (7.11.4).",
      "Especificación de calidad: qué se mide, unidad, cómo se mide, mínimo aceptable y meta.",
      "La calidad se trata como principio en los siete dominios de PMBOK 8.",
      "El producto se evalúa con características de ISO/IEC 25010.",
    ],
    usoCurso: "SISG: pruebas automáticas (49 de 49), reconciliación fuente–almacén con diferencia 0 y una prueba de usabilidad planificada (3 a 5 personas).",
    rel: ["iso25010", "iso21502", "pmbok8", "valorganado"],
    fuente: "Documento 04 del Grupo 4 (sesión 11).",
    verif: "curso",
  },
  {
    id: "cierre", grupo: "tecnica", nombre: "Cierre y lecciones aprendidas", corto: "Terminar formalmente y dejar lo aprendido",
    que: "Al final se entrega, se verifica la aceptación, se libera al equipo y se documenta qué funcionó y qué no para proyectos futuros.",
    paraQue: "No repetir errores y dejar constancia del resultado.",
    cuando: "Al terminar cada fase y el proyecto.",
    puntos: ["En ISO 21502, identificar y difundir lecciones aprendidas es la última práctica de la cláusula 7 (7.18).", "El riesgo ocurrido se registra en las lecciones aprendidas."],
    usoCurso: "SISG: informe de cierre y lecciones (paquete 5.1) y exposición final (5.2).",
    rel: ["iso21502", "riesgos"],
    fuente: "Documentos 02 y 04 del Grupo 4; ISO 21502 según extractos.",
    verif: "curso",
  },
];

export const porId = Object.fromEntries(FICHAS.map((f) => [f.id, f])) as Record<string, Ficha>;
