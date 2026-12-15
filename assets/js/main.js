/* Aparición suave de bloques al entrar en pantalla.
   Sin JS (o con prefers-reduced-motion) todo el contenido se ve igual. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nodes = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window) || !nodes.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  nodes.forEach(function (node) { io.observe(node); });
})();

/* La cabecera flota transparente arriba y se tiñe en cuanto se hace scroll. */
(function () {
  var head = document.querySelector('.masthead');
  if (!head) return;
  function update() {
    head.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
})();


/* Listado de proyectos: filtros por tipo y "Ver todos los proyectos" (9 + resto). */
(function () {
  var grid = document.getElementById('bento-grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.bento-card'));
  var pills = document.querySelectorAll('.pill[data-filter]');
  var toggle = document.getElementById('bento-toggle');
  var moreWrap = toggle ? toggle.parentNode : null;
  var LIMIT = 9;
  var filter = 'all';
  var expanded = false;

  function apply() {
    var shown = 0;
    var matched = 0;

    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-cat') === filter;
      if (!match) {
        card.hidden = true;
        return;
      }
      matched++;
      var visible = expanded || shown < LIMIT;
      shown++;
      card.hidden = !visible;
    });

    if (toggle) {
      var hasMore = matched > LIMIT;
      toggle.hidden = !hasMore;
      if (moreWrap) moreWrap.hidden = !hasMore;
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      toggle.innerHTML = (expanded ? 'Ver menos proyectos' : 'Ver todos los proyectos') +
        ' <span class="btn__arrow" aria-hidden="true">→</span>';
    }
  }

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filter = pill.getAttribute('data-filter') || 'all';
      expanded = false;
      pills.forEach(function (p) {
        var on = p === pill;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  if (toggle) {
    toggle.addEventListener('click', function () {
      expanded = !expanded;
      apply();
    });
  }

  apply();
})();
