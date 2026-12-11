(function () {
  var MONTHS = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  var WEEKDAYS = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];

  function formatIso(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseIso(str) {
    if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
    var parts = str.split("-");
    var y = Number(parts[0]);
    var m = Number(parts[1]) - 1;
    var day = Number(parts[2]);
    var d = new Date(y, m, day);
    if (isNaN(d.getTime()) || d.getFullYear() !== y || d.getMonth() !== m || d.getDate() !== day) {
      return null;
    }
    return d;
  }

  function initDatepicker(target, options) {
    var input = typeof target === "string" ? document.getElementById(target) : target;
    if (!input || input.dataset.dpInitialized === "true") return null;
    input.dataset.dpInitialized = "true";

    var opts = options || {};
    input.type = "text";
    input.readOnly = true;
    input.setAttribute("aria-haspopup", "dialog");
    input.setAttribute("aria-expanded", "false");
    if (!input.placeholder) input.placeholder = opts.placeholder || "Seleccionar fecha...";

    // Asegurar cursor interactivo y espacio derecho para botón limpiar e icono
    input.classList.add("cursor-pointer", "pr-14");

    // Contenedor relativo
    var wrapper = document.createElement("div");
    wrapper.className = "relative w-full";
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    // Botón limpiar (×)
    var clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.setAttribute("aria-label", "Limpiar fecha");
    clearBtn.className =
      "hidden absolute right-8 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-text-muted hover:text-text hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-sm leading-none transition";
    clearBtn.textContent = "×";
    wrapper.appendChild(clearBtn);

    // Icono de calendario a la derecha
    var iconSpan = document.createElement("span");
    iconSpan.setAttribute("aria-hidden", "true");
    iconSpan.className = "pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted";
    iconSpan.innerHTML =
      '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    wrapper.appendChild(iconSpan);

    // Popover con ancho seguro en móvil (360px+) y sombra elevada
    var pop = document.createElement("div");
    pop.className =
      "hidden absolute left-0 z-40 w-72 max-w-[calc(100vw-2rem)] p-4 rounded-2xl shadow-elevated border border-border bg-surface space-y-3";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "false");
    pop.setAttribute("aria-label", "Selector de fecha");
    wrapper.appendChild(pop);

    var initialDate = parseIso(input.value) || new Date();
    var viewDate = new Date(initialDate.getFullYear(), initialDate.getMonth(), 1);

    function syncClearBtn() {
      clearBtn.classList.toggle("hidden", !input.value);
    }

    function setValue(val) {
      input.value = val;
      syncClearBtn();
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function render() {
      var y = viewDate.getFullYear();
      var m = viewDate.getMonth();
      var firstDay = new Date(y, m, 1).getDay();
      var daysInMonth = new Date(y, m + 1, 0).getDate();
      var todayIso = formatIso(new Date());

      var currentYear = new Date().getFullYear();
      var minYear = Math.min(currentYear - 80, y);
      var maxYear = Math.max(currentYear + 20, y);

      var monthOptions = MONTHS.map(function (name, idx) {
        return '<option value="' + idx + '"' + (idx === m ? " selected" : "") + ">" + name + "</option>";
      }).join("");

      var yearOptions = [];
      for (var yr = minYear; yr <= maxYear; yr++) {
        yearOptions.push('<option value="' + yr + '"' + (yr === y ? " selected" : "") + ">" + yr + "</option>");
      }

      var html = [
        '<div class="flex items-center justify-between gap-1.5 pb-1">',
        '  <button type="button" data-dp-nav="-1" aria-label="Mes anterior" class="w-8 h-8 shrink-0 flex items-center justify-center rounded-xl border border-border bg-surface-subtle/60 hover:bg-surface-subtle hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-sm font-bold transition">&lsaquo;</button>',
        '  <div class="flex items-center gap-1 min-w-0">',
        '    <select data-dp-month aria-label="Mes" class="px-2 py-1 rounded-lg border border-border bg-surface text-text text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer">' + monthOptions + "</select>",
        '    <select data-dp-year aria-label="Año" class="px-1.5 py-1 rounded-lg border border-border bg-surface text-text text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer">' + yearOptions.join("") + "</select>",
        "  </div>",
        '  <button type="button" data-dp-nav="1" aria-label="Mes siguiente" class="w-8 h-8 shrink-0 flex items-center justify-center rounded-xl border border-border bg-surface-subtle/60 hover:bg-surface-subtle hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-sm font-bold transition">&rsaquo;</button>',
        "</div>",
        '<div class="grid grid-cols-7 gap-1 text-center text-[11px] text-text-muted font-semibold uppercase tracking-wide">' +
          WEEKDAYS.map(function (w) { return "<span>" + w + "</span>"; }).join("") +
        "</div>",
        '<div class="grid grid-cols-7 gap-1 text-center text-xs">'
      ];

      for (var i = 0; i < firstDay; i++) {
        html.push("<span></span>");
      }

      for (var d = 1; d <= daysInMonth; d++) {
        var iso = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
        var isSel = input.value === iso;
        var isToday = todayIso === iso;
        var cls = isSel
          ? "bg-primary text-primary-contrast font-bold shadow-sm"
          : (isToday
              ? "ring-1 ring-primary text-primary-text font-semibold hover:bg-surface-subtle"
              : "text-text hover:bg-surface-subtle");
        html.push(
          '<button type="button" data-dp-day="' + iso + '"' + (isSel ? ' aria-current="date"' : "") +
          ' class="w-8 h-8 mx-auto flex items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition ' + cls + '">' + d + "</button>"
        );
      }

      html.push("</div>");
      html.push(
        '<div class="pt-2.5 border-t border-border flex items-center justify-between">' +
          '<button type="button" data-dp-today class="px-3 py-1 rounded-lg bg-surface-subtle hover:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-[11px] font-semibold transition">Hoy</button>' +
          '<button type="button" data-dp-clear class="px-3 py-1 rounded-lg text-[11px] text-text-muted hover:text-text hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition">Limpiar</button>' +
        "</div>"
      );

      pop.innerHTML = html.join("");
    }

    function positionPopover() {
      pop.style.left = "0";
      pop.style.right = "auto";
      pop.style.top = "100%";
      pop.style.bottom = "auto";
      pop.style.marginTop = "0.5rem";
      pop.style.marginBottom = "0";

      var rect = pop.getBoundingClientRect();
      var inputRect = input.getBoundingClientRect();
      var vw = window.innerWidth;
      var vh = window.innerHeight;

      if (rect.right > vw - 12) {
        pop.style.left = "auto";
        pop.style.right = "0";
        var adjusted = pop.getBoundingClientRect();
        if (adjusted.left < 8) {
          pop.style.right = "auto";
          pop.style.left = Math.max(-inputRect.left + 8, -(rect.width - inputRect.width)) + "px";
        }
      }

      var spaceBelow = vh - inputRect.bottom;
      var spaceAbove = inputRect.top;
      if (rect.height + 16 > spaceBelow && spaceAbove > spaceBelow) {
        pop.style.top = "auto";
        pop.style.bottom = "100%";
        pop.style.marginTop = "0";
        pop.style.marginBottom = "0.5rem";
      }
    }

    function open(focusInside) {
      var parsed = parseIso(input.value);
      if (parsed) {
        viewDate = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
      }
      render();
      pop.classList.remove("hidden");
      input.setAttribute("aria-expanded", "true");
      positionPopover();

      if (focusInside) {
        var targetBtn =
          pop.querySelector('[aria-current="date"]') ||
          pop.querySelector('[data-dp-day="' + formatIso(new Date()) + '"]') ||
          pop.querySelector("[data-dp-day]");
        if (targetBtn) targetBtn.focus();
      }
    }

    function close(restoreFocus) {
      if (pop.classList.contains("hidden")) return;
      pop.classList.add("hidden");
      input.setAttribute("aria-expanded", "false");
      if (restoreFocus) input.focus();
    }

    input.addEventListener("click", function () {
      if (pop.classList.contains("hidden")) {
        open(false);
      } else {
        close(false);
      }
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        open(true);
      } else if (e.key === "Escape" && !pop.classList.contains("hidden")) {
        e.preventDefault();
        close(true);
      }
    });

    clearBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setValue("");
      if (!pop.classList.contains("hidden")) render();
      input.focus();
    });

    pop.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-dp-nav]");
      if (nav) {
        var delta = parseInt(nav.getAttribute("data-dp-nav"), 10);
        // Evitar desborde de días (ej. 31 Ene + 1 mes -> 3 Mar) fijando el día 1 antes de setMonth
        viewDate.setDate(1);
        viewDate.setMonth(viewDate.getMonth() + delta);
        render();
        return;
      }
      var day = e.target.closest("[data-dp-day]");
      if (day) {
        setValue(day.getAttribute("data-dp-day"));
        close(true);
        return;
      }
      if (e.target.closest("[data-dp-today]")) {
        var now = new Date();
        viewDate = new Date(now.getFullYear(), now.getMonth(), 1);
        setValue(formatIso(now));
        close(true);
        return;
      }
      if (e.target.closest("[data-dp-clear]")) {
        setValue("");
        close(true);
      }
    });

    pop.addEventListener("change", function (e) {
      if (e.target.matches("[data-dp-month]")) {
        viewDate.setDate(1);
        viewDate.setMonth(parseInt(e.target.value, 10));
        render();
      } else if (e.target.matches("[data-dp-year]")) {
        viewDate.setDate(1);
        viewDate.setFullYear(parseInt(e.target.value, 10));
        render();
      }
    });

    pop.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close(true);
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        close(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !pop.classList.contains("hidden")) {
        close(true);
      }
    });

    window.addEventListener("resize", function () {
      if (!pop.classList.contains("hidden")) {
        positionPopover();
      }
    });

    if (input.form) {
      input.form.addEventListener("reset", function () {
        setTimeout(syncClearBtn, 0);
      });
    }

    syncClearBtn();
    return { open: open, close: close, setValue: setValue };
  }

  window.initDatepicker = initDatepicker;
})();
