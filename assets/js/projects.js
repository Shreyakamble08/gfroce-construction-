/*
 * Project gallery. ADD REAL PROJECTS HERE.
 * Each entry: title, category (used by the filters), image, photos (extra images),
 * description, and details as [label, value] pairs such as ['Location', '...'].
 */
(function () {
  var PENDING = 'Project names, photographs and details for this category will be published here. Contact us to discuss similar requirements.';
  var projects = [
    { title: 'Infrastructure Development', category: 'Infrastructure', image: 'assets/images/projects/infrastructure.webp', description: 'Road, drainage, culvert, bridge and site development works.', photos: [], details: [] },
    { title: 'Industrial Construction', category: 'Industrial', image: 'assets/images/projects/industrial.webp', description: 'Factory buildings, industrial sheds, PEB structures and warehouses.', photos: [], details: [] },
    { title: 'Commercial Projects', category: 'Commercial', image: 'assets/images/projects/commercial.webp', description: 'Commercial, office, showroom, hospitality and institutional buildings.', photos: [], details: [] },
    { title: 'Civil & Structural Projects', category: 'Civil', image: 'assets/images/projects/construction.webp', description: 'RCC, foundation, structural and finishing works.', photos: [], details: [] }
  ];

  var grid = document.getElementById('project-grid');
  if (!grid) return;
  var esc = GF.escape;
  var filters = document.getElementById('project-filters');
  var dlg = document.getElementById('project-overlay');
  var limit = Number(grid.dataset.limit) || projects.length;

  function close() {
    if (!dlg.classList.contains('show')) return;
    dlg.classList.remove('show');
    setTimeout(function () { dlg.close(); }, 350);
  }
  dlg.querySelector('.panel-close').addEventListener('click', close);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(); } });
  var opener;
  dlg.addEventListener('close', function () { dlg.classList.remove('show'); GF.unlockScroll(); if (opener) opener.focus({ preventScroll: true }); });

  function open(p, button) {
    opener = button;
    dlg.querySelector('[data-cat]').textContent = p.category;
    dlg.querySelector('h2').textContent = p.title;
    dlg.querySelector('.panel-body').innerHTML =
      [p.image].concat(p.photos).map(function (src) { return '<img class="w-full max-h-[340px] object-cover mb-4" src="' + esc(src) + '" alt="' + esc(p.title) + '">'; }).join('') +
      '<p class="lead">' + esc(p.description) + '</p>' +
      (p.details.length
        ? '<dl class="mt-5">' + p.details.map(function (d) { return '<div class="flex gap-4 py-2 border-b border-line"><dt class="text-mute w-28">' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl>'
        : '<p class="mt-4 p-4 border border-line text-sm text-mute">' + PENDING + ' The image shown is representative.</p>') +
      '<a class="btn btn-gold mt-7" href="contact.html?subject=' + encodeURIComponent('Enquiry: ' + p.title) + '">Discuss a similar project <i class="fa-solid fa-arrow-right"></i></a>';
    GF.lockScroll();
    dlg.showModal();
    dlg.querySelector('.panel-body').scrollTop = 0;
    void dlg.offsetWidth;
    dlg.classList.add('show');
  }

  function render(filter) {
  grid.innerHTML = '';

  var shown = projects
    .filter(function (p) {
      return filter === 'All' || p.category === filter;
    })
    .slice(0, limit);

  shown.forEach(function (p, i) {

    var card = document.createElement('article');

    card.className = 'card project-card pop';
    card.style.setProperty('--d', i * 0.08 + 's');

    card.innerHTML =
      '<div class="project-card-image">' +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      '</div>' +

      '<div class="project-card-content">' +

        '<p class="project-category">' +
          esc(p.category) +
        '</p>' +

        '<h3 class="project-title">' +
          esc(p.title) +
        '</h3>' +

        '<p class="project-description">' +
          esc(p.description) +
        '</p>' +

        '<button type="button" class="card-link project-link">' +
          'View Project <i class="fa-solid fa-arrow-right"></i>' +
          '<span class="sr-only">' + esc(p.title) + '</span>' +
        '</button>' +

      '</div>';

    var button = card.querySelector('button');

    button.addEventListener('click', function () {
      open(p, button);
    });

    grid.appendChild(card);
  });
}

  if (filters) {
    ['All'].concat(projects.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }))
      .forEach(function (name, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'filter'; b.textContent = name;
        b.setAttribute('aria-pressed', i === 0);
        b.addEventListener('click', function () {
          filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          render(name);
        });
        filters.appendChild(b);
      });
  }
  render('All');
})();
