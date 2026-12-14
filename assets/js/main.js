/* Shared behaviour: component loading, scroll lock, reveal animations. */
(function () {
  var GF = window.GF = { phone: '919001947003' };
  var locks = 0, savedY = 0;

  GF.lockScroll = function () {
    if (locks++) return;
    savedY = window.scrollY;
    var gap = innerWidth - document.documentElement.clientWidth;
    Object.assign(document.body.style, { position: 'fixed', top: -savedY + 'px', left: '0', right: '0', paddingRight: gap + 'px' });
  };
  GF.unlockScroll = function () {
    if (!locks || --locks) return;
    Object.assign(document.body.style, { position: '', top: '', left: '', right: '', paddingRight: '' });
    window.scrollTo({ top: savedY, behavior: 'instant' });
  };

  GF.whatsapp = function (text) {
    return 'https://wa.me/' + GF.phone + (text ? '?text=' + encodeURIComponent(text) : '');
  };

  GF.escape = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var observer = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });

  GF.reveal = function (scope) {
    (scope || document).querySelectorAll('.reveal, .steps').forEach(function (el) {
      if (observer) observer.observe(el); else el.classList.add('in');
    });
  };

  function include(id, url) {
    var host = document.getElementById(id);
    if (!host) return;
    fetch(url)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) {
        host.innerHTML = html;
        // Scripts inserted through innerHTML do not run, so re-create them.
        host.querySelectorAll('script').forEach(function (old) {
          var s = document.createElement('script');
          s.textContent = old.textContent;
          old.replaceWith(s);
        });
      })
      .catch(function () { fallback(id, host); });
  }

  // Shown only when a component cannot be fetched (e.g. a page opened straight from disk).
  function fallback(id, host) {
    var links = [['index.html', 'Home'], ['about.html', 'About'], ['services.html', 'Services'], ['projects.html', 'Projects'], ['contact.html', 'Contact']]
      .map(function (l) { return '<a class="px-3 py-2 hover:text-gold2" href="' + l[0] + '">' + l[1] + '</a>'; }).join('');
    host.innerHTML = '<div class="' + (id === 'site-header' ? 'absolute top-0 inset-x-0 z-50 bg-matte/90' : 'bg-slate2') +
      ' border-y border-line"><nav class="container flex flex-wrap items-center justify-center gap-1 py-4 font-head">' + links +
      '<a class="px-3 py-2 text-gold2" href="tel:+919001947003">+91 90019 47003</a></nav></div>';
  }

  include('site-header', 'components/header.html');
  include('site-footer', 'components/footer.html');
  GF.reveal();
})();
