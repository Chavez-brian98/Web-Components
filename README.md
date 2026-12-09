# Web-Components — Sistema de Diseño y Catálogo UI

Repositorio central de componentes UI, tokens de diseño y guía interactiva de uso construido con **HTML, JavaScript vanilla y Tailwind CSS**, preparado para desplegarse estáticamente en **GitHub Pages**.

## Finalidad del proyecto

- **Estandarizar la interfaz de usuario** mediante tokens CSS (`--color-*`, `--font-*`, `--radius-*`) con soporte para **modo claro y modo oscuro**.
- **Servir como guía viva de componentes** con reglas claras de decisión (*Cuándo usar* vs *Cuándo NO usar*) para humanos y agentes de IA.
- **Escalar por sistema/plantilla** dentro de `templates/`, iniciando con **Lexium — Legal SaaS (El Salvador)**.

## Estructura del proyecto

```text
Web-Components/
├── index.html                  # Catálogo principal y documentación UI lateral
├── package.json                # Scripts de build estático para Tailwind CSS
├── tailwind.config.js          # Configuración de Tailwind mapeada a tokens CSS
├── src/
│   ├── input.css               # Entrada de Tailwind CSS
│   ├── datepicker.js           # Datepicker reutilizable con selector de mes/año
│   ├── input-enhancements.js   # Placeholders con ejemplos animados y sugerencias hover
│   ├── icons.js                # Iconos SVG inline (cero dependencias)
│   └── main.js                 # Lógica global del catálogo
├── dist/
│   └── output.css              # CSS compilado estático listo para GitHub Pages
└── templates/
    ├── registry.js             # Registro de plantillas disponibles
    └── 04-lexium-legal/        # Sistema Lexium (Legal SaaS - El Salvador)
        ├── theme.css           # Paleta (dorado, negro, blanco, cream) y tipografía
        ├── assets/             # Identidad de marca y favicon.ico
        └── components/         # Módulo de expedientes y formulario dedicado
```

## Uso local y compilación

```bash
# Instalar dependencias de desarrollo (Tailwind CSS)
npm install

# Compilar CSS estático para producción / GitHub Pages
npm run build
```

Para previsualizarlo localmente, sirve la raíz del proyecto con cualquier servidor estático (por ejemplo `npx serve -l 3000`) y abre `http://localhost:3000`.
