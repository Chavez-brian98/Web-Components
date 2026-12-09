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
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return isNaN(d.getTime()) ? null : d;
  }

  function initDatepicker(target, options) {
    var input = typeof target === "string" ? document.getElementById(target) : target;
    if (!input || input.dataset.dpInitialized === "true") return null;
    input.dataset.dpInitialized = "true";

    var opts = options || {};
    input.type = "text";
    input.readOnly = true;
    if (!input.placeholder) input.placeholder = opts.placeholder || "Seleccionar fecha...";

    // Asegurar clases base del input + padding derecho para botón limpiar e icono
    input.classList.add("cursor-pointer", "pr-14");

    // Envolver input en contenedor relativo
    var wrapper = document.createElement("div");
    wrapper.className = "relative";
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    // Botón limpiar (×)
    var clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.setAttribute("aria-label", "Limpiar fecha");
    clearBtn.className = "hidden absolute right-8 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded-full text-text-muted hover:text-text hover:bg-surface-subtle text-sm leading-none transition";
    clearBtn.innerHTML = "&times;";
    wrapper.appendChild(clearBtn);

    // Icono de calendario a la derecha
    var iconSpan = document.createElement("span");
    iconSpan.className = "pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted";
    iconSpan.innerHTML = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    wrapper.appendChild(iconSpan);

    // Popover
    var pop = document.createElement("div");
    pop.className = "hidden absolute left-0 sm:right-0 sm:left-auto z-30 mt-2 w-72 p-4 rounded-2xl shadow-xl border border-border bg-surface space-y-3";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Selector de fecha");
    wrapper.appendChild(pop);

    var viewDate = parseIso(input.value) || new Date();

    function syncClearBtn() {
      if (input.value) {
        clearBtn.classList.remove("hidden");
      } else {
        clearBtn.classList.add("hidden");
      }
    }

    function setValue(val) {
      input.value = val;
      syncClearBtn();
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
        '<div class="flex items-center justify-between gap-1 pb-1">',
        '  <button type="button" data-dp-nav="-1" aria-label="Mes anterior" class="w-7 h-7 shrink-0 flex items-center justify-center rounded-full border border-border hover:bg-surface-subtle text-sm font-bold transition">&lsaquo;</button>',
        '  <div class="flex items-center gap-1 min-w-0">',
        '    <select data-dp-month aria-label="Mes" class="px-1.5 py-1 rounded-lg border border-border bg-surface text-text text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer">' + monthOptions + "</select>",
        '    <select data-dp-year aria-label="Año" class="px-1.5 py-1 rounded-lg border border-border bg-surface text-text text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer">' + yearOptions.join("") + "</select>",
        "  </div>",
        '  <button type="button" data-dp-nav="1" aria-label="Mes siguiente" class="w-7 h-7 shrink-0 flex items-center justify-center rounded-full border border-border hover:bg-surface-subtle text-sm font-bold transition">&rsaquo;</button>',
        "</div>",
        '<div class="grid grid-cols-7 gap-1 text-center text-[11px] text-text-muted font-medium">' +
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
          : (isToday ? "ring-1 ring-primary font-semibold hover:bg-surface-subtle" : "hover:bg-surface-subtle");
        html.push(
          '<button type="button" data-dp-day="' + iso + '" class="w-8 h-8 mx-auto flex items-center justify-center rounded-full transition ' + cls + '">' + d + "</button>"
        );
      }

      html.push("</div>");
      html.push(
        '<div class="pt-2 border-t border-border flex items-center justify-between">' +
          '<button type="button" data-dp-today class="px-2.5 py-1 rounded-lg bg-surface-subtle hover:bg-border text-[11px] font-semibold transition">Hoy</button>' +
          '<button type="button" data-dp-clear class="px-2.5 py-1 rounded-lg text-[11px] text-text-muted hover:bg-surface-subtle transition">Limpiar</button>' +
        "</div>"
      );

      pop.innerHTML = html.join("");
    }

    function open() {
      var parsed = parseIso(input.value);
      if (parsed) viewDate = parsed;
      render();
      pop.classList.remove("hidden");
    }

    function close() {
      pop.classList.add("hidden");
    }

    input.addEventListener("click", function () {
      if (pop.classList.contains("hidden")) {
        open();
      } else {
        close();
      }
    });

    clearBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setValue("");
      if (!pop.classList.contains("hidden")) render();
    });

    pop.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-dp-nav]");
      if (nav) {
        viewDate.setMonth(viewDate.getMonth() + parseInt(nav.getAttribute("data-dp-nav"), 10));
        render();
        return;
      }
      var day = e.target.closest("[data-dp-day]");
      if (day) {
        setValue(day.getAttribute("data-dp-day"));
        close();
        return;
      }
      if (e.target.closest("[data-dp-today]")) {
        var now = new Date();
        viewDate = now;
        setValue(formatIso(now));
        close();
        return;
      }
      if (e.target.closest("[data-dp-clear]")) {
        setValue("");
        close();
      }
    });

    pop.addEventListener("change", function (e) {
      if (e.target.matches("[data-dp-month]")) {
        viewDate.setMonth(parseInt(e.target.value, 10));
        render();
      } else if (e.target.matches("[data-dp-year]")) {
        viewDate.setFullYear(parseInt(e.target.value, 10));
        render();
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        close();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !pop.classList.contains("hidden")) {
        close();
      }
    });

    // Sincronizar si el formulario hace reset()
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
