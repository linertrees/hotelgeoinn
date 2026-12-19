/* Clima en el footer (Open-Meteo, sin clave). Compartido por todas las páginas */
{
/* ---------- Clima (Open-Meteo, sin clave) ---------- */
const svgI = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const WX_ICON = {
  sun: svgI('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  part: svgI('<path d="M8 3.5v1.2M3.5 8h1.2M4.8 4.8l.9.9M11.2 4.8l-.9.9"/><path d="M5.5 10.8A3 3 0 1 1 10.6 7.6"/><path d="M8.5 20h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.3A2.9 2.9 0 0 0 8.5 20z"/>'),
  cloud: svgI('<path d="M7 18.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18.5z"/>'),
  rain: svgI('<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M9 17.5l-1 2.5M13 17.5l-1 2.5M17 17.5l-1 2.5"/>'),
  storm: svgI('<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M12.5 15.5l-2 3.5h3l-2 3"/>')
};
const wxKind = c => c <= 1 ? 'sun' : c === 2 ? 'part' : c <= 48 ? 'cloud' : c >= 95 ? 'storm' : 'rain';
const wxText = c => c === 0 ? 'Despejado' : c <= 2 ? 'Parcialmente nublado' : c === 3 ? 'Muy nublado' : c <= 48 ? 'Neblina' : c <= 67 ? 'Lluvia' : c <= 82 ? 'Chubascos' : 'Tormenta';
const WDAYS = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
const drawWx = (w, sample) => {
  document.getElementById('wx-icon').innerHTML = WX_ICON[wxKind(w.now.code)];
  document.getElementById('wx-temp').textContent = Math.round(w.now.t) + '°C';
  document.getElementById('wx-desc').textContent = wxText(w.now.code);
  document.getElementById('wx-days').innerHTML = w.days.map((d, k) => `<li><b>${k ? WDAYS[new Date(d.date + 'T12:00:00').getDay()] : 'Hoy'}</b>${WX_ICON[wxKind(d.code)]}<span><i>${Math.round(d.max)}°</i> / ${Math.round(d.min)}°</span></li>`).join('');
  const note = document.getElementById('wx-note');
  note.hidden = !sample;
  if (sample) note.textContent = 'Pronóstico de ejemplo: esta vista previa no puede consultar el clima en vivo. En el sitio publicado se actualiza solo.';
};
const sampleWx = () => {
  const codes = [3,80,80,80,80,0,0], mx = [32,33,33,34,34,34,36], mn = [23,24,25,26,26,25,25];
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  return {now:{t:30, code:3}, days:codes.map((c, k) => { const d = new Date(); d.setDate(d.getDate() + k); return {date:iso(d), code:c, max:mx[k], min:mn[k]}; })};
};
fetch('https://api.open-meteo.com/v1/forecast?latitude=9.58&longitude=-69.22&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=America%2FCaracas&forecast_days=7')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(j => drawWx({now:{t:j.current.temperature_2m, code:j.current.weather_code}, days:j.daily.time.map((d, k) => ({date:d, code:j.daily.weather_code[k], max:j.daily.temperature_2m_max[k], min:j.daily.temperature_2m_min[k]}))}, false))
  .catch(() => drawWx(sampleWx(), true));
}
