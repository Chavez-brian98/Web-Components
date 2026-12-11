(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const searchInput = document.getElementById('table-search');
  const clearButton = document.getElementById('clear-search');
  const emptyClearButton = document.getElementById('empty-clear-search');
  const tableBody = document.getElementById('catalog-table-body') || document.getElementById('table-body');
  const emptyRow = document.getElementById('table-empty-row');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.textContent = isDark ? 'Tema claro' : 'Tema oscuro';
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }

  function filterTable() {
    if (!tableBody || !searchInput || !emptyRow) {
      return;
    }

    const query = searchInput.value.trim().replace(/\s+/g, ' ').toLowerCase();
    const rows = tableBody.querySelectorAll('tr[data-row]');
    let visibleCount = 0;

    rows.forEach((row) => {
      const text = (row.textContent || '').trim().replace(/\s+/g, ' ').toLowerCase();
      const matches = query === '' || text.includes(query);
      row.classList.toggle('hidden', !matches);
      if (matches) {
        visibleCount += 1;
      }
    });

    emptyRow.classList.toggle('hidden', visibleCount > 0);
    if (clearButton) {
      clearButton.classList.toggle('hidden', query.length === 0);
    }
  }

  function clearFilter() {
    if (!searchInput) {
      return;
    }
    searchInput.value = '';
    filterTable();
    searchInput.focus();
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterTable);
  }

  if (clearButton) {
    clearButton.addEventListener('click', clearFilter);
  }

  if (emptyClearButton) {
    emptyClearButton.addEventListener('click', clearFilter);
  }
})();
