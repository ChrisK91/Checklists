/* Tables on narrow screens.
   Default: the table fits the screen width and the text wraps.
   If that makes it cramped, a button switches to a wider layout that scrolls sideways,
   with the first column kept in view. The choice is remembered for all tables. */
(function () {
  var wraps = document.querySelectorAll('.table-wrap');
  if (!wraps.length) return;
  var KEY = 'medist-tables';
  var labels = document.documentElement.dataset;
  var icon = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h12M5 5 2 8l3 3M11 5l3 3-3 3"/></svg>';
  function pref() { try { return localStorage.getItem(KEY) === 'scroll'; } catch (e) { return false; } }
  function save(v) { try { localStorage.setItem(KEY, v ? 'scroll' : 'fit'); } catch (e) {} }

  wraps.forEach(function (w) {
    var box = w.querySelector('.table-scroll'), table = w.querySelector('table');
    var bar = document.createElement('div'); bar.className = 'table-tools';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'table-toggle';
    bar.appendChild(btn); w.insertBefore(bar, box);

    function set(scroll) {
      w.classList.toggle('is-scroll', scroll);
      btn.setAttribute('aria-pressed', scroll);
      btn.innerHTML = icon + '<span>' + (scroll ? labels.tableFit : labels.tableScroll) + '</span>';
    }
    // Only offer the switch where the wide layout does not fit the screen.
    function check() {
      var was = w.classList.contains('is-scroll');
      w.classList.add('is-scroll');
      w.classList.remove('no-sticky');
      // Two-column tables read fine when wrapped; only offer the switch from three columns on.
      var cols = Math.max.apply(null, [].map.call(table.rows, function (r) { return r.cells.length; }));
      var wide = cols >= 3 && table.offsetWidth > box.clientWidth + 8;
      // Keep the first column in view only if it leaves enough room for the rest.
      var first = table.querySelector('tbody tr > :first-child');
      w.classList.toggle('no-sticky', !first || first.offsetWidth > box.clientWidth * 0.45);
      w.classList.toggle('is-scroll', was);
      w.classList.toggle('can-scroll', wide);
      if (!wide) set(false); else set(pref());
    }
    btn.addEventListener('click', function () {
      var v = !w.classList.contains('is-scroll'); save(v);
      wraps.forEach(function (o) { if (o.classList.contains('can-scroll')) o.dispatchEvent(new Event('table-mode')); });
    });
    w.addEventListener('table-mode', function () { set(pref()); });
    check();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(check, 150); });
  });
})();
