/* Calendario GEO Inn: mismo aspecto que el selector de huéspedes.
   Rango (llegada y salida) o una sola fecha. Valores en inputs ocultos con formato AAAA-MM-DD.
   En móvil se abre como hoja inferior. */
window.GeoCal = (() => {
  const MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const DIA = ['L','M','M','J','V','S','D'];
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = v => v ? new Date(v + 'T12:00') : null;
  const corto = v => v ? parse(v).toLocaleDateString('es-VE', {weekday:'short', day:'numeric', month:'short'}).replace('.', '') : '';
  const noches = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const hoy = () => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; };
  const mobile = () => matchMedia('(max-width:760px)').matches;
  let abierto = null;
  const cerrarTodo = () => { if (abierto) abierto.close(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && abierto) { const f = abierto.focusBack; abierto.close(); f && f.focus(); } });
  document.addEventListener('click', e => { if (abierto && !abierto.contains(e.target)) abierto.close(); });

  function attach(o) {
    // o: {mode:'range'|'single', fields:[btn] o [btnIn, btnOut], inputs:[inp] o [inIn, inOut], wrap, place:'up'|'down', months, onChange}
    const range = o.mode === 'range';
    const pop = document.createElement('div');
    pop.className = 'cal-pop' + (o.place === 'up' ? ' up' : '');
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', range ? 'Elegir llegada y salida' : 'Elegir fecha');
    o.wrap.append(pop);
    let vista = parse(o.inputs[0].value) || hoy(); vista = new Date(vista.getFullYear(), vista.getMonth(), 1, 12);
    let editando = 0; // 0 llegada, 1 salida
    const min = iso(hoy());

    const pintarCampos = () => {
      o.fields.forEach((f, k) => { const v = o.inputs[k].value; f.textContent = v ? corto(v) : (k ? 'Elige salida' : 'Elige fecha'); f.classList.toggle('vacio', !v); });
      o.onChange && o.onChange();
    };
    const mesHTML = base => {
      const y = base.getFullYear(), m = base.getMonth();
      const primero = (new Date(y, m, 1).getDay() + 6) % 7, total = new Date(y, m + 1, 0).getDate();
      const a = o.inputs[0].value, b = range ? o.inputs[1].value : '';
      let celdas = '';
      for (let i = 0; i < primero; i++) celdas += '<span></span>';
      for (let d = 1; d <= total; d++) {
        const v = `${y}-${pad(m + 1)}-${pad(d)}`;
        const cls = [v === a ? 'ini' : '', v === b ? 'fin' : '', a && b && v > a && v < b ? 'entre' : '', v === min ? 'hoy' : ''].join(' ').trim();
        celdas += `<button type="button" data-v="${v}" class="${cls}" ${v < min ? 'disabled' : ''} aria-pressed="${v === a || v === b}" aria-label="${d} de ${MES[m]}">${d}</button>`;
      }
      return `<div class="cal-m"><p class="cal-t">${MES[m]} ${y}</p><div class="cal-g">${DIA.map(x => `<abbr>${x}</abbr>`).join('')}${celdas}</div></div>`;
    };
    const pie = () => {
      const a = o.inputs[0].value, b = range ? o.inputs[1].value : '';
      if (!range) return a ? corto(a) : 'Elige una fecha';
      if (a && b) { const n = noches(a, b); return `${corto(a)} a ${corto(b)}, ${n} ${n === 1 ? 'noche' : 'noches'}`; }
      return editando ? 'Ahora elige la salida' : 'Elige la llegada';
    };
    const render = () => {
      const meses = mobile() ? 1 : (o.months || 2);
      let html = '';
      for (let k = 0; k < meses; k++) html += mesHTML(new Date(vista.getFullYear(), vista.getMonth() + k, 1, 12));
      const antes = new Date(vista.getFullYear(), vista.getMonth(), 1) <= new Date(hoy().getFullYear(), hoy().getMonth(), 1);
      pop.innerHTML = `<div class="cal-nav"><button type="button" class="cal-a" data-n="-1" aria-label="Mes anterior" ${antes ? 'disabled' : ''}><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M11 3L5 9l6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button><button type="button" class="cal-a" data-n="1" aria-label="Mes siguiente"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div><div class="cal-ms">${html}</div><div class="cal-f"><p aria-live="polite">${pie()}</p><button type="button" class="btn cal-ok">Listo</button></div>`;
    };
    const elegir = v => {
      if (!range) { o.inputs[0].value = v; pintarCampos(); render(); return; }
      const a = o.inputs[0].value;
      if (editando === 0 || !a || v <= a) { o.inputs[0].value = v; o.inputs[1].value = ''; editando = 1; }
      else { o.inputs[1].value = v; editando = 0; }
      pintarCampos(); render();
    };
    pop.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.v) return elegir(b.dataset.v);
      if (b.dataset.n) { vista = new Date(vista.getFullYear(), vista.getMonth() + +b.dataset.n, 1, 12); return render(); }
      if (b.classList.contains('cal-ok')) { if (range && o.inputs[0].value && !o.inputs[1].value) { const d = parse(o.inputs[0].value); d.setDate(d.getDate() + 1); o.inputs[1].value = iso(d); pintarCampos(); } ctrl.close(); o.fields[0].focus(); }
    });
    const ctrl = {
      contains: el => pop.contains(el) || o.fields.includes(el),
      close: () => { pop.hidden = true; document.body.classList.remove('sheet'); o.fields.forEach(f => f.setAttribute('aria-expanded', false)); if (abierto === ctrl) abierto = null; },
      focusBack: o.fields[0]
    };
    o.fields.forEach((f, k) => {
      f.setAttribute('aria-haspopup', 'dialog'); f.setAttribute('aria-expanded', false);
      f.addEventListener('click', e => {
        e.stopPropagation();
        if (!pop.hidden && editando === k) return ctrl.close();
        cerrarTodo(); document.dispatchEvent(new Event('geocal-open')); editando = k; ctrl.focusBack = f;
        const v = parse(o.inputs[k].value) || parse(o.inputs[0].value); if (v) vista = new Date(v.getFullYear(), v.getMonth(), 1, 12);
        (mobile() ? document.body : o.wrap).append(pop); render(); pop.hidden = false; abierto = ctrl; f.setAttribute('aria-expanded', true);
        if (mobile()) document.body.classList.add('sheet');
        const sel = pop.querySelector('button[aria-pressed=true]') || pop.querySelector('.cal-g button:not([disabled])'); sel && sel.focus({preventScroll:true});
      });
    });
    addEventListener('resize', () => { if (!pop.hidden) render(); });
    pintarCampos();
    return {refresh: pintarCampos, close: ctrl.close};
  }
  return {attach, iso, corto, noches, parse, cerrarTodo, registrar: c => { abierto = c; }};
})();
