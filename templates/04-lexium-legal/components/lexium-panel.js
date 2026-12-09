(function () {
  var container = document.getElementById("lexium-preview-container");
  if (!container) return;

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
    "Audiencia programada": "bg-warning text-white",
    "Sentencia": "bg-success text-white",
    "Archivado": "bg-surface-subtle border border-border text-text-muted"
  };

  var ICON_EYE = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_EDIT = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  var ICON_BAN = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>';
  var ICON_TRASH = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';

  var INITIAL_CASES = [
    { id: "EXP-2026-0142", client: "Grupo Industrial Cuscatlán, S.A.", court: "Juzgado 1° de lo Civil y Mercantil, San Salvador", status: "Audiencia programada", date: "2026-12-18", active: true },
    { id: "EXP-2026-0098", client: "María Elena Martínez", court: "Juzgado de Familia de San Salvador", status: "En trámite", date: "2027-01-09", active: true },
    { id: "EXP-2025-0871", client: "Inversiones del Oriente, S.A.", court: "Juzgado de lo Laboral, San Miguel", status: "Sentencia", date: "2026-11-28", active: true },
    { id: "EXP-2025-0510", client: "Carlos Alberto Ramos", court: "Juzgado 1° de Instrucción, Santa Ana", status: "Archivado", date: "2026-09-14", active: false }
  ];

  container.innerHTML = [
    '<div class="p-6 rounded-2xl border border-border bg-surface shadow-sm space-y-6">',
    '  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">',
    '    <div class="flex items-center gap-3">',
    '      <img src="./templates/04-lexium-legal/assets/Lexium_Identidad_Marca_SaaS/Isotipo/Lexium_Isotipo_Fondo_Claro.jpg" alt="Lexium" class="w-10 h-10 rounded-xl object-cover border border-border" />',
    '      <div>',
    '        <h2 class="text-lg font-bold">Lexium — Gestión de Expedientes (El Salvador)</h2>',
    '        <p class="text-xs text-text-muted">Módulo específico del sistema legal: registro rápido, juzgados SV y control procesal.</p>',
    '      </div>',
    '    </div>',
    '    <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-contrast">Legal SaaS · SV</span>',
    '  </div>',
    '  <form id="lexium-case-form" class="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-xl bg-surface border border-border">',
    '    <div class="space-y-1">',
    '      <label for="lex-id" class="block text-xs font-medium">N° Expediente</label>',
    '      <input id="lex-id" type="text" required placeholder="EXP-2026-0201" class="w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary" />',
    '    </div>',
    '    <div class="space-y-1">',
    '      <label for="lex-client" class="block text-xs font-medium">Cliente</label>',
    '      <input id="lex-client" type="text" required placeholder="Nombre o razón social" class="w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary" />',
    '    </div>',
    '    <div class="space-y-1 relative">',
    '      <label for="lex-court" class="block text-xs font-medium">Juzgado / Tribunal (SV)</label>',
    '      <input id="lex-court" type="text" required autocomplete="off" placeholder="Filtrar juzgado..." class="w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary" />',
    '      <ul id="lex-court-list" hidden class="absolute z-20 mt-1 w-full rounded-md border border-border bg-surface shadow-md max-h-44 overflow-auto text-xs"></ul>',
    '    </div>',
    '    <div class="space-y-1">',
    '      <label for="lex-status" class="block text-xs font-medium">Estado procesal</label>',
    '      <select id="lex-status" class="w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary">',
    '        <option value="En trámite">En trámite</option>',
    '        <option value="Audiencia programada">Audiencia programada</option>',
    '        <option value="Sentencia">Sentencia</option>',
    '        <option value="Archivado">Archivado</option>',
    '      </select>',
    '    </div>',
    '    <div class="space-y-1 flex flex-col justify-between">',
    '      <div class="space-y-1">',
    '        <label for="lex-date" class="block text-xs font-medium">Próxima audiencia</label>',
    '        <input id="lex-date" type="text" readonly required placeholder="Seleccionar fecha..." class="w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary" />',
    '      </div>',
    '      <button type="submit" class="mt-2 w-full px-4 py-2 rounded-xl bg-primary text-primary-contrast hover:bg-primary-hover shadow-sm transition text-xs font-semibold">Agregar expediente</button>',
    '    </div>',
    '  </form>',
    '  <div class="flex flex-wrap items-center justify-between gap-3">',
    '    <div class="flex items-center gap-2">',
    '      <label for="lex-search" class="sr-only">Buscar expediente</label>',
    '      <input id="lex-search" type="search" placeholder="Buscar por expediente, cliente o juzgado..." class="w-72 max-w-full px-3 py-2 rounded-md border border-border bg-surface text-text text-sm focus:outline-none focus:ring-2 focus:ring-primary" />',
    '      <button id="lex-clear-search" type="button" hidden class="px-3 py-2 rounded-md bg-secondary text-secondary-contrast text-xs font-medium">Limpiar</button>',
    '    </div>',
    '    <span id="lex-count" class="text-xs text-text-muted"></span>',
    '  </div>',
    '  <div class="overflow-x-auto rounded-xl border border-border shadow-sm">',
    '    <table class="w-full text-left text-sm border-collapse">',
    '      <thead class="bg-surface-subtle border-b border-border text-text-muted">',
    '        <tr>',
    '          <th scope="col" class="px-4 py-3 font-medium">N° Expediente</th>',
    '          <th scope="col" class="px-4 py-3 font-medium">Cliente</th>',
    '          <th scope="col" class="px-4 py-3 font-medium">Juzgado / Tribunal</th>',
    '          <th scope="col" class="px-4 py-3 font-medium">Estado procesal</th>',
    '          <th scope="col" class="px-4 py-3 font-medium">Próxima audiencia</th>',
    '          <th scope="col" class="px-4 py-3 font-medium text-right">Acciones</th>',
    '        </tr>',
    '      </thead>',
    '      <tbody id="lex-table-body" class="divide-y divide-border"></tbody>',
    '    </table>',
    '  </div>',
    '</div>',
    '<div id="lex-detail-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">',
    '  <div class="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 shadow-xl space-y-5">',
    '    <div class="flex items-center justify-between border-b border-border pb-2">',
    '      <h3 class="text-base font-bold">Detalle del Expediente</h3>',
    '      <button id="lex-detail-close" type="button" class="px-2 py-1 rounded-md text-xs text-text-muted hover:bg-surface-subtle">Cerrar</button>',
    '    </div>',
    '    <div id="lex-detail-body" class="space-y-2 text-sm"></div>',
    '  </div>',
    '</div>'
  ].join("\n");

  var courtInput = document.getElementById("lex-court");
  var courtList = document.getElementById("lex-court-list");
  var renderCourts = function (filter) {
    var q = (filter || "").trim().toLowerCase();
    var matches = JUZGADOS_SV.filter(function (c) { return !q || c.toLowerCase().indexOf(q) !== -1; });
    courtList.innerHTML = matches.length
      ? matches.map(function (c) { return '<li data-court-opt class="px-3 py-2 hover:bg-surface-subtle cursor-pointer">' + c + "</li>"; }).join("")
      : '<li class="px-3 py-2 text-text-muted">Sin coincidencias</li>';
  };
  courtInput.addEventListener("focus", function () { renderCourts(courtInput.value); courtList.hidden = false; });
  courtInput.addEventListener("input", function () { renderCourts(courtInput.value); courtList.hidden = false; });
  courtList.addEventListener("click", function (e) {
    var opt = e.target.closest("[data-court-opt]");
    if (!opt) return;
    courtInput.value = opt.textContent;
    courtList.hidden = true;
  });
  document.addEventListener("click", function (e) {
    if (!courtInput.contains(e.target) && !courtList.contains(e.target)) courtList.hidden = true;
  });

  var cases = INITIAL_CASES.slice();
  var tbody = document.getElementById("lex-table-body");
  var searchInput = document.getElementById("lex-search");
  var clearBtn = document.getElementById("lex-clear-search");
  var countEl = document.getElementById("lex-count");
  var detailModal = document.getElementById("lex-detail-modal");
  var detailBody = document.getElementById("lex-detail-body");

  var renderTable = function () {
    var q = (searchInput.value || "").trim().toLowerCase();
    var filtered = cases.map(function (item, idx) { return { item: item, idx: idx }; }).filter(function (entry) {
      if (!q) return true;
      var it = entry.item;
      return (it.id + " " + it.client + " " + it.court + " " + it.status).toLowerCase().indexOf(q) !== -1;
    });
    clearBtn.hidden = q.length === 0;
    countEl.textContent = filtered.length + " de " + cases.length + " expedientes";

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="px-4 py-6 text-center space-y-2"><p class="text-sm text-text-muted">No hay expedientes que coincidan con el filtro.</p><button id="lex-empty-clear" type="button" class="px-3 py-1.5 rounded-md bg-secondary text-secondary-contrast text-xs font-medium">Limpiar filtro</button></td></tr>';
      var emptyClear = document.getElementById("lex-empty-clear");
      if (emptyClear) emptyClear.addEventListener("click", function () { searchInput.value = ""; renderTable(); searchInput.focus(); });
      return;
    }

    tbody.innerHTML = filtered.map(function (entry) {
      var item = entry.item;
      var badgeCls = BADGE_CLASSES[item.status] || BADGE_CLASSES["Archivado"];
      var rowOpacity = item.active ? "" : " opacity-60";
      var toggleIcon = item.active ? ICON_BAN : ICON_TRASH;
      var toggleTitle = item.active ? "Desactivar registro" : "Eliminar registro";
      var toggleCls = item.active ? "text-warning hover:bg-surface-subtle" : "text-danger hover:bg-surface-subtle";
      return '<tr class="' + rowOpacity + '">' +
        '<td class="px-4 py-3 font-mono text-xs font-medium">' + item.id + '</td>' +
        '<td class="px-4 py-3 font-medium">' + item.client + '</td>' +
        '<td class="px-4 py-3 text-text-muted">' + item.court + '</td>' +
        '<td class="px-4 py-3"><span class="inline-flex items-center whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-medium ' + badgeCls + '">' + item.status + '</span></td>' +
        '<td class="px-4 py-3 font-mono text-xs">' + item.date + '</td>' +
        '<td class="px-4 py-3"><div class="flex items-center justify-end gap-1">' +
          '<button type="button" data-action="view" data-idx="' + entry.idx + '" title="Ver detalle" aria-label="Ver detalle" class="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-subtle transition">' + ICON_EYE + '</button>' +
          '<button type="button" data-action="edit" data-idx="' + entry.idx + '" title="Editar registro" aria-label="Editar registro" class="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-surface-subtle transition">' + ICON_EDIT + '</button>' +
          '<button type="button" data-action="toggle-delete" data-idx="' + entry.idx + '" title="' + toggleTitle + '" aria-label="' + toggleTitle + '" class="p-1.5 rounded-lg transition ' + toggleCls + '">' + toggleIcon + '</button>' +
        '</div></td>' +
        '</tr>';
    }).join("");
  };

  tbody.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var idx = parseInt(btn.getAttribute("data-idx"), 10);
    var action = btn.getAttribute("data-action");
    var item = cases[idx];
    if (!item) return;

    if (action === "view") {
      var badgeCls = BADGE_CLASSES[item.status] || BADGE_CLASSES["Archivado"];
      var activeBadge = item.active
        ? '<span class="px-2 py-0.5 rounded-full text-xs font-medium bg-success text-white">Activo</span>'
        : '<span class="px-2 py-0.5 rounded-full text-xs font-medium bg-surface-subtle border border-border text-text-muted">Inactivo</span>';
      detailBody.innerHTML = [
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-surface-subtle border border-border">',
        '  <div><p class="text-[11px] uppercase tracking-wider text-text-muted">N° Expediente</p><p class="font-mono text-sm font-bold">' + item.id + '</p></div>',
        '  <div class="flex items-center gap-1.5">' + activeBadge + '<span class="px-2.5 py-0.5 rounded-full text-xs font-medium ' + badgeCls + '">' + item.status + '</span></div>',
        '</div>',
        '<div class="grid sm:grid-cols-2 gap-3">',
        '  <div class="p-3 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted">Cliente</p><p class="text-sm font-medium mt-0.5">' + item.client + '</p></div>',
        '  <div class="p-3 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted">Próxima audiencia</p><p class="font-mono text-sm font-medium mt-0.5">' + item.date + '</p></div>',
        '</div>',
        '<div class="p-3 rounded-xl border border-border bg-bg"><p class="text-[11px] uppercase tracking-wider text-text-muted">Juzgado / Tribunal</p><p class="text-sm mt-0.5">' + item.court + '</p></div>'
      ].join("");
      detailModal.classList.remove("hidden");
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

  document.getElementById("lex-detail-close").addEventListener("click", function () { detailModal.classList.add("hidden"); });

  searchInput.addEventListener("input", renderTable);
  clearBtn.addEventListener("click", function () { searchInput.value = ""; renderTable(); searchInput.focus(); });

  document.getElementById("lexium-case-form").addEventListener("submit", function (e) {
    e.preventDefault();
    cases.unshift({
      id: document.getElementById("lex-id").value.trim(),
      client: document.getElementById("lex-client").value.trim(),
      court: courtInput.value.trim(),
      status: document.getElementById("lex-status").value,
      date: document.getElementById("lex-date").value,
      active: true
    });
    e.target.reset();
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
