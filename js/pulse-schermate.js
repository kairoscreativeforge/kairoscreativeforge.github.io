// Schermate di Pulse AutoClicker per la pagina app-pulse.html.
// Ridisegnate dal pannello vero dell'app (barra dei menu) e dal suo codice.
(() => {
 const $ = id => document.getElementById(id);
 const ICO = {
  sx: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  dx: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clic: '<path d="M12.5 3.5a8.5 8.5 0 1 0 8 11.3"/><path d="m11 10 9 3.5-4 1.5-1.5 4z" fill="currentColor"/>',
  tachi: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12l4-3M7.5 12h.01M12 7.5v.01M16.5 12h.01"/>',
  freccia2: '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>',
  onda: '<path d="M2 12h2l1.5-4 2 9 2-13 2 15 2-11 2 7 1.5-3H22"/>',
  clessidra: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9" /><path d="M9.5 19.5h5l-2.5-3z" fill="currentColor"/>',
  orologio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
  cancelletto: '<path d="M9 4 7.5 20M16.5 4 15 20M4.5 9h16M3.5 15h16"/>',
  meno: '<path d="M7 12h10"/>', piu: '<path d="M12 7v10M7 12h10"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
  power: '<path d="M12 3.5v7M6.6 6.8a7.5 7.5 0 1 0 10.8 0"/>',
  su_giu: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
  ok: '<path d="m6 12.5 4 4 8-9"/>'
 };
 const ico = (k, s = 16, w = 2) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
 const MELA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.9-4.1zM14 5.1c.7-.9 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>';
 const CURSORE = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 2.5v17.2l4.6-4.4 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';

 const menu = conto => `<div class="pu-menu"><span>${MELA}</span><b>Finder</b><span>Archivio</span><span>Modifica</span><span>Vista</span><span>Vai</span><span>Finestra</span><span>Aiuto</span>
  <em><i class="pu-mini on">Pu${conto ? `<small>${conto}</small>` : ''}</i><i class="pu-mini">Ka</i><span>lun 28 dic 17:59</span></em></div>`;
 const num = (v, u = '') => `<span class="pu-num"><i>${ico('meno', 14, 2.4)}</i><b>${v}</b><i>${ico('piu', 14, 2.4)}</i>${u ? `<u>${u}</u>` : ''}</span>`;
 const int = (on, blu) => `<span class="pu-int${on ? ' on' : ''}${blu ? ' blu' : ''}"><i></i></span>`;
 const sotto = c => `<div class="pu-sotto">${c}</div>`;
 const riga = (k, t, s, ctl) => `<div class="pu-riga"><span class="pu-ic">${ico(k, 17)}</span><div><b>${t}</b>${s ? `<small>${s}</small>` : ''}</div>${ctl}</div>`;
 const modi = on => `<div class="pu-modi">${[['sx', 'Sinistra'], ['dx', 'Destra'], ['clic', 'Click']].map(([k, t]) => `<span class="${t === on ? 'on' : ''}">${ico(k, 15, 2.2)}${t}</span>`).join('')}</div>`;
 const pannello = (stato, on, righe, corsa) => `<div class="pu-pan">
   <div class="pu-testa"><span class="pu-tess">Pu</span><div><b>Pulse</b><small${corsa ? ' class="rosa"' : ''}>${stato}</small></div></div>
   ${modi(on)}
   <div class="pu-box">${righe}</div>
   <div class="pu-avvia${corsa ? ' corsa' : ''}">${corsa ? ico('stop', 17) + '<b>Ferma</b><kbd>Esc</kbd>' : ico('play', 17) + '<b>Avvia</b><kbd>⌃⌥P</kbd>'}</div>
   <div class="pu-piede"><span class="pu-check">${ico('ok', 12, 3)}</span><em>Parti dopo 3 s</em><b>IT</b><span class="pu-esci">${ico('power', 13, 2.2)}Esci</span></div>
  </div>`;
 const sfondo = '<div class="pu-desk"><i class="g1"></i><i class="g2"></i></div>';

 // 1. muovere il mouse (Destra)
 const t1 = $('s-muovi');
 if (t1) t1.innerHTML = menu() + sfondo + `
  <div class="pu-scia">${[0, 1, 2, 3, 4, 5].map(i => `<i style="left:${i * 46}px;opacity:${.18 + i * .12}"></i>`).join('')}<span class="pu-cur" style="left:262px">${CURSORE}</span><em style="left:96px">+20 px</em><em style="left:188px">+20 px</em></div>` +
  pannello('Pronto · ⌃⌥P per avviare', 'Destra',
   riga('tachi', 'Velocità', 'spostamenti al secondo', num(5)) +
   riga('freccia2', 'Intensità', 'pixel per spostamento', num(20)) +
   riga('onda', 'Movimento fluido', '≈ 100 px al secondo', int(1, 1)) +
   riga('clessidra', 'Timer', '∞ Illimitato', int(0)));

 // 2. cliccare (Click), con numero di click e timer accesi
 const t2 = $('s-clic');
 if (t2) t2.innerHTML = menu() + sfondo + `
  <div class="pu-onde"><i class="o1"></i><i class="o2"></i><i class="o3"></i><span class="pu-cur">${CURSORE}</span><em>clic</em></div>` +
  pannello('Pronto · ⌃⌥P per avviare', 'Click',
   riga('orologio', 'Click ogni', '≈ 4 click al secondo', num(250, 'ms')) +
   riga('mouse', 'Tasto', '', `<span class="pu-sel">${ico('su_giu', 13, 2.2)}Sinistro</span>`) +
   riga('cancelletto', 'Numero di click', '', int(1)) + sotto(num(500)) +
   riga('clessidra', 'Timer', '', int(1)) + sotto(num(2) + '<u>min</u>' + num(30) + '<u>s</u>'));

 // 3. mentre lavora
 const t3 = $('s-corsa');
 if (t3) t3.innerHTML = menu('128') + sfondo + `
  <div class="pu-onde"><i class="o1"></i><i class="o2"></i><i class="o3"></i><span class="pu-cur">${CURSORE}</span><em>128</em></div>` +
  pannello('128 click · 0:32', 'Click',
   riga('orologio', 'Click ogni', '≈ 4 click al secondo', num(250, 'ms')) +
   riga('mouse', 'Tasto', '', `<span class="pu-sel">${ico('su_giu', 13, 2.2)}Sinistro</span>`) +
   riga('cancelletto', 'Numero di click', '', int(1)) + sotto(num(500)) +
   riga('clessidra', 'Timer', '', int(1)) + sotto(num(2) + '<u>min</u>' + num(30) + '<u>s</u>'), true);
})();
