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

    var templateLogo = document.getElementById("template-logo");
    var applyTemplate = function (id) {
      var found = registry.find(function (t) { return t.id === id; }) || registry[0];
      if (!found) return;
      if (themeLink) themeLink.setAttribute("href", found.themePath);
      if (templateDesc) templateDesc.textContent = found.description + " (" + found.fontLabel + ")";
      if (templateLogo && found.logoPath) {
        templateLogo.setAttribute("src", found.logoPath);
        templateLogo.classList.remove("hidden");
      }
      root.setAttribute("data-design", found.id);
      var lexiumPanel = document.getElementById("lexium-preview-container");
      if (lexiumPanel) lexiumPanel.hidden = found.id !== "04-lexium-legal";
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
        if (templateLogo && registry[0] && registry[0].logoPath) templateLogo.setAttribute("src", registry[0].logoPath);
      } else {
        root.setAttribute("data-theme", "dark");
        themeToggle.setAttribute("aria-pressed", "true");
        themeToggle.textContent = "Tema claro";
        if (templateLogo && registry[0] && registry[0].logoDarkPath) templateLogo.setAttribute("src", registry[0].logoDarkPath);
      }
    });
  }

  // 3. Combobox con filtrado y cierre al hacer clic fuera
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

  // 6. Toast y copiar tokens CSS
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var showToast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("opacity-0", "translate-y-2", "pointer-events-none");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("opacity-0", "translate-y-2", "pointer-events-none");
    }, 2000);
  };

  document.querySelectorAll("[data-copy]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var val = chip.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          showToast("Copiado: " + val);
        }).catch(function () {
          showToast("Token: " + val);
        });
      } else {
        showToast("Token: " + val);
      }
    });
  });

  // 7. Filtro global de secciones de la guía
  var filterGuide = document.getElementById("filter-guide");
  var guideCards = Array.prototype.slice.call(document.querySelectorAll("[data-guide-item]"));
  var globalEmpty = document.getElementById("global-empty");
  if (filterGuide) {
    filterGuide.addEventListener("input", function (e) {
      var term = (e.target.value || "").trim().toLowerCase();
      var visible = 0;
      guideCards.forEach(function (card) {
        var text = (card.textContent + " " + (card.getAttribute("data-guide-item") || "")).toLowerCase();
        var match = !term || text.indexOf(term) !== -1;
        card.hidden = !match;
        if (match) visible += 1;
      });
      if (globalEmpty) globalEmpty.hidden = visible > 0;
    });
  }

  // 8. Feedback de jerarquía de botones
  var btnFeedback = document.getElementById("btn-feedback");
  document.querySelectorAll("[data-btn-role]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btnFeedback) btnFeedback.textContent = btn.getAttribute("data-btn-role");
    });
  });

  // 9. Datepicker del catálogo
  if (window.initDatepicker) {
    window.initDatepicker("date-demo");
  }

  // 10. Mejoras de inputs (placeholder suave y sugerencias al hover/focus)
  if (window.initSmoothPlaceholder) {
    window.initSmoothPlaceholder("input-demo", [
      "Ej. Portal Clientes",
      "Ej. Sistema ERP Corporativo",
      "Ej. Lexium Gestión Legal"
    ]);
  }
  if (window.initHoverSuggestions) {
    window.initHoverSuggestions("table-search", [
      { label: "Combobox", value: "Combobox", meta: "Pickers" },
      { label: "Datepicker", value: "Datepicker", meta: "Pickers" },
      { label: "Tabla con Estado Vacío", value: "Tabla", meta: "Datos" },
      { label: "Listo", value: "Listo", meta: "Estado" },
      { label: "Activo", value: "Activo", meta: "Estado" }
    ]);
  }
})();
