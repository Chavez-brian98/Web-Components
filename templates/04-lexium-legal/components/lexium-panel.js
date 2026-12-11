(function () {
  var container = document.getElementById("lexium-preview-container");
  if (!container) return;

  var LOGO_LIGHT = "./templates/04-lexium-legal/assets/Lexium_Identidad_Marca_SaaS/Isotipo/Lexium_Isotipo_Fondo_Claro.jpg";
  var LOGO_DARK = "./templates/04-lexium-legal/assets/Lexium_Identidad_Marca_SaaS/Isotipo/Lexium_Isotipo_Fondo_Oscuro.jpg";

  var escapeHtml = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  var JUZGADOS_SV = [
    "Juzgado 1° de lo Civil y Mercantil, San Salvador",
    "Juzgado 2° de lo Civil y Mercantil, San Salvador",
    "Juzgado de Familia de San Salvador",
    "Juzgado 1° de Instrucción, Santa Ana",
    "Juzgado de lo Laboral, San Miguel",
    "Cámara de lo Civil de la Primera Sección del Centro"
  ];

  var BADGE_CLASSES = {
    "En trámite": "bg-primary text-primary-contrast",
    "Audiencia programada": "bg-warning text-warning-contrast",
    "Sentencia": "bg-success text-success-contrast",
    "Archivado": "bg-surface-subtle border border-border text-text-muted"
  };

  var ICON_EYE = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_EDIT = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  var ICON_BAN = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>';
  var ICON_TRASH = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';
  var ICON_PLUS = '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
  var ICON_SEARCH = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';

  var INITIAL_CASES = [
    { id: "EXP-2026-0142", client: "Grupo Industrial Cuscatlán, S.A.", clientMeta: "legal@cuscatlan.sv · Demandante", court: "Juzgado 1° de lo Civil y Mercantil, San Salvador", status: "Audiencia programada", date: "2026-12-18", time: "09:30", active: true },
    { id: "EXP-2026-0098", client: "María Elena Martínez", clientMeta: "maria.martinez@gmail.com · Solicitante", court: "Juzgado de Familia de San Salvador", status: "En trámite", date: "2027-01-09", time: "14:00", active: true },
    { id: "EXP-2025-0871", client: "Inversiones del Oriente, S.A.", clientMeta: "rrhh@oriente.sv · Representado", court: "Juzgado de lo Laboral, San Miguel", status: "Sentencia", date: "2026-11-28", time: "10:15", active: true },
    { id: "EXP-2025-0510", client: "Carlos Alberto Ramos", clientMeta: "carlos.ramos@outlook.es · Imputado", court: "Juzgado 1° de Instrucción, Santa Ana", status: "Archivado", date: "2026-09-14", time: "08:30", active: false }
  ];

  var WEEKDAYS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  var getWeekday = function (isoDate) {
    if (!isoDate) return "";
    var parts = String(isoDate).split("-");
    if (parts.length !== 3) return "";
    var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return isNaN(d.getTime()) ? "" : WEEKDAYS[d.getDay()];
  };

  var currentLogoSrc = document.documentElement.getAttribute("data-theme") === "dark" ? LOGO_DARK : LOGO_LIGHT;

  container.innerHTML = [
    '<div class="p-5 sm:p-6 lg:p-7 rounded-2xl border border-border bg-surface shadow-card space-y-6">',
    '  <!-- Encabezado ejecutivo del módulo -->',
    '  <div class="flex flex-wrap items-start sm:items-center justify-between gap-4 border-b border-border pb-5">',
    '    <div class="flex items-center gap-3.5 min-w-0">',
    '      <img id="lex-panel-logo" src="' + currentLogoSrc + '" alt="Isotipo Lexium" width="48" height="48" class="w-12 h-12 shrink-0 rounded-xl object-cover border border-border shadow-sm" />',
    '      <div class="min-w-0">',
    '        <div class="flex flex-wrap items-center gap-2 mb-0.5">',
    '          <span class="inline-flex items-center whitespace-nowrap px-2 py-0.5 rounded-md bg-surface-subtle border border-border font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-text">Módulo SaaS · SV</span>',
    '          <span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-secondary text-secondary-contrast">LegalTech · El Salvador</span>',
    '        </div>',
    '        <h2 class="text-[18px] font-bold tracking-tight truncate">Lexium — Gestión de Expedientes Judiciales</h2>',
    '        <p class="text-xs text-text-muted mt-0.5">Control procesal en tiempo real, sedes judiciales de El Salvador y agenda de audiencias.</p>',
    '      </div>',
    '    </div>',
    '    <a href="./templates/04-lexium-legal/components/expediente-form.html" class="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2 rounded-xl border border-border bg-surface-subtle hover:border-primary hover:bg-surface text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition">',
    '      ' + ICON_PLUS + '<span>Formulario dedicado</span>',
    '    </a>',
    '  </div>',
    '',
    '  <!-- Barra de KPIs en vivo -->',
    '  <div class="grid grid-cols-2 lg:grid-cols-4 gap-3" aria-label="Indicadores de expedientes">',
    '    <div class="p-3.5 sm:p-4 rounded-xl border border-border bg-surface-subtle/60 flex flex-col justify-between gap-1">',
    '      <div class="flex items-center justify-between gap-2">',
    '        <span class="text-xs font-medium text-text-muted">Total expedientes</span>',
    '        <span class="w-2 h-2 rounded-full bg-secondary shrink-0" aria-hidden="true"></span>',
    '      </div>',
    '      <div class="flex items-baseline justify-between gap-2 pt-1">',
    '        <p id="lex-kpi-total" class="text-[24px] font-bold font-mono leading-none">0</p>',
    '        <span id="lex-kpi-active-meta" class="text-[11px] text-text-muted whitespace-nowrap">0 activos</span>',
    '      </div>',
    '    </div>',
    '    <div class="p-3.5 sm:p-4 rounded-xl border border-border bg-surface-subtle/60 flex flex-col justify-between gap-1">',
    '      <div class="flex items-center justify-between gap-2">',
    '        <span class="text-xs font-medium text-text-muted">En trámite</span>',
    '        <span class="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true"></span>',
    '      </div>',
    '      <div class="flex items-baseline justify-between gap-2 pt-1">',
    '        <p id="lex-kpi-tramite" class="text-[24px] font-bold font-mono leading-none text-primary-text">0</p>',
    '        <span class="text-[11px] text-text-muted whitespace-nowrap">Impulso activo</span>',
    '      </div>',
    '    </div>',
    '    <div class="p-3.5 sm:p-4 rounded-xl border border-border bg-surface-subtle/60 flex flex-col justify-between gap-1">',
    '      <div class="flex items-center justify-between gap-2">',
    '        <span class="text-xs font-medium text-text-muted">Audiencias programadas</span>',
    '        <span class="w-2 h-2 rounded-full bg-warning shrink-0" aria-hidden="true"></span>',
    '      </div>',
    '      <div class="flex items-baseline justify-between gap-2 pt-1">',
    '        <p id="lex-kpi-audiencia" class="text-[24px] font-bold font-mono leading-none text-warning-text">0</p>',
    '        <span class="text-[11px] text-text-muted whitespace-nowrap">En agenda</span>',
    '      </div>',
    '    </div>',
    '    <div class="p-3.5 sm:p-4 rounded-xl border border-border bg-surface-subtle/60 flex flex-col justify-between gap-1">',
    '      <div class="flex items-center justify-between gap-2">',
    '        <span class="text-xs font-medium text-text-muted">Sentencias</span>',
    '        <span class="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true"></span>',
    '      </div>',
    '      <div class="flex items-baseline justify-between gap-2 pt-1">',
    '        <p id="lex-kpi-sentencia" class="text-[24px] font-bold font-mono leading-none text-success-text">0</p>',
    '        <span class="text-[11px] text-text-muted whitespace-nowrap">Resolución firme</span>',
    '      </div>',
    '    </div>',
    '  </div>',
    '',
    '  <!-- Formulario de alta rápida perfectamente alineado -->',
    '  <form id="lexium-case-form" class="p-4 sm:p-5 rounded-2xl bg-surface-subtle/50 border border-border space-y-4">',
    '    <div class="flex flex-wrap items-center justify-between gap-2">',
    '      <h3 class="text-xs font-bold uppercase tracking-wider text-text">Alta rápida de expediente</h3>',
    '      <span class="text-[11px] text-text-muted">Hora opcional (por defecto <code class="font-mono">09:00</code>)</span>',
    '    </div>',
    '    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-3 items-start">',
    '      <div>',
    '        <label for="lex-id" class="block text-xs leading-5 font-semibold mb-1.5">N° Expediente <span class="text-danger-text">*</span></label>',
    '        <input id="lex-id" type="text" required placeholder="EXP-2026-0201" class="h-10 w-full px-3 rounded-xl border border-border bg-surface text-text text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '        <p data-smooth-hint class="mt-1.5 min-h-[1rem] leading-4 truncate text-[11px] text-text-muted"></p>',
    '      </div>',
    '      <div>',
    '        <label for="lex-client" class="block text-xs leading-5 font-semibold mb-1.5">Cliente / Representado <span class="text-danger-text">*</span></label>',
    '        <input id="lex-client" type="text" required placeholder="Nombre o razón social" class="h-10 w-full px-3 rounded-xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '        <p data-smooth-hint class="mt-1.5 min-h-[1rem] leading-4 truncate text-[11px] text-text-muted"></p>',
    '      </div>',
    '      <div class="relative">',
    '        <label for="lex-court" class="block text-xs leading-5 font-semibold mb-1.5">Juzgado / Tribunal (SV) <span class="text-danger-text">*</span></label>',
    '        <input id="lex-court" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="lex-court-list" required autocomplete="off" placeholder="Filtrar sede judicial..." class="h-10 w-full px-3 rounded-xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '        <ul id="lex-court-list" role="listbox" class="hidden absolute left-0 right-0 z-30 mt-1.5 rounded-xl border border-border bg-surface shadow-elevated max-h-48 overflow-auto py-1 text-xs"></ul>',
    '        <p class="mt-1.5 min-h-[1rem] leading-4 truncate text-[11px] text-text-muted">Catálogo oficial de tribunales SV</p>',
    '      </div>',
    '      <div>',
    '        <label for="lex-status" class="block text-xs leading-5 font-semibold mb-1.5">Estado procesal</label>',
    '        <select id="lex-status" class="h-10 w-full px-3 rounded-xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer transition">',
    '          <option value="En trámite">En trámite</option>',
    '          <option value="Audiencia programada">Audiencia programada</option>',
    '          <option value="Sentencia">Sentencia</option>',
    '          <option value="Archivado">Archivado</option>',
    '        </select>',
    '      </div>',
    '      <div>',
    '        <label for="lex-date" class="block text-xs leading-5 font-semibold mb-1.5">Próxima audiencia y hora <span class="text-danger-text">*</span></label>',
    '        <div class="grid grid-cols-[1fr_6.75rem] gap-2">',
    '          <input id="lex-date" type="text" readonly required placeholder="Fecha..." class="h-10 w-full px-3 rounded-xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '          <input id="lex-time" type="time" value="09:00" aria-label="Hora de audiencia (opcional)" class="h-10 w-full px-2.5 rounded-xl border border-border bg-surface text-text text-xs font-mono focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '        </div>',
    '      </div>',
    '      <div class="sm:pt-[26px]">',
    '        <button type="submit" class="h-10 w-full inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-primary text-primary-contrast hover:bg-primary-hover shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition text-xs font-bold">',
    '          ' + ICON_PLUS + '<span>Agregar expediente</span>',
    '        </button>',
    '      </div>',
    '    </div>',
    '  </form>',
    '',
    '  <!-- Barra de búsqueda y contador -->',
    '  <div class="flex flex-wrap items-center justify-between gap-3">',
    '    <div class="flex flex-wrap items-center gap-2 flex-1 min-w-[240px] max-w-md">',
    '      <div class="relative flex-1 min-w-[200px]">',
    '        <label for="lex-search" class="sr-only">Buscar expediente</label>',
    '        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">' + ICON_SEARCH + '</span>',
    '        <input id="lex-search" type="search" placeholder="Filtrar por expediente, cliente o juzgado..." class="h-10 w-full pl-9 pr-3 rounded-xl border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary transition" />',
    '      </div>',
    '      <button id="lex-clear-search" type="button" class="hidden h-10 px-3.5 rounded-xl border border-border bg-secondary text-secondary-contrast hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-xs font-semibold transition">Limpiar</button>',
    '    </div>',
    '    <span id="lex-count" class="inline-flex items-center whitespace-nowrap px-3 py-1 rounded-full bg-surface-subtle border border-border text-xs font-medium text-text-muted"></span>',
    '  </div>',
    '',
    '  <!-- Tabla de expedientes -->',
    '  <div class="overflow-x-auto rounded-2xl border border-border bg-surface">',
    '    <table class="w-full text-left text-sm border-collapse">',
    '      <thead class="bg-surface-subtle border-b border-border text-xs uppercase tracking-wider text-text-muted">',
    '        <tr>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold whitespace-nowrap">N° Expediente</th>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold">Cliente</th>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold">Juzgado / Tribunal</th>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold whitespace-nowrap">Estado procesal</th>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold whitespace-nowrap">Próxima audiencia</th>',
    '          <th scope="col" class="px-4 py-3.5 font-semibold text-right whitespace-nowrap">Acciones</th>',
    '        </tr>',
    '      </thead>',
    '      <tbody id="lex-table-body" class="divide-y divide-border"></tbody>',
    '    </table>',
    '  </div>',
    '  <div id="lex-pagination"></div>',
    '</div>',
    '',
    '<!-- Modal accesible de detalle -->',
    '<div id="lex-detail-modal" class="hidden fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">',
    '  <div data-lex-backdrop class="flex min-h-full items-center justify-center p-4">',
    '    <div role="dialog" aria-modal="true" aria-labelledby="lex-detail-title" class="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-elevated space-y-5">',
    '      <div class="flex items-center justify-between border-b border-border pb-3">',
    '        <div>',
    '          <span class="font-mono text-[11px] uppercase tracking-wider text-primary-text font-semibold">Ficha Judicial</span>',
    '          <h3 id="lex-detail-title" class="text-[18px] font-bold">Detalle del Expediente</h3>',
    '        </div>',
    '        <button id="lex-detail-close" type="button" class="px-3 py-1.5 rounded-xl border border-border bg-surface-subtle hover:bg-border text-xs font-semibold text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition">Cerrar</button>',
    '      </div>',
    '      <div id="lex-detail-body" class="space-y-3 text-sm"></div>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join("\n");

  // Sincronizar isotipo del panel con tema claro / oscuro
  var panelLogo = document.getElementById("lex-panel-logo");
  var syncPanelLogo = function () {
    if (!panelLogo) return;
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    panelLogo.setAttribute("src", isDark ? LOGO_DARK : LOGO_LIGHT);
  };
  if (typeof MutationObserver !== "undefined") {
    var themeObserver = new MutationObserver(syncPanelLogo);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  // Combobox de Juzgados SV con clase .hidden y control de colisión de viewport
  var courtInput = document.getElementById("lex-court");
  var courtList = document.getElementById("lex-court-list");

  var positionCourtList = function () {
    courtList.style.top = "100%";
    courtList.style.bottom = "auto";
    courtList.style.marginTop = "0.375rem";
    courtList.style.marginBottom = "0";
    var inputRect = courtInput.getBoundingClientRect();
    var listRect = courtList.getBoundingClientRect();
    var spaceBelow = window.innerHeight - inputRect.bottom;
    if (listRect.height + 12 > spaceBelow && inputRect.top > spaceBelow) {
      courtList.style.top = "auto";
      courtList.style.bottom = "100%";
      courtList.style.marginTop = "0";
      courtList.style.marginBottom = "0.375rem";
    }
  };

  var openCourtList = function () {
    courtList.classList.remove("hidden");
    courtInput.setAttribute("aria-expanded", "true");
    positionCourtList();
  };

  var closeCourtList = function () {
    courtList.classList.add("hidden");
    courtInput.setAttribute("aria-expanded", "false");
  };

  var renderCourts = function (filter) {
    var q = (filter || "").trim().toLowerCase();
    var matches = JUZGADOS_SV.filter(function (c) { return !q || c.toLowerCase().indexOf(q) !== -1; });
    courtList.innerHTML = matches.length
      ? matches.map(function (c) {
          return '<li role="option" data-court-opt class="px-3 py-2 hover:bg-surface-subtle cursor-pointer font-medium transition-colors">' + escapeHtml(c) + "</li>";
        }).join("")
      : '<li class="px-3 py-2 text-text-muted">Sin coincidencias</li>';
  };

  courtInput.addEventListener("focus", function () {
    renderCourts(courtInput.value);
    openCourtList();
  });
  courtInput.addEventListener("input", function () {
    renderCourts(courtInput.value);
    openCourtList();
  });
  courtInput.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeCourtList();
    }
  });
  courtList.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-court-opt]");
    if (!opt) return;
    courtInput.value = opt.textContent;
    closeCourtList();
    courtInput.focus();
  });
  document.addEventListener("click", function (e) {
    if (!courtInput.contains(e.target) && !courtList.contains(e.target)) {
      closeCourtList();
    }
  });

  var cases = INITIAL_CASES.slice();
  var tbody = document.getElementById("lex-table-body");
  var searchInput = document.getElementById("lex-search");
  var clearBtn = document.getElementById("lex-clear-search");
  var countEl = document.getElementById("lex-count");
  var detailModal = document.getElementById("lex-detail-modal");
  var detailBody = document.getElementById("lex-detail-body");
  var detailCloseBtn = document.getElementById("lex-detail-close");
  var lastTriggerBtn = null;

  var kpiTotal = document.getElementById("lex-kpi-total");
  var kpiActiveMeta = document.getElementById("lex-kpi-active-meta");
  var kpiTramite = document.getElementById("lex-kpi-tramite");
  var kpiAudiencia = document.getElementById("lex-kpi-audiencia");
  var kpiSentencia = document.getElementById("lex-kpi-sentencia");

  var updateKpis = function () {
    var total = cases.length;
    var activeCount = 0;
    var tramiteCount = 0;
    var audienciaCount = 0;
    var sentenciaCount = 0;

    cases.forEach(function (c) {
      if (c.active) activeCount += 1;
      if (c.status === "En trámite") tramiteCount += 1;
      else if (c.status === "Audiencia programada") audienciaCount += 1;
      else if (c.status === "Sentencia") sentenciaCount += 1;
    });

    if (kpiTotal) kpiTotal.textContent = String(total);
    if (kpiActiveMeta) kpiActiveMeta.textContent = activeCount + (activeCount === 1 ? " activo" : " activos");
    if (kpiTramite) kpiTramite.textContent = String(tramiteCount);
    if (kpiAudiencia) kpiAudiencia.textContent = String(audienciaCount);
    if (kpiSentencia) kpiSentencia.textContent = String(sentenciaCount);
  };

  var currentPage = 1;
  var PAGE_SIZE = 3;

  var renderTable = function () {
    updateKpis();

    var q = (searchInput.value || "").trim().replace(/\s+/g, " ").toLowerCase();
    var filtered = cases.map(function (item, idx) { return { item: item, idx: idx }; }).filter(function (entry) {
      if (!q) return true;
      var it = entry.item;
      return (it.id + " " + it.client + " " + (it.clientMeta || "") + " " + it.court + " " + it.status).toLowerCase().indexOf(q) !== -1;
    });

    clearBtn.classList.toggle("hidden", q.length === 0);
    countEl.textContent = filtered.length + " de " + cases.length + " expedientes";

    if (filtered.length === 0) {
      tbody.innerHTML =
        '<tr>' +
          '<td colspan="6" class="px-4 py-10 text-center">' +
            '<div role="status" aria-live="polite" class="max-w-sm mx-auto space-y-3">' +
              '<p class="text-sm font-medium text-text">Sin coincidencias en expedientes</p>' +
              '<p class="text-xs text-text-muted">No se encontraron registros judiciales para el criterio ingresado.</p>' +
              '<button id="lex-empty-clear" type="button" class="px-3.5 py-2 rounded-xl bg-secondary text-secondary-contrast hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-xs font-semibold transition">Limpiar filtro</button>' +
            '</div>' +
          '</td>' +
        '</tr>';
      if (window.renderPagination) window.renderPagination("lex-pagination", { totalItems: 0, totalPages: 1 });
      var emptyClear = document.getElementById("lex-empty-clear");
      if (emptyClear) {
        emptyClear.addEventListener("click", function () {
          searchInput.value = "";
          currentPage = 1;
          renderTable();
          searchInput.focus();
        });
      }
      return;
    }

    var pageState = window.paginateItems
      ? window.paginateItems(filtered, currentPage, PAGE_SIZE)
      : { items: filtered, currentPage: 1, totalPages: 1, totalItems: filtered.length };
    currentPage = pageState.currentPage;

    tbody.innerHTML = pageState.items.map(function (entry) {
      var item = entry.item;
      var badgeCls = BADGE_CLASSES[item.status] || BADGE_CLASSES["Archivado"];
      var rowCls = "hover:bg-surface-subtle/75 transition-colors" + (item.active ? "" : " opacity-60");
      var toggleIcon = item.active ? ICON_BAN : ICON_TRASH;
      var toggleTitle = item.active ? "Desactivar registro" : "Eliminar registro";
      var toggleCls = item.active
        ? "text-warning-text hover:bg-surface-subtle"
        : "text-danger-text hover:bg-surface-subtle";
      var safeId = escapeHtml(item.id);
      var safeClient = escapeHtml(item.client);
      var safeClientMeta = escapeHtml(item.clientMeta || "Cliente registrado · SV");
      var safeCourt = escapeHtml(item.court);
      var safeStatus = escapeHtml(item.status);
      var safeDate = escapeHtml(item.date);
      var safeTime = escapeHtml(item.time || "09:00");
      var safeWeekday = escapeHtml(getWeekday(item.date));

      return (
        '<tr class="' + rowCls + '">' +
          '<td class="px-4 py-3.5 font-mono text-xs font-semibold whitespace-nowrap">' + safeId + "</td>" +
          '<td class="px-4 py-3.5">' +
            '<div class="font-semibold text-text">' + safeClient + "</div>" +
            '<div class="text-xs text-text-muted">' + safeClientMeta + "</div>" +
          "</td>" +
          '<td class="px-4 py-3.5 text-text-muted max-w-xs">' + safeCourt + "</td>" +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-semibold ' + badgeCls + '">' + safeStatus + "</span>" +
          "</td>" +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<div class="font-mono text-xs font-semibold">' + safeDate + "</div>" +
            '<div class="text-xs text-text-muted">' + (safeWeekday ? safeWeekday + " · " : "") + safeTime + "</div>" +
          "</td>" +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<div class="flex items-center justify-end gap-1">' +
              '<button type="button" data-action="view" data-idx="' + entry.idx + '" title="Ver detalle" aria-label="Ver detalle de ' + safeId + '" class="p-2 rounded-xl text-text-muted hover:text-text hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition">' + ICON_EYE + "</button>" +
              '<button type="button" data-action="edit" data-idx="' + entry.idx + '" title="Editar registro" aria-label="Editar ' + safeId + '" class="p-2 rounded-xl text-text-muted hover:text-primary-text hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition">' + ICON_EDIT + "</button>" +
              '<button type="button" data-action="toggle-delete" data-idx="' + entry.idx + '" title="' + toggleTitle + '" aria-label="' + toggleTitle + " " + safeId + '" class="p-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition ' + toggleCls + '">' + toggleIcon + "</button>" +
            "</div>" +
          "</td>" +
        "</tr>"
      );
    }).join("");

    if (window.renderPagination) {
      window.renderPagination("lex-pagination", pageState, function (nextPage) {
        currentPage = nextPage;
        renderTable();
      });
    }
  };

  var closeDetailModal = function () {
    if (detailModal.classList.contains("hidden")) return;
    detailModal.classList.add("hidden");
    if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
  };

  tbody.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var idx = parseInt(btn.getAttribute("data-idx"), 10);
    var action = btn.getAttribute("data-action");
    var item = cases[idx];
    if (!item) return;

    if (action === "view") {
      lastTriggerBtn = btn;
      var badgeCls = BADGE_CLASSES[item.status] || BADGE_CLASSES["Archivado"];
      var activeBadge = item.active
        ? '<span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success text-success-contrast">Activo</span>'
        : '<span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-semibold bg-surface-subtle border border-border text-text-muted">Inactivo</span>';

      var safeId = escapeHtml(item.id);
      var safeClient = escapeHtml(item.client);
      var safeClientMeta = escapeHtml(item.clientMeta || "Cliente registrado · SV");
      var safeCourt = escapeHtml(item.court);
      var safeStatus = escapeHtml(item.status);
      var safeDate = escapeHtml(item.date);
      var safeTime = escapeHtml(item.time || "09:00");
      var safeWeekday = escapeHtml(getWeekday(item.date));

      detailBody.innerHTML = [
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-surface-subtle border border-border">',
        '  <div><p class="text-[11px] uppercase tracking-wider text-text-muted font-semibold">N° Expediente</p><p class="font-mono text-sm font-bold mt-0.5">' + safeId + "</p></div>",
        '  <div class="flex flex-wrap items-center gap-1.5">' + activeBadge + '<span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-semibold ' + badgeCls + '">' + safeStatus + "</span></div>",
        "</div>",
        '<div class="grid sm:grid-cols-2 gap-3">',
        '  <div class="p-3.5 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted font-semibold">Cliente</p><p class="text-sm font-semibold mt-0.5">' + safeClient + '</p><p class="text-xs text-text-muted mt-0.5">' + safeClientMeta + "</p></div>",
        '  <div class="p-3.5 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted font-semibold">Próxima audiencia</p><p class="font-mono text-sm font-semibold mt-0.5">' + safeDate + '</p><p class="text-xs text-text-muted mt-0.5">' + (safeWeekday ? safeWeekday + " · " : "") + safeTime + "</p></div>",
        "</div>",
        '<div class="p-3.5 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted font-semibold">Juzgado / Tribunal</p><p class="text-sm font-medium mt-0.5">' + safeCourt + "</p></div>"
      ].join("");

      detailModal.classList.remove("hidden");
      detailCloseBtn.focus();
    } else if (action === "edit") {
      window.location.href = "./templates/04-lexium-legal/components/expediente-form.html?id=" + encodeURIComponent(item.id);
    } else if (action === "toggle-delete") {
      if (item.active) {
        item.active = false;
      } else {
        cases.splice(idx, 1);
      }
      renderTable();
    }
  });

  detailCloseBtn.addEventListener("click", closeDetailModal);
  detailModal.addEventListener("click", function (e) {
    if (e.target === detailModal || e.target.hasAttribute("data-lex-backdrop")) {
      closeDetailModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !detailModal.classList.contains("hidden")) {
      closeDetailModal();
    }
  });

  searchInput.addEventListener("input", function () {
    currentPage = 1;
    renderTable();
  });
  clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    currentPage = 1;
    renderTable();
    searchInput.focus();
  });

  document.getElementById("lexium-case-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var idVal = document.getElementById("lex-id").value.trim();
    var clientVal = document.getElementById("lex-client").value.trim();
    var courtVal = courtInput.value.trim();
    var statusVal = document.getElementById("lex-status").value;
    var dateVal = document.getElementById("lex-date").value.trim();
    var timeEl = document.getElementById("lex-time");
    var timeVal = (timeEl && timeEl.value ? timeEl.value.trim() : "") || "09:00";

    if (!idVal || !clientVal || !courtVal || !dateVal) {
      if (!dateVal) document.getElementById("lex-date").focus();
      return;
    }

    cases.unshift({
      id: idVal,
      client: clientVal,
      clientMeta: "Registro directo · El Salvador",
      court: courtVal,
      status: statusVal,
      date: dateVal,
      time: timeVal,
      active: true
    });
    e.target.reset();
    if (timeEl) timeEl.value = "09:00";
    currentPage = 1;
    renderTable();
  });

  if (window.initDatepicker) {
    window.initDatepicker("lex-date");
  }

  if (window.initSmoothPlaceholder) {
    window.initSmoothPlaceholder("lex-id", [
      "EXP-2026-0201",
      "EXP-2026-0142",
      "EXP-2025-0871"
    ]);
    window.initSmoothPlaceholder("lex-client", [
      "Grupo Industrial Cuscatlán, S.A.",
      "María Elena Martínez",
      "Inversiones del Oriente, S.A."
    ]);
  }

  if (window.initHoverSuggestions) {
    window.initHoverSuggestions("lex-client", [
      { label: "Grupo Industrial Cuscatlán, S.A.", value: "Grupo Industrial Cuscatlán, S.A.", meta: "Corporativo" },
      { label: "María Elena Martínez", value: "María Elena Martínez", meta: "Familia" },
      { label: "Inversiones del Oriente, S.A.", value: "Inversiones del Oriente, S.A.", meta: "Laboral" },
      { label: "Carlos Alberto Ramos", value: "Carlos Alberto Ramos", meta: "Penal" }
    ]);
    window.initHoverSuggestions("lex-search", [
      { label: "EXP-2026-0142", value: "EXP-2026-0142", meta: "Expediente" },
      { label: "EXP-2026-0098", value: "EXP-2026-0098", meta: "Expediente" },
      { label: "Grupo Industrial Cuscatlán, S.A.", value: "Grupo Industrial Cuscatlán, S.A.", meta: "Cliente" },
      { label: "Juzgado de Familia de San Salvador", value: "Juzgado de Familia", meta: "Juzgado" }
    ]);
  }

  renderTable();
})();
