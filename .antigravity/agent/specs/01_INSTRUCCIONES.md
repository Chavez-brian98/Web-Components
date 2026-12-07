# 01_INSTRUCCIONES.md — Especificación del Catálogo de Componentes

## Propósito
Definir la referencia visual y funcional de los componentes base del sistema (colores, tipografía, botones, inputs, combobox, datepickers, tablas y estados) usando HTML, CSS y JavaScript vanilla.

## Reglas de tokens y estilos
- Centraliza colores, tipografías, tamaños, radios, espaciados y sombras en variables CSS (`--*`).
- Prohibido hardcodear colores hexadecimales o valores arbitrarios repetidos en reglas de componentes cuando exista un token correspondiente.
- Soporta tema claro y oscuro mediante atributos o variables consistentes, manteniendo legibilidad y contraste.

## Contratos mínimos por componente
- **Botones:** Variantes (`primary`, `secondary`, `ghost`, `danger`, etc.), estados `hover`, `focus-visible` y `disabled`.
- **Inputs y Datepickers:** Etiqueta asociada (`<label>`), texto de ayuda/error cuando aplique, estado inválido visible y foco claro.
- **Combobox:** Filtrado por texto, selección de opción, cierre al seleccionar o hacer clic fuera, y manejo de lista vacía o sin coincidencias.
- **Tablas:** Encabezados claros, scroll horizontal seguro en pantallas estrechas, badges/acciones consistentes y estado vacío cuando no haya filas.

## Criterio de aceptación de UI
- Estructura HTML semántica, limpia y fácil de inspeccionar tanto en navegador como por agentes de código.
- Sin desbordes horizontales accidentales ni elementos superpuestos en vistas estándar.