/* Hotel GEO Inn · Wireframes (Fase 1)
   JS mínimo: menú móvil, submenú "Espacios" con teclado/táctil,
   interruptor de anotaciones y estado de los pasos del scrollytelling.
   Las animaciones definitivas se implementan en la Fase 4. */
(function () {
  document.documentElement.classList.add('js');
  const body = document.body;

  /* Menú móvil */
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* Submenú desplegable: abre con clic (táctil / móvil) y cierra con Escape */
  document.querySelectorAll('.has-sub > button').forEach((btn) => {
    const li = btn.parentElement;
    btn.addEventListener('click', () => {
      const open = li.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { li.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.has-sub.is-open').forEach((li) => {
      if (!li.contains(e.target) && window.innerWidth > 1024) {
        li.classList.remove('is-open');
        li.querySelector('button').setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* Mostrar / ocultar anotaciones del wireframe */
  const notesBtn = document.createElement('button');
  notesBtn.className = 'notes-toggle';
  notesBtn.type = 'button';
  notesBtn.textContent = 'Ocultar anotaciones';
  notesBtn.addEventListener('click', () => {
    const hidden = body.classList.toggle('hide-notes');
    notesBtn.textContent = hidden ? 'Mostrar anotaciones' : 'Ocultar anotaciones';
  });
  body.appendChild(notesBtn);

  /* Scrollytelling: el paso visible activa su panel, su punto del plano y la fase del cielo */
  document.querySelectorAll('[data-scrolly]').forEach((root) => {
    const steps = [...root.querySelectorAll('.step')];
    const layers = [...root.querySelectorAll('[data-layer]')];
    const dots = [...root.querySelectorAll('.scrolly__progress span')];
    const spots = [...root.querySelectorAll('.hotspot')];
    const sky = root.querySelector('.sky');

    const activate = (i) => {
      steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
      layers.forEach((l) => l.classList.toggle('is-active', Number(l.dataset.layer) === i));
      dots.forEach((d, k) => d.classList.toggle('is-done', k <= i));
      spots.forEach((h) => h.classList.toggle('is-active', Number(h.dataset.spot) === i));
      if (sky) sky.dataset.phase = String(Math.min(i, 4));
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) activate(steps.indexOf(en.target)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => io.observe(s));
    activate(0);
  });

  /* Respaldo de [data-reveal] para navegadores sin scroll-driven animations */
  if (!CSS.supports('animation-timeline: view()')) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach((el) => ro.observe(el));
  }
})();
