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
   * Rota ejemplos de formato con transición suave (opacity) y altura fija reservada
   * para evitar desplazamientos de layout (CLS) o desalineación de botones adyacentes.
   */
  window.initSmoothPlaceholder = function (inputId, examples) {
    var input = document.getElementById(inputId);
    if (!input || !Array.isArray(examples) || examples.length === 0) return;

    var wrapper = ensureRelativeWrapper(input);
    var fieldContainer = wrapper.parentElement;
    var existingSlot = fieldContainer ? fieldContainer.querySelector("[data-smooth-hint]") : null;

    var hint = existingSlot || document.createElement("p");
    hint.setAttribute("data-smooth-hint", "true");
    hint.className =
      "mt-1.5 min-h-[1rem] leading-4 truncate text-[11px] text-text-muted transition-opacity duration-300 opacity-100";

    var index = 0;
    var formatText = function (val) {
      return /^ej[\.\:]/i.test(val) ? val : "Ej: " + val;
    };

    hint.textContent = formatText(examples[index]);
    if (!existingSlot && wrapper.parentNode) {
      wrapper.parentNode.insertBefore(hint, wrapper.nextSibling);
    }

    if (examples.length > 1) {
      setInterval(function () {
        if (document.activeElement === input) return;
        hint.classList.remove("opacity-100");
        hint.classList.add("opacity-0");
        setTimeout(function () {
          index = (index + 1) % examples.length;
          hint.textContent = formatText(examples[index]);
          hint.classList.remove("opacity-0");
          hint.classList.add("opacity-100");
        }, 280);
      }, 3400);
    }
  };

  /**
   * Despliega sugerencias filtrables con control de colisión de viewport y soporte de teclado.
   */
  window.initHoverSuggestions = function (inputId, suggestions) {
    var input = document.getElementById(inputId);
    if (!input || !Array.isArray(suggestions)) return;

    var wrapper = ensureRelativeWrapper(input);
    var menu = document.createElement("ul");
    menu.setAttribute("role", "listbox");
    menu.className =
      "hidden absolute left-0 right-0 z-30 rounded-xl border border-border bg-surface shadow-elevated max-h-56 overflow-auto py-1.5 text-sm";
    wrapper.appendChild(menu);

    var positionMenu = function () {
      menu.style.top = "100%";
      menu.style.bottom = "auto";
      menu.style.marginTop = "0.375rem";
      menu.style.marginBottom = "0";

      var inputRect = input.getBoundingClientRect();
      var menuRect = menu.getBoundingClientRect();
      var spaceBelow = window.innerHeight - inputRect.bottom;
      var spaceAbove = inputRect.top;

      if (menuRect.height + 12 > spaceBelow && spaceAbove > spaceBelow) {
        menu.style.top = "auto";
        menu.style.bottom = "100%";
        menu.style.marginTop = "0";
        menu.style.marginBottom = "0.375rem";
      }
    };

    var closeMenu = function () {
      menu.classList.add("hidden");
    };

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
        emptyLi.textContent = "Sin sugerencias disponibles";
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
          "w-full text-left px-3 py-2 text-sm text-text hover:bg-surface-subtle focus-visible:outline-none focus-visible:bg-surface-subtle transition-colors flex items-center justify-between gap-2";

        var spanLabel = document.createElement("span");
        spanLabel.className = "truncate font-medium";
        spanLabel.textContent = label;
        btn.appendChild(spanLabel);

        if (meta) {
          var spanMeta = document.createElement("span");
          spanMeta.className =
            "inline-flex items-center whitespace-nowrap px-2 py-0.5 rounded-md bg-surface-subtle border border-border text-[11px] text-text-muted shrink-0";
          spanMeta.textContent = meta;
          btn.appendChild(spanMeta);
        }

        btn.addEventListener("click", function () {
          input.value = value;
          input.dispatchEvent(new Event("input", { bubbles: true }));
          closeMenu();
          input.focus();
        });

        btn.addEventListener("keydown", function (e) {
          var opts = Array.prototype.slice.call(menu.querySelectorAll('button[role="option"]'));
          var idx = opts.indexOf(btn);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (opts[idx + 1]) opts[idx + 1].focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (idx > 0) opts[idx - 1].focus();
            else input.focus();
          } else if (e.key === "Escape") {
            e.preventDefault();
            closeMenu();
            input.focus();
          }
        });

        li.appendChild(btn);
        menu.appendChild(li);
      });
    };

    var openMenu = function () {
      render();
      menu.classList.remove("hidden");
      positionMenu();
    };

    wrapper.addEventListener("mouseenter", openMenu);
    wrapper.addEventListener("mouseleave", function () {
      if (document.activeElement !== input && !menu.contains(document.activeElement)) {
        closeMenu();
      }
    });
    input.addEventListener("focus", openMenu);
    input.addEventListener("input", openMenu);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMenu();
      } else if (e.key === "ArrowDown") {
        if (menu.classList.contains("hidden")) openMenu();
        var firstBtn = menu.querySelector('button[role="option"]');
        if (firstBtn) {
          e.preventDefault();
          firstBtn.focus();
        }
      }
    });

    document.addEventListener("click", function (e) {
      if (!wrapper.contains(e.target)) {
        closeMenu();
      }
    });
  };
})();
