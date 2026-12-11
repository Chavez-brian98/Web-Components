(function () {
  var root = document.documentElement;
  var themeLink = document.getElementById("active-template-theme");
  var templateSelect = document.getElementById("template-select");
  var templateDesc = document.getElementById("template-description");
  var templateLogo = document.getElementById("template-logo");
  var themeToggle = document.getElementById("theme-toggle");
  var themeToggleIcon = document.getElementById("theme-toggle-icon");
  var themeToggleLabel = document.getElementById("theme-toggle-label");

  var escapeHtml = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  var ICON_SUN_SM =
    '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var ICON_MOON_SM =
    '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  // 1. Selector de plantillas escalable
  var registry = window.TEMPLATES_REGISTRY || [];
  var activeTemplate = registry[0] || null;

  var syncHeaderLogo = function () {
    if (!templateLogo || !activeTemplate) return;
    var isDark = root.getAttribute("data-theme") === "dark";
    var src = isDark && activeTemplate.logoDarkPath ? activeTemplate.logoDarkPath : activeTemplate.logoPath;
    if (src) {
      templateLogo.setAttribute("src", src);
      templateLogo.classList.remove("hidden");
    }
  };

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
      activeTemplate = found;
      if (themeLink) themeLink.setAttribute("href", found.themePath);
      if (templateDesc) templateDesc.textContent = found.description + " (" + found.fontLabel + ")";
      syncHeaderLogo();
      root.setAttribute("data-design", found.id);
      var lexiumPanel = document.getElementById("lexium-preview-container");
      if (lexiumPanel) {
        lexiumPanel.classList.toggle("hidden", found.id !== "04-lexium-legal");
      }
    };

    templateSelect.addEventListener("change", function (e) {
      applyTemplate(e.target.value);
    });
    applyTemplate(registry[0].id);
  }

  // 2. Tema claro / oscuro con icono SVG sol/luna
  var syncThemeButton = function (isDark) {
    if (!themeToggle) return;
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (themeToggleIcon) {
      themeToggleIcon.innerHTML = isDark ? ICON_SUN_SM : ICON_MOON_SM;
    }
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? "Tema claro" : "Tema oscuro";
    } else {
      themeToggle.textContent = isDark ? "Tema claro" : "Tema oscuro";
    }
    syncHeaderLogo();
  };

  if (themeToggle) {
    syncThemeButton(root.getAttribute("data-theme") === "dark");
    themeToggle.addEventListener("click", function () {
      var isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        syncThemeButton(false);
      } else {
        root.setAttribute("data-theme", "dark");
        syncThemeButton(true);
      }
    });
  }

  // 3. Combobox con filtrado, viewport seguro, Escape y clic fuera
  var comboInput = document.getElementById("combo-input");
  var comboList = document.getElementById("combo-list");
  var comboEmpty = document.getElementById("combo-empty");
  if (comboInput && comboList) {
    var comboOptions = Array.prototype.slice.call(comboList.querySelectorAll("[data-combo-option]"));

    var positionComboList = function () {
      comboList.style.top = "100%";
      comboList.style.bottom = "auto";
      comboList.style.marginTop = "0.375rem";
      comboList.style.marginBottom = "0";
      var inputRect = comboInput.getBoundingClientRect();
      var listRect = comboList.getBoundingClientRect();
      var spaceBelow = window.innerHeight - inputRect.bottom;
      if (listRect.height + 12 > spaceBelow && inputRect.top > spaceBelow) {
        comboList.style.top = "auto";
        comboList.style.bottom = "100%";
        comboList.style.marginTop = "0";
        comboList.style.marginBottom = "0.375rem";
      }
    };

    var openCombo = function () {
      comboList.classList.remove("hidden");
      comboInput.setAttribute("aria-expanded", "true");
      positionComboList();
    };
    var closeCombo = function () {
      comboList.classList.add("hidden");
      comboInput.setAttribute("aria-expanded", "false");
    };

    comboInput.addEventListener("focus", openCombo);
    comboInput.addEventListener("input", function () {
      var q = comboInput.value.trim().toLowerCase();
      var matches = 0;
      comboOptions.forEach(function (opt) {
        var visible = !q || opt.textContent.toLowerCase().indexOf(q) !== -1;
        opt.classList.toggle("hidden", !visible);
        if (visible) matches += 1;
      });
      if (comboEmpty) comboEmpty.classList.toggle("hidden", matches > 0);
      openCombo();
    });

    comboInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeCombo();
      }
    });

    comboOptions.forEach(function (opt) {
      opt.addEventListener("click", function () {
        comboInput.value = opt.textContent.trim();
        closeCombo();
        comboInput.focus();
      });
    });

    document.addEventListener("click", function (e) {
      if (!comboInput.contains(e.target) && !comboList.contains(e.target)) {
        closeCombo();
      }
    });
  }

  // 4. Validación accesible en vivo del input con aria-invalid (#input-error-demo)
  var errorInputDemo = document.getElementById("input-error-demo");
  var errorMsgDemo = document.getElementById("input-error-msg");
  if (errorInputDemo && errorMsgDemo) {
    errorInputDemo.addEventListener("input", function () {
      var val = errorInputDemo.value.trim();
      var isValid = /^EXP-\d{4}-\d{4}$/i.test(val);
      errorInputDemo.setAttribute("aria-invalid", isValid ? "false" : "true");
      if (isValid) {
        errorInputDemo.classList.remove("border-danger", "focus:ring-danger");
        errorInputDemo.classList.add("border-success", "focus:ring-primary");
        errorMsgDemo.classList.remove("text-danger-text");
        errorMsgDemo.classList.add("text-success-text");
        errorMsgDemo.textContent = "✓ Código judicial válido.";
      } else {
        errorInputDemo.classList.remove("border-success", "focus:ring-primary");
        errorInputDemo.classList.add("border-danger", "focus:ring-danger");
        errorMsgDemo.classList.remove("text-success-text");
        errorMsgDemo.classList.add("text-danger-text");
        errorMsgDemo.textContent = "Formato requerido: EXP-AAAA-NNNN.";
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
      row.classList.toggle("hidden", !match);
      if (match) visibleCount += 1;
    });

    if (emptyRow) emptyRow.classList.toggle("hidden", visibleCount > 0);
    if (clearBtn) clearBtn.classList.toggle("hidden", query.length === 0);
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

  // 6. Toast superior derecho y copiado de tokens CSS
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var showToast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("opacity-0", "-translate-y-2", "pointer-events-none");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add("opacity-0", "-translate-y-2", "pointer-events-none");
    }, 2200);
  };

  document.querySelectorAll("[data-copy]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var val = chip.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          showToast("✓ Token copiado: " + val);
        }).catch(function () {
          showToast("Token: " + val);
        });
      } else {
        showToast("Token: " + val);
      }
    });
  });

  // 7. Filtro global de secciones de la guía + atajo de teclado "/" + banner #global-empty
  var filterGuide = document.getElementById("filter-guide");
  var guideCards = Array.prototype.slice.call(document.querySelectorAll("[data-guide-item]"));
  var globalEmpty = document.getElementById("global-empty");
  var globalEmptyReset = document.getElementById("global-empty-reset");

  var applyGuideFilter = function () {
    if (!filterGuide) return;
    var term = (filterGuide.value || "").trim().toLowerCase();
    var visible = 0;
    guideCards.forEach(function (card) {
      var text = (card.textContent + " " + (card.getAttribute("data-guide-item") || "")).toLowerCase();
      var match = !term || text.indexOf(term) !== -1;
      card.classList.toggle("hidden", !match);
      if (match) visible += 1;
    });
    if (globalEmpty) {
      globalEmpty.classList.toggle("hidden", visible > 0);
    }
  };

  if (filterGuide) {
    filterGuide.addEventListener("input", applyGuideFilter);
  }
  if (globalEmptyReset && filterGuide) {
    globalEmptyReset.addEventListener("click", function () {
      filterGuide.value = "";
      applyGuideFilter();
      filterGuide.focus();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && filterGuide) {
      var tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();
      var isEditable = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
      if (!isEditable) {
        e.preventDefault();
        filterGuide.focus();
      }
    }
  });

  // 8. Feedback de jerarquía semántica de botones
  var btnFeedback = document.getElementById("btn-feedback");
  document.querySelectorAll("[data-btn-role]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btnFeedback) {
        btnFeedback.textContent = btn.getAttribute("data-btn-role");
      }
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
    window.initHoverSuggestions("input-demo", [
      { label: "Grupo Industrial Cuscatlán, S.A.", value: "Grupo Industrial Cuscatlán, S.A.", meta: "Cliente" },
      { label: "María Elena Martínez", value: "María Elena Martínez", meta: "Cliente" },
      { label: "Inversiones del Oriente, S.A.", value: "Inversiones del Oriente, S.A.", meta: "Cliente" },
      { label: "Facturación Electrónica SV", value: "Facturación Electrónica SV", meta: "Producto" },
      { label: "Módulo de Expedientes", value: "Módulo de Expedientes", meta: "Producto" }
    ]);
    window.initHoverSuggestions("table-search", [
      { label: "Combobox Filtrable", value: "Combobox", meta: "Pickers" },
      { label: "Datepicker Unificado", value: "Datepicker", meta: "Pickers" },
      { label: "Tabla con Estado Vacío", value: "Tabla", meta: "Datos" },
      { label: "Listo", value: "Listo", meta: "Estado" },
      { label: "Activo", value: "Activo", meta: "Estado" }
    ]);
  }

  // 11. Demo de Filtros y Búsqueda (#cat-filtros) con escape seguro
  var fQ = document.getElementById("demo-filter-q");
  var fCat = document.getElementById("demo-filter-cat");
  var fReset = document.getElementById("demo-filter-reset");
  var fRes = document.getElementById("demo-filter-results");
  var fCount = document.getElementById("demo-filter-count");
  var SAMPLE_ITEMS = [
    { name: "Demanda Mercantil #102", cat: "Civil", ref: "Juzgado 1° Civil · San Salvador" },
    { name: "Contrato Colectivo #44", cat: "Laboral", ref: "Juzgado de lo Laboral · San Miguel" },
    { name: "Cuota Alimenticia #19", cat: "Familia", ref: "Juzgado de Familia · San Salvador" }
  ];

  var renderFilterDemo = function () {
    if (!fRes) return;
    var q = (fQ && fQ.value ? fQ.value : "").trim().toLowerCase();
    var c = fCat ? fCat.value : "";
    var list = SAMPLE_ITEMS.filter(function (it) {
      return (!q || (it.name + " " + it.ref).toLowerCase().indexOf(q) !== -1) && (!c || it.cat === c);
    });
    if (fCount) {
      fCount.textContent = list.length + (list.length === 1 ? " resultado" : " resultados");
    }
    fRes.innerHTML = list.length
      ? list.map(function (it) {
          return (
            '<div class="p-3.5 rounded-xl border border-border bg-surface space-y-1">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<p class="font-bold text-text truncate">' + escapeHtml(it.name) + "</p>" +
                '<span class="inline-flex items-center whitespace-nowrap px-2 py-0.5 rounded-full bg-surface-subtle border border-border text-[11px] font-semibold text-primary-text">' + escapeHtml(it.cat) + "</span>" +
              "</div>" +
              '<p class="text-text-muted">' + escapeHtml(it.ref) + "</p>" +
            "</div>"
          );
        }).join("")
      : '<div role="status" aria-live="polite" class="col-span-full p-6 rounded-xl border border-dashed border-border bg-surface text-center text-text-muted">Sin resultados para los filtros seleccionados.</div>';
  };
  if (fQ) fQ.addEventListener("input", renderFilterDemo);
  if (fCat) fCat.addEventListener("change", renderFilterDemo);
  if (fReset) {
    fReset.addEventListener("click", function () {
      if (fQ) fQ.value = "";
      if (fCat) fCat.value = "";
      renderFilterDemo();
      if (fQ) fQ.focus();
    });
  }
  renderFilterDemo();

  // 12. Alertas Modales y Toast estilo SweetAlert2 (#cat-alerts) con Escape, Backdrop y retorno de foco
  var swalModal = document.getElementById("swal-modal");
  var swalIcon = document.getElementById("swal-icon");
  var swalTitle = document.getElementById("swal-title");
  var swalText = document.getElementById("swal-text");
  var swalCancel = document.getElementById("swal-cancel");
  var swalConfirm = document.getElementById("swal-confirm");
  var lastSwalTrigger = null;

  var closeSwalModal = function () {
    if (!swalModal || swalModal.classList.contains("hidden")) return;
    swalModal.classList.add("hidden");
    if (lastSwalTrigger && typeof lastSwalTrigger.focus === "function") {
      lastSwalTrigger.focus();
    }
  };

  if (swalModal && swalConfirm) {
    swalConfirm.addEventListener("click", closeSwalModal);
    if (swalCancel) swalCancel.addEventListener("click", closeSwalModal);
    swalModal.addEventListener("click", function (e) {
      if (e.target === swalModal || e.target.hasAttribute("data-swal-backdrop")) {
        closeSwalModal();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !swalModal.classList.contains("hidden")) {
        closeSwalModal();
      }
    });
  }

  document.querySelectorAll("[data-swal-demo]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var type = btn.getAttribute("data-swal-demo");
      if (type === "toast") {
        showToast("✓ Notificación Toast: expediente sincronizado");
        return;
      }
      if (!swalModal) return;
      lastSwalTrigger = btn;
      if (type === "success") {
        swalIcon.className = "w-12 h-12 mx-auto rounded-full flex items-center justify-center text-xl font-bold bg-success text-success-contrast";
        swalIcon.textContent = "✓";
        swalTitle.textContent = "¡Expediente guardado!";
        swalText.textContent = "El registro judicial se actualizó correctamente en Lexium.";
        if (swalCancel) swalCancel.classList.add("hidden");
      } else if (type === "confirm") {
        swalIcon.className = "w-12 h-12 mx-auto rounded-full flex items-center justify-center text-xl font-bold bg-danger text-danger-contrast";
        swalIcon.textContent = "!";
        swalTitle.textContent = "¿Eliminar registro?";
        swalText.textContent = "Esta acción desactivará o eliminará el expediente seleccionado de forma permanente.";
        if (swalCancel) swalCancel.classList.remove("hidden");
      }
      swalModal.classList.remove("hidden");
      swalConfirm.focus();
    });
  });

  // 13. Demo Skeleton -> Lazy Loading (#cat-loading)
  var lazyBtn = document.getElementById("demo-lazy-btn");
  var skelBox = document.getElementById("demo-skeleton-box");
  var lazyContent = document.getElementById("demo-lazy-content");
  if (lazyBtn && skelBox && lazyContent) {
    lazyBtn.addEventListener("click", function () {
      skelBox.classList.remove("hidden");
      lazyContent.classList.add("hidden");
      setTimeout(function () {
        skelBox.classList.add("hidden");
        lazyContent.classList.remove("hidden");
      }, 850);
    });
  }

  // 14. Biblioteca de Iconos (#icons-gallery)
  var iconsGrid = document.getElementById("icons-gallery");
  if (iconsGrid && window.ICONS) {
    Object.keys(window.ICONS).forEach(function (key) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", "Copiar icono SVG " + key);
      btn.className =
        "group flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-border bg-surface-subtle/50 hover:bg-surface hover:border-primary hover:shadow-sm text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition";
      btn.innerHTML =
        '<span class="w-5 h-5 flex items-center justify-center group-hover:text-primary-text transition-colors">' +
          window.ICONS[key] +
        "</span>" +
        '<span class="text-[11px] font-mono text-text-muted truncate max-w-full">' + escapeHtml(key) + "</span>";
      btn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.ICONS[key]).catch(function () {});
        }
        showToast("✓ SVG copiado: " + key);
      });
      iconsGrid.appendChild(btn);
    });
  }
})();
