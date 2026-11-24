# Administración de Proyectos Tecnológicos · en 3D

Aplicación 3D interactiva para **explicar el curso** de Administración de Proyectos Tecnológicos: estándares, metodologías y técnicas, con un laboratorio donde se calcula con las mismas fórmulas del curso. Pensada para exponer ante los catedráticos. Todo está generado por código (sin modelos externos) y escrito en español.

## Cómo correrlo

Requiere Node.js 20 o superior. La carpeta se comparte sin `node_modules`:

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # comprueba los cálculos contra las tablas del curso
npm run build    # revisa tipos y compila a dist/
```

## Qué incluye

| Sección | Qué muestra |
|---|---|
| **Mapa** | 26 fichas en tres distritos 3D (estándares y guías, metodologías, técnicas del curso). Clic en un edificio: qué es, para qué sirve, cuándo usarlo, puntos clave, cómo lo usó el Grupo 4 en SISG, relacionados y fuente. |
| **PMBOK 8** | Matriz 7 dominios × 5 áreas de enfoque, con los 6 principios al fondo y la evolución PMBOK 6 → 7 → 8. |
| **Metodologías** | Predictivo, Scrum, Kanban e híbrido en una línea de tiempo (cuándo se entrega valor), más un cuestionario de orientación. |
| **Normas** | Qué documento trata qué tema (dirección general, riesgos, calidad, ágil, seguridad, documentación). |
| **Laboratorio** | Ruta crítica y PERT, valor ganado, matriz de riesgos, interesados (poder/interés), constructor de EDT, burn-down de Scrum y tablero Kanban. Todo editable. |
| **Estudio** | Tarjetas, cuestionario de 24 preguntas con explicación y glosario. |

## Qué tan verificado está cada dato

Cada ficha lleva una etiqueta:

- **Del curso:** sale de los documentos y sesiones del curso (carpeta `SIGS/docs/gestion`).
- **Fuente oficial:** leído en la fuente oficial (Guía de Scrum, Guía Kanban, Manifiesto Ágil, página de NIST).
- **Fuente secundaria:** leído en blogs, sitios de capacitación o Wikipedia. Hay que contrastar con la fuente.
- **Por contrastar:** conocimiento general del campo, no verificado.

**Lo que no se pudo verificar** (y está marcado en la aplicación):
- Los **nombres de los 6 principios del PMBOK 8**: solo aparecen con exactitud en una fuente secundaria y otras fuentes difieren. La lista de 7 dominios sí coincide en tres fuentes. Ninguna fuente leída es de PMI.
- El **índice de ISO 21502** (solo se confirmó su estructura general; 7.8 riesgos y 7.11 calidad vienen del curso).
- Los **7 principios y 7 procesos de PRINCE2 7** (solo se confirmaron las 7 prácticas, en una fuente, y dos nombres de principios).
- La lista de características de **ISO/IEC 25010:2023**.
- ISO 21500, ISO 31000 y la lista de prácticas de XP se leyeron en Wikipedia.
- El libro de Watt y el PMBOK no se pudieron abrir; solo se cita lo que dice el curso.

## Los cálculos del laboratorio

`npm test` verifica que el cálculo reproduce las tablas del curso (`02_edt_cronograma_costos.md`): ES/EF/LS/LF y holgura de las 12 actividades A–L, el valor ganado (SPI 1.27, CPI 1.00) y los cuadrantes de interesados.

Un hallazgo: el curso informa **≈ 74 %** de probabilidad de cumplir el plazo con PERT, pero sin redondear los pasos intermedios sale **73 %**. El documento redondea μ = 31.8 y σ = 1.91 antes de calcular z. Es una diferencia de redondeo, no de método; la herramienta lo explica.

## Cómo se usa para exponer

1. **Mapa:** abrir una ficha y mostrar sus relaciones.
2. **PMBOK 8:** explicar dominios × áreas y relacionarlos con las técnicas del curso. La tabla de celdas es un mapa didáctico propio, no del PMBOK.
3. **Laboratorio → Ruta crítica:** cargar el cronograma del curso, mover una duración y ver cómo cambian la ruta crítica y la probabilidad de cumplir.
4. **Estudio:** repaso rápido.

## Despliegue en Coolify (VPS de Hostinger)

Es una página estática: no necesita base de datos ni variables de entorno. El `Dockerfile` compila con Node y sirve con nginx por el puerto 80.

1. Crea un registro **A** de un subdominio (por ejemplo `proyectos.tudominio.com`) hacia la IP del VPS.
2. En Coolify: **New Resource → Repository** (si es privado, conecta tu cuenta de GitHub), este repo, rama `main`.
3. **Build Pack: Dockerfile**. Puerto: **80**.
4. En **Domains** escribe `https://proyectos.tudominio.com`.
5. **Deploy**. Para actualizar: sube cambios a `main` y *Redeploy*.

Probar la imagen en local: `docker build -t admin-proyectos-3d . && docker run --rm -p 8080:80 admin-proyectos-3d`.

## Límites

- No cubre todo el PMBOK ni todas las normas: es una selección alineada con lo que cita el curso.
- Las explicaciones están escritas con palabras propias. No se copia texto de normas con derechos de autor.
- El contenido debe revisarlo el grupo contra el material oficial del curso antes de exponerlo.
- No probado en celulares.
- **Declaración de uso de IA:** esta aplicación y sus textos se generaron con ayuda de IA (Claude Code). Si se entrega en un curso con el estándar de declaración, debe declararse en el apéndice.

## Stack

Vite · React 19 · TypeScript · Three.js · `@react-three/fiber` · `@react-three/drei` · zustand. Texto 3D con fuente local (no necesita internet).

## Estructura

```
src/data/    fichas.ts (contenido), vistas.ts (PMBOK, metodologías, normas, estudio)
src/lab/     calc.ts (CPM, PERT, valor ganado), ejemplos.ts, lab.test.ts, paneles y escenas del laboratorio
src/scene/   escenas 3D de teoría y escenario
src/ui/      aplicación, paneles y modo estudio
```
