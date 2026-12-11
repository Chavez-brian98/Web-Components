# Spec: Estado vacío y búsqueda simple en tabla

## 1. Objetivo
Mostrar un estado vacío claro cuando una tabla no tiene filas o el filtro no devuelve coincidencias, evitando una tabla en blanco confusa.

## 2. Alcance y archivos permitidos
- **Incluido:** Fila/bloque de estado vacío en la tabla del catálogo y filtro rápido por texto.
- **Excluido:** Ordenamiento multi-columna, paginación o persistencia en backend.
- **Archivos objetivo:** `src/main.js`, `index.html` (compatibilidad legacy en `index.js`), CSS del catálogo (`templates/*/theme.css`, `dist/output.css`), `.antigravity/agent/specs/01_INSTRUCCIONES.md`.

## 3. Tokens, UI y estados
- **Tokens / estilos a usar:** `--color-surface`, `--color-border`, `--color-text-muted`, `--space-4`, `--space-6`, `--radius-md`.
- **Variantes y estados:** Tabla con datos, tabla filtrada con coincidencias, tabla sin coincidencias (`empty`).

## 4. Comportamiento esperado (contratos)
- **Entrada / interacción:** Escribir en el campo de búsqueda de la tabla o limpiar el filtro.
- **Salida / cambio de estado:** Oculta filas que no coincidan; si quedan `0` filas visibles, muestra el mensaje de estado vacío con opción de limpiar filtro.
- **Casos borde:** Espacios en blanco, mayúsculas/minúsculas, limpiar texto deja visibles todas las filas originales.

## 5. Criterios de aceptación (verificables)
- [ ] Usa únicamente variables CSS del catálogo y HTML/CSS/JS vanilla.
- [ ] Al no haber coincidencias aparece el estado vacío sin romper el layout ni la consola.
- [ ] Aprobado por `ui-ux`, `qa-funcionalidad`, `auditor-instrucciones` y `supervisor-agentes`.