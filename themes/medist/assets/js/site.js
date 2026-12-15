/* medist.org site script: search, tables on phones, table of contents.
   Plain JavaScript, no dependencies. lunr (search) is loaded only when someone searches. */
(function () {
  'use strict';

  /* ---------- Search ----------
     The header form searches the language's search index with lunr.
     Results replace the page content; the address gets #search=term, so the
     back button returns to the page and a search can be linked. */
  var form = document.getElementById('search');
  var input = document.getElementById('search-input');
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.search-link');
  var results = document.getElementById('search-results');
  var content = document.getElementById('main-content');
  var index = null, docs = {}, loading = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function loadIndex() {
    if (loading) return loading;
    var d = form.dataset, base = d.lunr;
    loading = loadScript(base + 'lunr.min.js').then(function () {
      if (d.lang !== 'en') {
        return loadScript(base + 'lunr.stemmer.support.min.js')
          .then(function () { return loadScript(base + 'lunr.' + d.lang + '.min.js'); })
          .catch(function () { /* search still works without the stemmer */ });
      }
    }).then(function () {
      return fetch(d.index).then(function (r) { return r.json(); });
    }).then(function (list) {
      index = lunr(function () {
        if (d.lang !== 'en' && lunr[d.lang]) this.use(lunr[d.lang]);
        this.ref('uri');
        this.field('title', { boost: 10 });
        this.field('description', { boost: 4 });
        this.field('tags', { boost: 2 });
        this.field('content');
        var self = this;
        list.forEach(function (doc) { docs[doc.uri] = doc; self.add(doc); });
      });
    });
    return loading;
  }

  // Each word also matches as a prefix ("hypo" finds "hyponatremia").
  function query(term) {
    var words = term.toLowerCase().replace(/[:^~+\-*"()]/g, ' ').split(/\s+/).filter(Boolean);
    return index.query(function (q) {
      words.forEach(function (w) {
        q.term(w, { boost: 10 });
        q.term(w, { wildcard: lunr.Query.wildcard.TRAILING, boost: 1 });
      });
    });
  }

  function show(on) {
    results.hidden = !on;
    content.hidden = on;
  }

  function render(term, hits) {
    var d = form.dataset;
    var label = hits.length === 0 ? d.noresult : hits.length === 1 ? d.oneresult
      : hits.length === 2 ? d.tworesults : d.xresults.replace('%number%', hits.length);
    document.getElementById('search-count').textContent = label;
    var list = document.getElementById('search-list');
    list.textContent = '';
    hits.forEach(function (h) {
      var doc = docs[h.ref];
      var li = document.createElement('li');
      var a = document.createElement('a'); a.className = 'item'; a.href = doc.uri;
      var t = document.createElement('span'); t.className = 't'; t.textContent = doc.title; a.appendChild(t);
      if (doc.section === 'checklists' || doc.section === 'calculators') {
        var k = document.createElement('span');
        k.className = 'kind ' + (doc.section === 'checklists' ? 'type-checklist' : 'type-calculator');
        k.textContent = doc.section === 'checklists' ? d.checklists : d.calculators;
        a.appendChild(k);
      }
      if (doc.description) {
        var s = document.createElement('span'); s.className = 'd'; s.textContent = doc.description; a.appendChild(s);
      }
      li.appendChild(a); list.appendChild(li);
    });
  }

  function search(term, push) {
    term = term.trim();
    if (!term) return;
    input.value = term;
    loadIndex().then(function () {
      render(term, query(term));
      show(true);
      window.scrollTo(0, 0);
      if (push) history.pushState({ type: 'search', term: term }, '', '#search=' + encodeURIComponent(term));
      input.blur();
    }).catch(function () {
      document.getElementById('search-count').textContent = form.dataset.error;
      document.getElementById('search-list').textContent = '';
      show(true);
    });
  }

  function termFromHash() {
    var m = /^#search=(.*)$/.exec(location.hash);
    return m ? decodeURIComponent(m[1]) : null;
  }

  if (form && results && content) {
    form.addEventListener('submit', function (e) { e.preventDefault(); search(input.value, true); });

    // Other search fields (404 page) use the same search.
    document.querySelectorAll('[data-search-proxy]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        search(f.querySelector('input').value, true);
      });
    });

    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = header.classList.toggle('search-open');
        toggle.setAttribute('aria-expanded', open);
        if (open) input.focus();
      });
    }

    document.getElementById('search-close').addEventListener('click', function (e) {
      e.preventDefault();
      if (history.state && history.state.type === 'search') history.back();
      else { show(false); history.replaceState(null, '', location.pathname); }
    });

    window.addEventListener('popstate', function () {
      var term = termFromHash();
      if (term) search(term, false);
      else { show(false); input.value = ''; }
    });

    var initial = termFromHash();
    if (initial) search(initial, false);
  }

  /* ---------- Tables on phones ----------
     Default: the table fits the screen and the text wraps. Where a table with three or
     more columns is cramped, a button switches to a wider layout that scrolls sideways,
     with the first column kept in view. The choice is remembered for all tables. */
  var wraps = document.querySelectorAll('.table-wrap');
  if (wraps.length) {
    var KEY = 'medist-tables';
    var labels = document.documentElement.dataset;
    var icon = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h12M5 5 2 8l3 3M11 5l3 3-3 3"/></svg>';
    var pref = function () { try { return localStorage.getItem(KEY) === 'scroll'; } catch (e) { return false; } };
    var save = function (v) { try { localStorage.setItem(KEY, v ? 'scroll' : 'fit'); } catch (e) { /* private mode */ } };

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
      function check() {
        var was = w.classList.contains('is-scroll');
        w.classList.add('is-scroll');
        w.classList.remove('no-sticky');
        var cols = Math.max.apply(null, [].map.call(table.rows, function (r) { return r.cells.length; }));
        var wide = cols >= 3 && table.offsetWidth > box.clientWidth + 8;
        // Keep the first column in view only if it leaves enough room for the rest.
        var first = table.querySelector('tbody tr > :first-child');
        w.classList.toggle('no-sticky', !first || first.offsetWidth > box.clientWidth * 0.45);
        w.classList.toggle('is-scroll', was);
        w.classList.toggle('can-scroll', wide);
        set(wide ? pref() : false);
      }
      btn.addEventListener('click', function () {
        save(!w.classList.contains('is-scroll'));
        wraps.forEach(function (o) { if (o.classList.contains('can-scroll')) o.dispatchEvent(new Event('table-mode')); });
      });
      w.addEventListener('table-mode', function () { set(pref()); });
      check();
      var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(check, 150); });
    });
  }

  /* ---------- Table of contents ----------
     Marks the section being read in the desktop contents list. On phones the
     "Contents" bar stays at the top of the screen and names the current section. */
  var tocLinks = document.querySelectorAll('.toc nav a, .toc-mobile nav a');
  if (tocLinks.length) {
    var mobile = document.getElementById('toc-mobile');
    var current = mobile && mobile.querySelector('.toc-current');
    var heads = [].slice.call(document.querySelectorAll('.prose h2[id], .prose h3[id]'));
    var tocIds = {};
    tocLinks.forEach(function (a) { tocIds[decodeURIComponent(a.hash.slice(1))] = true; });
    heads = heads.filter(function (h) { return tocIds[h.id]; });
    var lastId = null, ticking = false;

    var update = function () {
      ticking = false;
      var offset = 96, active = null, activeH2 = null;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top - offset <= 0) {
          active = heads[i];
          if (active.tagName === 'H2') activeH2 = active;
        } else break;
      }
      if (mobile) {
        var stuck = mobile.getBoundingClientRect().top <= 0.5 && window.scrollY > 0;
        mobile.classList.toggle('is-stuck', stuck);
        if (current) current.textContent = stuck && activeH2 ? activeH2.textContent : '';
      }
      var id = active ? active.id : null;
      if (id === lastId) return;
      lastId = id;
      tocLinks.forEach(function (a) {
        var on = id !== null && decodeURIComponent(a.hash.slice(1)) === id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        /* Desktop contents list with its own scrollbar: keep the active entry in view */
        var box = on && a.closest('.toc');
        if (box && box.scrollHeight > box.clientHeight) {
          var r = a.getBoundingClientRect(), br = box.getBoundingClientRect();
          if (r.top < br.top + 24) box.scrollTop -= br.top + 24 - r.top;
          else if (r.bottom > br.bottom - 24) box.scrollTop += r.bottom - br.bottom + 24;
        }
      });
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    if (mobile) {
      mobile.querySelectorAll('nav a').forEach(function (a) {
        a.addEventListener('click', function () { mobile.open = false; });
      });
    }
  }
})();
