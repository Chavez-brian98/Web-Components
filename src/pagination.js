(function () {
  window.paginateItems = function (items, page, pageSize) {
    var total = items.length;
    var size = Math.max(1, pageSize || 5);
    var totalPages = Math.max(1, Math.ceil(total / size));
    var currentPage = Math.min(Math.max(1, page || 1), totalPages);
    var start = (currentPage - 1) * size;
    return {
      items: items.slice(start, start + size),
      currentPage: currentPage,
      totalPages: totalPages,
      totalItems: total
    };
  };

  window.renderPagination = function (containerId, state, onPageChange) {
    var el = document.getElementById(containerId);
    if (!el) return;
    if (state.totalItems === 0 || state.totalPages <= 1) {
      el.innerHTML = "";
      return;
    }

    var btns = [];
    btns.push(
      '<button type="button" data-page="' + (state.currentPage - 1) + '"' +
      (state.currentPage <= 1 ? " disabled" : "") +
      ' class="px-3 py-1.5 rounded-xl border border-border bg-surface text-xs font-medium hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40 disabled:cursor-not-allowed transition">Anterior</button>'
    );

    for (var p = 1; p <= state.totalPages; p++) {
      var isCurrent = p === state.currentPage;
      var activeCls = isCurrent
        ? "bg-primary text-primary-contrast border-primary font-bold shadow-sm"
        : "bg-surface text-text border-border hover:bg-surface-subtle";
      btns.push(
        '<button type="button" data-page="' + p + '"' +
        (isCurrent ? ' aria-current="page"' : "") +
        ' class="w-8 h-8 rounded-xl border text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition ' + activeCls + '">' + p + "</button>"
      );
    }

    btns.push(
      '<button type="button" data-page="' + (state.currentPage + 1) + '"' +
      (state.currentPage >= state.totalPages ? " disabled" : "") +
      ' class="px-3 py-1.5 rounded-xl border border-border bg-surface text-xs font-medium hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40 disabled:cursor-not-allowed transition">Siguiente</button>'
    );

    el.innerHTML =
      '<nav aria-label="Paginación de expedientes" class="flex flex-wrap items-center justify-between gap-3 pt-2">' +
      '  <span class="text-xs text-text-muted">Página <strong class="font-semibold text-text">' + state.currentPage + '</strong> de <strong class="font-semibold text-text">' + state.totalPages + "</strong></span>" +
      '  <div class="flex items-center gap-1.5">' + btns.join("") + "</div>" +
      "</nav>";

    el.querySelectorAll("[data-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        var next = parseInt(btn.getAttribute("data-page"), 10);
        if (typeof onPageChange === "function") onPageChange(next);
      });
    });
  };
})();
