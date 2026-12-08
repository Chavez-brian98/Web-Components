(function () {
  var root = document.documentElement;
  var themeLink = document.getElementById("active-template-theme");
  var templateSelect = document.getElementById("template-select");
  var templateDesc = document.getElementById("template-description");
  var themeToggle = document.getElementById("theme-toggle");

  // 1. Selector de plantillas escalable (20+ sistemas)
  var registry = window.TEMPLATES_REGISTRY || [];
  if (templateSelect && registry.length > 0) {
    registry.forEach(function (tpl) {
      var opt = document.createElement("option");
      opt.value = tpl.id;
      opt.textContent = tpl.name;
      templateSelect.appendChild(opt);
    });

    var applyTemplate = function (id) {
      var found = registry.find(function (t) { return t.id === id; }) || registry[0];
      if (!found) return;
      if (themeLink) themeLink.setAttribute("href", found.themePath);
      if (templateDesc) templateDesc.textContent = found.description + " (" + found.fontLabel + ")";
      root.setAttribute("data-design", found.id);
    };

    templateSelect.addEventListener("change", function (e) {
      applyTemplate(e.target.value);
    });
    applyTemplate(registry[0].id);
  }

  // 2. Tema claro / oscuro
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        themeToggle.setAttribute("aria-pressed", "false");
        themeToggle.textContent = "Tema oscuro";
      } else {
        root.setAttribute("data-theme", "dark");
        themeToggle.setAttribute("aria-pressed", "true");
        themeToggle.textContent = "Tema claro";
      }
    });
  }

  // 3. Galería de iconos SVG inline
  var iconsGrid = document.getElementById("icons-gallery");
  if (iconsGrid && window.ICONS) {
    Object.keys(window.ICONS).forEach(function (key) {
      var card = document.createElement("div");
      card.className = "flex flex-col items-center justify-center gap-2 p-3 rounded-md border border-border bg-surface-subtle text-text";
      card.innerHTML = window.ICONS[key] + '<span class="text-xs font-mono text-text-muted">' + key + "</span>";
      iconsGrid.appendChild(card);
    });
  }

  // 4. Combobox con filtrado y cierre al hacer clic fuera
  var comboInput = document.getElementById("combo-input");
  var comboList = document.getElementById("combo-list");
  var comboEmpty = document.getElementById("combo-empty");
  if (comboInput && comboList) {
    var comboOptions = Array.prototype.slice.call(comboList.querySelectorAll("[data-combo-option]"));
    var openCombo = function () { comboList.hidden = false; };
    var closeCombo = function () { comboList.hidden = true; };

    comboInput.addEventListener("focus", openCombo);
    comboInput.addEventListener("input", function () {
      openCombo();
      var q = comboInput.value.trim().toLowerCase();
      var matches = 0;
      comboOptions.forEach(function (opt) {
        var visible = !q || opt.textContent.toLowerCase().indexOf(q) !== -1;
        opt.hidden = !visible;
        if (visible) matches += 1;
      });
      if (comboEmpty) comboEmpty.hidden = matches > 0;
    });

    comboOptions.forEach(function (opt) {
      opt.addEventListener("click", function () {
        comboInput.value = opt.textContent.trim();
        closeCombo();
      });
    });

    document.addEventListener("click", function (e) {
      if (!comboInput.contains(e.target) && !comboList.contains(e.target)) {
        closeCombo();
      }
    });
  }

  // 5. Tabla con búsqueda rápida y estado vacío (02-estado-vacio-tabla.md)
  var searchInput = document.getElementById("table-search");
  var clearBtn = document.getElementById("clear-search");
  var emptyClearBtn = document.getElementById("empty-clear-search");
  var emptyRow = document.getElementById("table-empty-row");
  var dataRows = Array.prototype.slice.call(document.querySelectorAll("#catalog-table-body tr[data-row]"));

  var normalize = function (str) {
    return (str || "").trim().replace(/\s+/g, " ").toLowerCase();
  };

  var filterTable = function () {
    if (!searchInput) return;
    var query = normalize(searchInput.value);
    var visibleCount = 0;

    dataRows.forEach(function (row) {
      var text = normalize(row.textContent);
      var match = !query || text.indexOf(query) !== -1;
      row.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (emptyRow) emptyRow.hidden = visibleCount > 0;
    if (clearBtn) clearBtn.hidden = query.length === 0;
  };

  var clearFilter = function () {
    if (!searchInput) return;
    searchInput.value = "";
    filterTable();
    searchInput.focus();
  };

  if (searchInput) searchInput.addEventListener("input", filterTable);
  if (clearBtn) clearBtn.addEventListener("click", clearFilter);
  if (emptyClearBtn) emptyClearBtn.addEventListener("click", clearFilter);
  filterTable();
})();
