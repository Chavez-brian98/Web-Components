# GEMINI.md — Reglas Globales y Enrutamiento de Specs

Este repositorio (`Web-Components`) sigue un flujo **Spec-Driven Design (SDD)** con **HTML, JavaScript vanilla y Tailwind CSS** (compilado estáticamente en `dist/output.css` para compatibilidad total con **GitHub Pages**). Ninguna implementación o ajuste relevante debe iniciarse sin leer primero las especificaciones correspondientes.

## Lectura obligatoria al iniciar
1. Lee `.antigravity/agent/specs/01_INSTRUCCIONES.md` para conocer los tokens, componentes, estados y convenciones visuales del catálogo.
2. Identifica o crea la especificación activa de la tarea antes de editar JS, CSS o HTML.
3. No introduzcas frameworks o librerías JS externas en runtime (React, Vue, etc.) salvo que se especifique explícitamente; Tailwind CSS se utiliza únicamente como compilador estático (`npm run build`).

## Roles Senior disponibles en `.antigravity/agent/`
- `ui-ux.md`: Arquitectura Design Systems, tokens CSS/Tailwind, contraste WCAG AA claro/oscuro, prevención de colisiones de viewport/CLS y accesibilidad de teclado/ARIA.
- `qa-funcionalidad.md`: Confiabilidad en DOM/JS, estados compuestos (filtro + paginación + CRUD), aritmética de fechas, fugas de memoria/listeners y casos borde extremos.
- `auditor-instrucciones.md`: Cumplimiento normativo, aislamiento multi-sistema (`templates/`), sincronización de `dist/output.css` y compatibilidad Linux/subpath en GitHub Pages.
- `seguridad.md`: AppSec frontend (prevención de DOM-based XSS en `innerHTML`, manejo seguro de URLs), higiene de Git/tracking y ausencia de secretos o datos sensibles.
- `supervisor-agentes.md`: Liderazgo Staff/Principal (`Gemini Neon Medio`), auditoría Zero-Trust de evidencia/handoffs y Definition of Done antes de integrar.

## Estándar Senior Transversal (Puntos ciegos obligatorios)
- **Contraste en ambos modos:** Fondos claros → texto oscuro; fondos oscuros → texto claro (tanto en `:root` como en `[data-theme="dark"]`).
- **Tailwind vs `[hidden]`:** Usar la clase `.hidden` de Tailwind en lugar de mezclar el atributo HTML `hidden` con utilidades `flex`/`grid`.
- **Seguridad DOM:** Escapar o usar `textContent` al renderizar entradas de usuario o parámetros URL (cero DOM XSS).
- **GitHub Pages Ready:** Rutas siempre relativas (`./` o `../`), coincidencia exacta de mayúsculas/minúsculas en nombres de archivos (Linux case-sensitive), `.nojekyll` presente y `npm run build` ejecutado antes de cerrar cambios visuales.

## Regla de ejecución
- Trabaja por fases o roles explícitos.
- Si una spec es ambigua o falta un requisito clave, detente y documenta qué falta antes de asumir comportamientos.
- Todo cierre de tarea debe incluir evidencia concreta de lo verificado (archivos revisados, pruebas o hallazgos).

## Política de modelos por rol y complejidad

Cada agente tiene un perfil de modelo recomendado según la complejidad de la tarea:

| Rol | Complejidad baja | Complejidad media | Complejidad alta |
| :--- | :--- | :--- | :--- |
| `ui-ux.md` | Ajuste de tokens, espaciados o estados menores | Nuevo componente o refactor de layout/estados | Sistema complejo de temas, accesibilidad o rediseño mayor |
| `qa-funcionalidad.md` | Verificación simple de un evento o estado | Flujos interactivos, combobox/tablas y casos borde | Depuración de fallos intermitentes, regresiones o múltiples módulos |
| `auditor-instrucciones.md` | Checklist de reglas básicas y presencia de spec | Auditoría completa contra `GEMINI.md`, `01_INSTRUCCIONES.md`, build y rutas GitHub Pages | Conflictos normativos, excepciones de arquitectura o migraciones multi-sistema |
| `seguridad.md` | Revisión rápida de `.gitignore` y archivos nuevos | Auditoría de DOM XSS (`innerHTML`), parámetros URL y tracking de Git | Mitigación de vulnerabilidades activas, exposición de secretos o limpieza de historial |
| `supervisor-agentes.md` | Handoff directo con evidencia verificada | Revisión cruzada de 3-4 roles y validación de Definition of Done | Desempate técnico entre agentes, bloqueos críticos o cierre de releases/hitos |

### Regla de transparencia de modelo
- Al iniciar un turno de rol, indica brevemente el **nivel de complejidad detectado** (`Baja`, `Media` o `Alta`) y el **perfil de modelo** con el que estás operando.
- Si la tarea supera la complejidad del modelo activo (por ejemplo, requiere razonamiento profundo y estás en un modo rápido), **detente o avísalo explícitamente** antes de aplicar cambios arriesgados para que se cambie el modelo en Antigravity.