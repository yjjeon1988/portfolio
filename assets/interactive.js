(function () {
  function scopeOf(el) { return el.closest('.rs') || document; }

  function handleTab(tab) {
    var scope = scopeOf(tab);
    var group = tab.getAttribute('data-tabgroup') || 'main';
    var key = tab.getAttribute('data-tab');
    scope.querySelectorAll('[data-tabgroup="' + group + '"][data-tab]').forEach(function (btn) {
      btn.classList.toggle('on', btn === tab);
    });
    scope.querySelectorAll('[data-tabgroup="' + group + '"][data-panel]').forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-panel') !== key;
    });
  }

  function handleFilter(btn) {
    var scope = scopeOf(btn);
    var group = btn.getAttribute('data-filtergroup') || 'main';
    var val = btn.getAttribute('data-filter');
    scope.querySelectorAll('[data-filtergroup="' + group + '"][data-filter]').forEach(function (b) {
      b.classList.toggle('on', b === btn);
    });
    var rows = scope.querySelectorAll('[data-filterrow="' + group + '"]');
    var visible = 0;
    rows.forEach(function (row) {
      var rv = (row.getAttribute('data-filterval') || '').split(/\s+/);
      var show = val === 'all' || rv.indexOf(val) !== -1;
      row.hidden = !show;
      if (show) visible++;
    });
    var empty = scope.querySelector('[data-filterempty="' + group + '"]');
    if (empty) empty.hidden = visible > 0;
  }

  function handleDisclosure(toggle) {
    var targetId = toggle.getAttribute('data-disclosure');
    var target = document.getElementById(targetId);
    if (!target) return;
    target.hidden = !target.hidden;
    toggle.classList.toggle('open', !target.hidden);
  }

  function handleReveal(btn) {
    var group = btn.getAttribute('data-reveal');
    var scope = scopeOf(btn);
    var items = scope.querySelectorAll('[data-revealitem="' + group + '"]');
    var next = null;
    items.forEach(function (item) { if (!next && item.hidden) next = item; });
    if (next) next.hidden = false;
    var remaining = 0;
    items.forEach(function (item) { if (item.hidden) remaining++; });

    var choices = btn.closest('.slk-choices');
    if (choices) { choices.classList.add('picked'); btn.classList.add('chosen'); }

    if (remaining === 0) {
      var doneLabel = btn.getAttribute('data-reveal-done');
      if (doneLabel) btn.textContent = doneLabel;
      btn.disabled = true;
    } else if (!choices) {
      var stepLabel = btn.getAttribute('data-reveal-label');
      if (stepLabel) btn.textContent = stepLabel;
    }
  }

  document.addEventListener('click', function (e) {
    var tab = e.target.closest('[data-tab]');
    if (tab) { handleTab(tab); return; }
    var filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) { handleFilter(filterBtn); return; }
    var disc = e.target.closest('[data-disclosure]');
    if (disc) { handleDisclosure(disc); return; }
    var reveal = e.target.closest('[data-reveal]');
    if (reveal) { handleReveal(reveal); return; }
  });

  document.addEventListener('input', function (e) {
    var search = e.target.closest('[data-search]');
    if (search) {
      var scope = scopeOf(search);
      var group = search.getAttribute('data-search');
      var q = search.value.trim().toLowerCase();
      var rows = scope.querySelectorAll('[data-searchrow="' + group + '"]');
      var visible = 0;
      rows.forEach(function (row) {
        var show = q.length === 0 || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !show;
        if (show) visible++;
      });
      var empty = scope.querySelector('[data-searchempty="' + group + '"]');
      if (empty) empty.hidden = visible > 0;
      return;
    }

    var sim = e.target.closest('[data-sim]');
    if (sim) {
      var simScope = scopeOf(sim);
      var simName = sim.getAttribute('data-sim');
      if (simName === 'dilution') runDilutionSim(simScope);
    }
  });

  function runDilutionSim(scope) {
    var investEl = scope.querySelector('[data-sim-field="invest"]');
    var premoneyEl = scope.querySelector('[data-sim-field="premoney"]');
    if (!investEl || !premoneyEl) return;
    var invest = parseFloat(investEl.value) || 0;
    var premoney = parseFloat(premoneyEl.value) || 0;
    var currentShares = 412800;
    var pricePerShare = premoney > 0 ? (premoney * 100000000) / currentShares : 0;
    var newShares = pricePerShare > 0 ? Math.round((invest * 100000000) / pricePerShare) : 0;
    var totalAfter = currentShares + newShares;
    var dilution = totalAfter > 0 ? (newShares / totalAfter * 100) : 0;
    var postmoney = premoney + invest;
    setText(scope, 'price', pricePerShare > 0 ? Math.round(pricePerShare).toLocaleString() + '원' : '-');
    setText(scope, 'newshares', newShares > 0 ? newShares.toLocaleString() + '주' : '-');
    setText(scope, 'postmoney', postmoney > 0 ? postmoney.toLocaleString() + '억원' : '-');
    setText(scope, 'dilution', dilution > 0 ? dilution.toFixed(1) + '%' : '-');
  }

  function setText(scope, key, text) {
    var el = scope.querySelector('[data-sim-out="' + key + '"]');
    if (el) el.textContent = text;
  }
})();
