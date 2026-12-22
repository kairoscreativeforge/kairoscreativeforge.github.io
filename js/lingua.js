// Lingue del sito: italiano (testo della pagina), inglese e spagnolo (window.TESTI).
// Ogni elemento con data-i18n="chiave" prende il testo tradotto; data-i18n-t cambia il testo dei bottoni a lettere che rotolano.
(() => {
  const LINGUE = ['it', 'en', 'es'];
  const T = window.TESTI || {};
  const originali = new Map();
  const titolo0 = document.title;
  const meta = document.querySelector('meta[name="description"]');
  const desc0 = meta ? meta.content : '';

  function scegli() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LINGUE.includes(q)) return q;
    try { const s = localStorage.getItem('lingua'); if (LINGUE.includes(s)) return s; } catch (e) {}
    const n = (navigator.language || 'it').slice(0, 2).toLowerCase();
    return n === 'it' ? 'it' : n === 'es' ? 'es' : 'en';
  }

  function rotola(el) {
    el.innerHTML = '';
    [...el.dataset.t].forEach((c, i) => { const b = document.createElement('b'); b.textContent = c; b.style.transitionDelay = i * 18 + 'ms'; el.appendChild(b); });
  }

  function applica(l) {
    const d = l === 'it' ? {} : (T[l] || {});
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (!originali.has(el)) originali.set(el, el.innerHTML);
      const k = el.dataset.i18n;
      el.innerHTML = d[k] != null ? d[k] : originali.get(el);
    });
    document.querySelectorAll('[data-i18n-t]').forEach(el => {
      if (!el.dataset.tIt) el.dataset.tIt = el.dataset.t;
      const k = el.dataset.i18nT;
      el.dataset.t = d[k] != null ? d[k] : el.dataset.tIt;
      rotola(el);
    });
    document.title = d.__titolo || titolo0;
    if (meta) meta.content = d.__descrizione || desc0;
    document.documentElement.lang = l;
    document.querySelectorAll('.lingue button').forEach(b => b.classList.toggle('attiva', b.dataset.l === l));
    window.LINGUA = l;
    document.dispatchEvent(new CustomEvent('lingua', { detail: l }));
  }

  // selettore nella barra in alto
  const st = document.createElement('style');
  st.textContent = '.lingue{display:flex;gap:2px;padding:3px;border:1px solid rgba(255,255,255,.12);border-radius:999px;margin-left:24px}' +
    '.lingue button{font:500 11px "JetBrains Mono",ui-monospace,monospace;letter-spacing:.06em;color:rgba(243,238,233,.55);background:none;border:0;padding:6px 9px;border-radius:999px;cursor:pointer;transition:color .2s,background .2s}' +
    '.lingue button:hover{color:#fff}.lingue button.attiva{background:#F3EEE9;color:#0A0807}' +
    'nav .destra{display:flex;align-items:center}' +
    '@media (max-width:480px){.lingue{margin-left:10px}.lingue button{padding:6px 7px}}';
  document.head.appendChild(st);
  const nav = document.querySelector('nav');
  if (nav) {
    const voci = nav.querySelector('.voci');
    const destra = document.createElement('div');
    destra.className = 'destra';
    if (voci) { voci.replaceWith(destra); destra.appendChild(voci); } else nav.appendChild(destra);
    const box = document.createElement('div');
    box.className = 'lingue';
    box.setAttribute('aria-label', 'Lingua / Language / Idioma');
    LINGUE.forEach(l => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.l = l; b.textContent = l.toUpperCase();
      b.onclick = () => { try { localStorage.setItem('lingua', l); } catch (e) {} applica(l); };
      box.appendChild(b);
    });
    destra.appendChild(box);
  }

  applica(scegli());
})();
