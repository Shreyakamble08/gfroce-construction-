
/* Renders image-based or text-only category cards
   and one independent overlay per category. */

(function () {
  var data = window.GF_SERVICE;
  var grid = document.getElementById('category-grid');

  if (!data || !grid) return;

  var esc = GF.escape;

  function list(items) {
    return '<ul class="check grid sm:grid-cols-2 gap-x-8">' +
      items.map(function (t, i) {
        return '<li style="--i:' + i + '">' +
          '<i class="fa-solid fa-check"></i>' +
          '<span>' + esc(t) + '</span>' +
          '</li>';
      }).join('') +
      '</ul>';
  }

  function heading(t) {
    return '<h3 class="eyebrow mt-7 first:mt-0">' + t + '</h3>';
  }

  data.categories.forEach(function (cat, i) {
    var num = String(i + 1).padStart(2, '0');

    var wrap = document.createElement('div');
    wrap.className = 'reveal precast-card-wrap';
    wrap.style.setProperty('--d', (i % 3) * 0.09 + 's');

    /* =====================================
       TEXT-ONLY CATALOGUE (PMC)
    ===================================== */

    if (data.catalogueStyle === 'text') {

      wrap.classList.add('service-text-card-wrap');

      wrap.innerHTML =
        '<article class="service-text-card">' +

          '<div class="service-text-card-top">' +
            '<span class="service-text-card-number">' + num + '</span>' +
            '<span class="service-text-card-line"></span>' +
          '</div>' +

          '<h3 class="service-text-card-title">' +
            esc(cat.title) +
          '</h3>' +

          '<button type="button"' +
            ' class="precast-know-more"' +
            ' aria-haspopup="dialog"' +
            ' aria-controls="ov-' + cat.id + '">' +
            'Know More' +
            ' <i class="fa-solid fa-arrow-right"></i>' +
          '</button>' +

        '</article>';

    }

    /* =====================================
       IMAGE-BASED CATALOGUE (OTHER PAGES)
    ===================================== */

    else {

      var imagePath = cat.imagePath || cat.image || data.image;

      wrap.innerHTML =
        '<article class="precast-card">' +

          '<div class="precast-card-image">' +
            '<img src="' + esc(imagePath) + '"' +
            ' alt="' + esc(cat.title) + '"' +
            ' loading="lazy"' +
            ' onerror="this.style.display=\'none\'">' +
            '<span class="precast-card-number">' + num + '</span>' +
          '</div>' +

          '<div class="precast-card-content">' +
            '<h3 class="precast-card-title">' +
              esc(cat.title) +
            '</h3>' +

            '<button type="button"' +
              ' class="precast-know-more"' +
              ' aria-haspopup="dialog"' +
              ' aria-controls="ov-' + cat.id + '">' +
              'Know More' +
              ' <i class="fa-solid fa-arrow-right"></i>' +
            '</button>' +
          '</div>' +

        '</article>';
    }

    grid.appendChild(wrap);

    /* =====================================
       EXISTING OVERLAY CONTENT
    ===================================== */

    var body = '<p class="lead mb-2">' + esc(cat.summary) + '</p>';

    if (cat.specs) {
      body += heading('Specification') +
        '<dl class="border border-line">' +
        cat.specs.map(function (s) {
          return '<div class="grid sm:grid-cols-[180px_1fr] gap-1 p-4 border-b border-line last:border-0">' +
            '<dt class="text-mute">' + esc(s[0]) + '</dt>' +
            '<dd class="font-medium">' + esc(s[1]) + '</dd>' +
            '</div>';
        }).join('') +
        '</dl>';
    }

    if (cat.items) {
      body += heading(data.itemsLabel || 'Services included') + list(cat.items);
    }

    if (data.note) {
      body += '<p class="mt-6 text-xs text-mute leading-relaxed">' +
        esc(data.note) + '</p>';
    }

    var subject = 'Enquiry: ' + cat.title;
    var dlg = document.createElement('dialog');

    dlg.className = 'overlay';
    dlg.id = 'ov-' + cat.id;
    dlg.setAttribute('aria-labelledby', 'ovt-' + cat.id);

    dlg.innerHTML =
      '<div class="panel">' +
        '<div class="panel-head" style="--img:url(\'' +
          new URL(data.image, location.href).href + '\')">' +

          '<p class="eyebrow !mb-2">' +
            esc(data.name) + ' · ' + num +
          '</p>' +

          '<h2 class="h-sec !text-2xl sm:!text-3xl" id="ovt-' + cat.id + '">' +
            esc(cat.title) +
          '</h2>' +

          '<button type="button" class="panel-close" aria-label="Close ' +
            esc(cat.title) + '">' +
            '<i class="fa-solid fa-xmark"></i>' +
          '</button>' +

        '</div>' +

        '<div class="panel-body">' +
          body +

          '<div class="flex flex-wrap gap-3 mt-8">' +
            '<a class="btn btn-gold" href="contact.html?service=' +
              encodeURIComponent(data.name) + '&amp;subject=' +
              encodeURIComponent(subject) + '">' +
              'Send Enquiry <i class="fa-solid fa-arrow-right"></i>' +
            '</a>' +

            '<a class="btn btn-line" target="_blank" rel="noopener" href="' +
              GF.whatsapp('Hello G-FORCE Team,\n\nI would like to enquire about ' +
                cat.title + ' (' + data.name + ').') + '">' +
              '<i class="fa-brands fa-whatsapp"></i> WhatsApp' +
            '</a>' +
          '</div>' +

        '</div>' +
      '</div>';

    document.body.appendChild(dlg);

    function open() {
      clearTimeout(dlg._timer);
      GF.lockScroll();
      dlg.showModal();
      dlg.querySelector('.panel-body').scrollTop = 0;
      void dlg.offsetWidth;
      dlg.classList.add('show');
    }

    function close() {
      if (!dlg.classList.contains('show')) return;
      dlg.classList.remove('show');

      dlg._timer = setTimeout(function () {
        dlg.close();
      }, 350);
    }

    wrap.querySelector('.precast-know-more').addEventListener('click', open);

    dlg.querySelector('.panel-close').addEventListener('click', close);

    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) close();
    });

    dlg.addEventListener('cancel', function (e) {
      e.preventDefault();
      close();
    });

    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });

    dlg.addEventListener('close', function () {
      dlg.classList.remove('show');
      GF.unlockScroll();
      wrap.querySelector('.precast-know-more').focus({ preventScroll: true });
    });
  });

  GF.reveal(grid);
})();
