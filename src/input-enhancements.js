(function () {
  function ensureRelativeWrapper(input) {
    if (input.parentElement && input.parentElement.dataset.inputEnhanced === "true") {
      return input.parentElement;
    }
    var wrapper = document.createElement("div");
    wrapper.className = "relative w-full";
    wrapper.dataset.inputEnhanced = "true";
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);
    return wrapper;
  }

  /**
   * Rota ejemplos de formato con transición suave (opacity) sin estorbar al escribir.
   */
  window.initSmoothPlaceholder = function (inputId, examples) {
    var input = document.getElementById(inputId);
    if (!input || !Array.isArray(examples) || examples.length === 0) return;

    var wrapper = ensureRelativeWrapper(input);

    var hint = document.createElement("p");
    hint.className = "mt-1 text-[11px] text-text-muted transition-opacity duration-300 opacity-100";

    var index = 0;
    hint.textContent = "Ej: " + examples[index];
    if (wrapper.parentNode) wrapper.parentNode.insertBefore(hint, wrapper.nextSibling);

    if (examples.length > 1) {
      setInterval(function () {
        hint.classList.remove("opacity-100");
        hint.classList.add("opacity-0");
        setTimeout(function () {
          index = (index + 1) % examples.length;
          hint.textContent = "Ej: " + examples[index];
          hint.classList.remove("opacity-0");
          hint.classList.add("opacity-100");
        }, 300);
      }, 3200);
    }
  };

  /**
   * Despliega sugerencias filtrables al hacer mouseenter o focus y dispara 'input' al seleccionar.
   */
  window.initHoverSuggestions = function (inputId, suggestions) {
    var input = document.getElementById(inputId);
    if (!input || !Array.isArray(suggestions)) return;

    var wrapper = ensureRelativeWrapper(input);
    var menu = document.createElement("ul");
    menu.setAttribute("role", "listbox");
    menu.className =
      "hidden absolute left-0 right-0 z-30 mt-1.5 rounded-xl border border-border bg-surface shadow-lg max-h-56 overflow-auto py-1 text-sm";
    wrapper.appendChild(menu);

    var render = function () {
      var query = input.value.trim().toLowerCase();
      var matches = suggestions.filter(function (item) {
        var text = typeof item === "string" ? item : item.label || item.value || "";
        return text.toLowerCase().indexOf(query) !== -1;
      });

      menu.innerHTML = "";
      if (matches.length === 0) {
        var emptyLi = document.createElement("li");
        emptyLi.className = "px-3 py-2 text-xs text-text-muted";
        emptyLi.textContent = "Sin sugerencias";
        menu.appendChild(emptyLi);
        return;
      }

      matches.forEach(function (item) {
        var label = typeof item === "string" ? item : item.label || item.value;
        var value = typeof item === "string" ? item : item.value || item.label;
        var meta = typeof item === "object" && item.meta ? item.meta : "";

        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("role", "option");
        btn.className =
          "w-full text-left px-3 py-2 text-sm text-text hover:bg-surface-subtle hover:text-primary transition-colors flex items-center justify-between gap-2";

        var spanLabel = document.createElement("span");
        spanLabel.className = "truncate";
        spanLabel.textContent = label;
        btn.appendChild(spanLabel);

        if (meta) {
          var spanMeta = document.createElement("span");
          spanMeta.className = "text-xs text-text-muted shrink-0";
          spanMeta.textContent = meta;
          btn.appendChild(spanMeta);
        }

        btn.addEventListener("click", function () {
          input.value = value;
          input.dispatchEvent(new Event("input", { bubbles: true }));
          menu.classList.add("hidden");
        });

        li.appendChild(btn);
        menu.appendChild(li);
      });
    };

    var openMenu = function () {
      render();
      menu.classList.remove("hidden");
    };

    var closeMenu = function () {
      menu.classList.add("hidden");
    };

    wrapper.addEventListener("mouseenter", openMenu);
    wrapper.addEventListener("mouseleave", function () {
      if (document.activeElement !== input) {
        closeMenu();
      }
    });
    input.addEventListener("focus", openMenu);
    input.addEventListener("input", openMenu);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        closeMenu();
      }
    });
  };
})();
