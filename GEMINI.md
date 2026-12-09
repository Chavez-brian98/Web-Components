# GEMINI.md — Reglas Globales y Enrutamiento de Specs

Este repositorio (`Web-Components`) sigue un flujo **Spec-Driven Design (SDD)** con HTML, CSS y JavaScript vanilla. Ninguna implementación o ajuste relevante debe iniciarse sin leer primero las especificaciones correspondientes.

## Lectura obligatoria al iniciar
1. Lee `.antigravity/agent/specs/01_INSTRUCCIONES.md` para conocer los tokens, componentes, estados y convenciones visuales del catálogo.
2. Identifica o crea la especificación activa de la tarea antes de editar `index.js`, CSS o HTML.
3. No inventes librerías externas ni introduzcas frameworks (React, Vue, etc.) salvo que se especifique explícitamente.

## Roles disponibles en `.antigravity/agent/`
- `ui-ux.md`: Diseño visual, tokens, tipografía, espaciados, estados y accesibilidad del DOM.
- `qa-funcionalidad.md`: Comportamiento real en JS/DOM, eventos, casos borde, errores y validación funcional.
- `auditor-instrucciones.md`: Cumplimiento estricto de `GEMINI.md`, `01_INSTRUCCIONES.md` y la spec activa.
- `seguridad.md`: Verificación de `.gitignore`, ausencia de claves/secretos hardcodeados y archivos sensibles.
- `supervisor-agentes.md`: Alcance de cada rol, calidad de los handoffs, ausencia de trabajo simulado o incompleto y cierre del ciclo.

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
| `auditor-instrucciones.md` | Checklist de reglas básicas y presencia de spec | Auditoría completa contra `GEMINI.md`, `01_INSTRUCCIONES.md` y spec | Conflictos normativos, excepciones de arquitectura o cambios críticos |
| `supervisor-agentes.md` | Handoff directo sin incidencias | Revisión cruzada de 2-3 roles con ajustes menores | Desempate entre agentes, bloqueos graves o cierre de releases/hitos |

### Regla de transparencia de modelo
- Al iniciar un turno de rol, indica brevemente el **nivel de complejidad detectado** (`Baja`, `Media` o `Alta`) y el **perfil de modelo** con el que estás operando.
- Si la tarea supera la complejidad del modelo activo (por ejemplo, requiere razonamiento profundo y estás en un modo rápido), **detente o avísalo explícitamente** antes de aplicar cambios arriesgados para que se cambie el modelo en Antigravity.