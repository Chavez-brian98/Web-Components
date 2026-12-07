# GEMINI.md — Reglas Globales y Enrutamiento de Specs

Este repositorio (`Web-Components`) sigue un flujo **Spec-Driven Design (SDD)** con HTML, CSS y JavaScript vanilla. Ninguna implementación o ajuste relevante debe iniciarse sin leer primero las especificaciones correspondientes.

## Lectura obligatoria al iniciar
1. Lee `.antigravity/FrontEnd/01_INSTRUCCIONES.md` para conocer los tokens, componentes, estados y convenciones visuales del catálogo.
2. Identifica o crea la especificación activa de la tarea antes de editar `index.js`, CSS o HTML.
3. No inventes librerías externas ni introduzcas frameworks (React, Vue, etc.) salvo que se especifique explícitamente.

## Roles disponibles en `.antigravity/agents/`
- `ui-ux.md`: Diseño visual, tokens, tipografía, espaciados, estados y accesibilidad del DOM.
- `qa-funcionalidad.md`: Comportamiento real en JS/DOM, eventos, casos borde, errores y validación funcional.
- `auditor-instrucciones.md`: Cumplimiento estricto de `GEMINI.md`, `01_INSTRUCCIONES.md` y la spec activa.
- `supervisor-agentes.md`: Alcance de cada rol, calidad de los handoffs, ausencia de trabajo simulado o incompleto y cierre del ciclo.

## Regla de ejecución
- Trabaja por fases o roles explícitos.
- Si una spec es ambigua o falta un requisito clave, detente y documenta qué falta antes de asumir comportamientos.
- Todo cierre de tarea debe incluir evidencia concreta de lo verificado (archivos revisados, pruebas o hallazgos).