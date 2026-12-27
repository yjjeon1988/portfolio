(function () {
  var backdrop = document.getElementById('drawer-backdrop');
  var drawer = document.getElementById('drawer');
  var drawerBody = document.getElementById('drawer-body');
  var closeBtn = document.getElementById('drawer-close');
  if (!backdrop || !drawer || !drawerBody) return;

  var cache = {};
  var lastTrigger = null;

  function isPlainClick(e) {
    return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  }

  function fetchFragment(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    return fetch('fragments/' + id + '.html')
      .then(function (res) { if (!res.ok) throw new Error('fragment fetch failed: ' + id); return res.text(); })
      .then(function (html) { cache[id] = html; return html; });
  }

  function openDrawer(id, trigger) {
    fetchFragment(id).then(function (html) {
      drawerBody.innerHTML = html;
      drawerBody.scrollTop = 0;
      backdrop.classList.add('open');
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.classList.add('drawer-open');
      if (location.hash !== '#p' + id) {
        history.pushState({ drawer: id }, '', '#p' + id);
      }
      lastTrigger = trigger || lastTrigger;
      if (closeBtn) closeBtn.focus();
    }).catch(function (err) {
      console.error(err);
    });
  }

  function closeDrawer(skipHistory) {
    if (!drawer.classList.contains('open')) return;
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (!skipHistory && /^#p/.test(location.hash)) {
      history.pushState({}, '', location.pathname + '#menu');
    }
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  }

  document.addEventListener('click', function (e) {
    var menuItem = e.target.closest('.menu-item[data-id]');
    if (menuItem && isPlainClick(e)) {
      e.preventDefault();
      openDrawer(menuItem.getAttribute('data-id'), menuItem);
      return;
    }
    var pagerLink = e.target.closest('.pager-link[data-id]');
    if (pagerLink && isPlainClick(e)) {
      e.preventDefault();
      openDrawer(pagerLink.getAttribute('data-id'), pagerLink);
      return;
    }
    if (e.target.closest('[data-action="close"]')) {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.target === backdrop || e.target === closeBtn) {
      closeDrawer();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  window.addEventListener('popstate', function () {
    var m = /^#p(\d+)$/.exec(location.hash);
    if (m) openDrawer(m[1]);
    else closeDrawer(true);
  });

  var initial = /^#p(\d+)$/.exec(location.hash);
  if (initial) openDrawer(initial[1]);
})();
