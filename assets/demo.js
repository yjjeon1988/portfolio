(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var MOVE_MS = 560;
  var END_PAUSE = 2600;

  var SCRIPTS = {
    '01': [
      { sel: '[data-reveal="ats-ai"]', wait: 1800 },
      { sel: '[data-tabgroup="ats-demo"][data-tab="overview"]', wait: 1600 },
      { sel: '[data-tabgroup="ats-demo"][data-tab="analysis"]', wait: 1600 },
      { sel: '[data-tabgroup="ats-demo"][data-tab="funnel"]', wait: 1800 }
    ],
    '02': [
      { sel: '[data-tabgroup="perf-view"][data-tab="goal"]', wait: 1600 },
      { sel: '[data-tabgroup="perf-view"][data-tab="checkin"]', wait: 1600 }
    ],
    '03': [
      { sel: '[data-tabgroup="hris"][data-tab="info"]', wait: 900 },
      { sel: '[data-filtergroup="emp-type"][data-filter="정규직"]', wait: 1000 },
      { sel: '[data-filtergroup="emp-type"][data-filter="계약직"]', wait: 1000 },
      { sel: '[data-filtergroup="emp-type"][data-filter="all"]', wait: 900 },
      { sel: '[data-tabgroup="hris"][data-tab="trend"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="hire"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="org-in"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="org-out"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="org-sec"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="ir"]', wait: 1300 },
      { sel: '[data-tabgroup="hris"][data-tab="comp"]', wait: 1600 }
    ],
    '04': [
      { sel: '[data-tabgroup="att"][data-tab="monthly"]', wait: 1500 },
      { sel: '[data-tabgroup="att"][data-tab="personal"]', wait: 1500 },
      { sel: '[data-tabgroup="att"][data-tab="daily"]', wait: 1600 }
    ],
    '05': function (cycle) {
      var flows = ['appr05-exp', 'appr05-trip', 'appr05-purchase'];
      var g = flows[cycle % flows.length];
      return [
        { sel: '.slk-choice-btn[data-reveal="' + g + '"]', wait: 1300 },
        { sel: '.slk-action-btn[data-reveal="' + g + '"]', wait: 2200 }
      ];
    },
    '06': [
      { sel: '[data-tabgroup="contract"][data-tab="partner"]', wait: 1300 },
      { sel: '[data-tabgroup="contract"][data-tab="template"]', wait: 1300 },
      { sel: '[data-tabgroup="contract"][data-tab="notif"]', wait: 900 },
      { sel: '[data-tabgroup="contract"][data-panel="notif"] label.rs-toggle:nth-of-type(3) .rs-toggle-track', wait: 1100 },
      { sel: '[data-tabgroup="contract"][data-panel="notif"] label.rs-toggle:nth-of-type(3) .rs-toggle-track', wait: 1000 },
      { sel: '[data-tabgroup="contract"][data-tab="review"]', wait: 1600 }
    ],
    '07': [
      { sel: '[data-filtergroup="seal-doc"][data-filter="법인"]', wait: 1400 },
      { sel: '[data-filtergroup="seal-doc"][data-filter="사용"]', wait: 1400 },
      { sel: '[data-filtergroup="seal-doc"][data-filter="all"]', wait: 1600 }
    ],
    '08': [
      { sel: '[data-filtergroup="asset-status"][data-filter="사용중"]', wait: 1100 },
      { sel: '[data-filtergroup="asset-status"][data-filter="여분"]', wait: 1100 },
      { sel: '[data-filtergroup="asset-status"][data-filter="매각·폐기"]', wait: 1100 },
      { sel: '[data-filtergroup="asset-status"][data-filter="노후"]', wait: 1100 },
      { sel: '[data-filtergroup="asset-status"][data-filter="all"]', wait: 900 },
      { sel: '[data-search="asset"]', type: 'value', value: 'MacBook', wait: 1600 },
      { sel: '[data-search="asset"]', type: 'value', value: '', wait: 1400 }
    ],
    '10': [
      { sel: '[data-disclosure="secretary-history"]', wait: 1800 },
      { sel: '[data-disclosure="secretary-history"]', wait: 1500 }
    ],
    '11': [
      { sel: '[data-reveal="recpt11"]', wait: 2400 }
    ],
    '12': [
      { sel: '[data-tabgroup="stock"][data-tab="shareholders"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="capital"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="funding"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="options"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="governance"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="ledger"]', wait: 900 },
      { sel: '[data-reveal="stock-ledger-doc"]', wait: 1400 },
      { sel: '[data-tabgroup="stock"][data-tab="trades"]', wait: 1200 },
      { sel: '[data-tabgroup="stock"][data-tab="simulator"]', wait: 1000 },
      { sel: '[data-sim-field="invest"]', type: 'value', value: '90', wait: 1000 },
      { sel: '[data-sim-field="premoney"]', type: 'value', value: '260', wait: 1500 },
      { sel: '[data-tabgroup="stock"][data-tab="legal"]', wait: 1200 },
      { sel: '[data-tabgroup="stock-qa"][data-tab="preemptive"]', wait: 1200 },
      { sel: '[data-tabgroup="stock-qa"][data-tab="board"]', wait: 1200 },
      { sel: '[data-tabgroup="stock-qa"][data-tab="drag"]', wait: 1600 }
    ],
    '13': [
      { sel: '[data-reveal="edu-steps"]', wait: 1600 },
      { sel: '[data-tabgroup="edu"][data-tab="status"]', wait: 900 },
      { sel: '[data-filtergroup="edu-status"][data-filter="미이수"]', wait: 1200 },
      { sel: '[data-filtergroup="edu-status"][data-filter="all"]', wait: 900 },
      { sel: '[data-tabgroup="edu"][data-tab="notif"]', wait: 900 },
      { sel: '[data-tabgroup="edu"][data-panel="notif"] label.rs-toggle:nth-of-type(2) .rs-toggle-track', wait: 1100 },
      { sel: '[data-tabgroup="edu"][data-tab="evidence"]', wait: 900 },
      { sel: '[data-reveal="edu-audit"]', wait: 1800 },
      { sel: '[data-tabgroup="edu"][data-tab="mine"]', wait: 1600 }
    ],
    '14': [
      { sel: '[data-reveal="mon13"]', wait: 1700 },
      { sel: '[data-reveal="mon13"]', wait: 2200 }
    ]
  };

  var registeredList = [];
  function isRegistered(el) { return registeredList.indexOf(el) !== -1; }
  function markRegistered(el) { registeredList.push(el); }

  function productId(root) {
    var feature = root.closest('[id^="p"]');
    if (!feature) return null;
    var m = /^p(\d+)$/.exec(feature.id);
    return m ? m[1] : null;
  }

  function initRoot(root) {
    if (isRegistered(root)) return;
    var id = productId(root);
    var raw = id && SCRIPTS[id];
    if (!raw) return;
    markRegistered(root);

    var pristine = root.innerHTML;
    var manual = false;
    var gen = 0;
    var cycle = 0;
    var cursor, badge;

    function buildOverlay() {
      cursor = document.createElement('div');
      cursor.className = 'demo-cursor';
      badge = document.createElement('div');
      badge.className = 'demo-badge';
      badge.innerHTML = '<span class="dot"></span>자동 재생 데모';
      root.appendChild(cursor);
      root.appendChild(badge);
    }

    function resetDom() {
      root.innerHTML = pristine;
      buildOverlay();
    }

    function wait(ms, token) {
      return new Promise(function (resolve) {
        setTimeout(function () { if (token === gen) resolve(); }, ms);
      });
    }

    function pulse() {
      cursor.classList.remove('clicking');
      void cursor.offsetWidth;
      cursor.classList.add('clicking');
    }

    function moveTo(target, token) {
      var r = target.getBoundingClientRect();
      var rr = root.getBoundingClientRect();
      cursor.style.left = (r.left - rr.left + r.width / 2) + 'px';
      cursor.style.top = (r.top - rr.top + r.height / 2) + 'px';
      cursor.classList.add('active');
      return wait(MOVE_MS, token);
    }

    function runStep(step, token) {
      var target = root.querySelector(step.sel);
      if (!target) return Promise.resolve();
      return moveTo(target, token).then(function () {
        if (token !== gen) return;
        if (step.type === 'value') {
          pulse();
          target.value = step.value;
          target.dispatchEvent(new Event('input', { bubbles: true }));
        } else {
          pulse();
          target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
        }
        return wait(step.wait || 1200, token);
      });
    }

    function playOnce(token) {
      var script = typeof raw === 'function' ? raw(cycle) : raw;
      var chain = Promise.resolve();
      script.forEach(function (step) {
        chain = chain.then(function () { return runStep(step, token); });
      });
      return chain;
    }

    function loop(token) {
      if (token !== gen || manual) return;
      playOnce(token).then(function () {
        if (token !== gen || manual) return;
        return wait(END_PAUSE, token);
      }).then(function () {
        if (token !== gen || manual) return;
        cycle++;
        resetDom();
        loop(token);
      });
    }

    function start() {
      if (manual) return;
      resetDom();
      gen++;
      loop(gen);
    }

    function stop() {
      gen++;
    }

    root.addEventListener('pointerdown', function onManual() {
      manual = true;
      stop();
      if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      root.removeEventListener('pointerdown', onManual);
    });

    if (typeof IntersectionObserver !== 'undefined') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (manual) return;
          if (entry.isIntersecting) start();
          else stop();
        });
      }, { threshold: 0.35 });
      io.observe(root);
    } else {
      start();
    }
  }

  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    var roots = [];
    if (node.matches && node.matches('.shot-frame, .slk-card-real')) roots.push(node);
    if (node.querySelectorAll) {
      var found = node.querySelectorAll('.shot-frame, .slk-card-real');
      for (var i = 0; i < found.length; i++) roots.push(found[i]);
    }
    roots.forEach(function (root) {
      if (root.querySelector('[data-tabgroup],[data-filtergroup],[data-reveal],[data-disclosure],[data-sim-field]')) {
        initRoot(root);
      }
    });
  }

  scan(document.body);

  var mo = new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      for (var i = 0; i < m.addedNodes.length; i++) scan(m.addedNodes[i]);
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
})();
