// Schermate di Halo FileConverter per la pagina app-halo.html.
// Ridisegnate dalle schermate vere dell'app, con file e cartelle dai nomi inventati.
// Le foto dei file sono di Pexels (uso libero). La tabella dei formati viene da Formats.swift di Halo.
(() => {
 const $ = id => document.getElementById(id);

 // ---------- icone della ruota (tratto, 24×24) ----------
 const ICO = {
  airdrop: '<circle cx="12" cy="13" r="2"/><path d="M8.2 17.6a6 6 0 1 1 7.6 0M5.3 20.3a10 10 0 1 1 13.4 0"/>',
  pin: '<path d="M9 3h6l-.8 6 3.3 3.5H6.5L9.8 9z" fill="currentColor"/><path d="M12 12.5V21"/>',
  copy: '<rect x="8" y="7" width="11" height="14" rx="2"/><path d="M5 17V5a2 2 0 0 1 2-2h9"/>',
  folder: '<path d="M3 6.5a1.5 1.5 0 0 1 1.5-1.5h4.6l2 2h8.4A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  giro: '<path d="M19.5 10a8 8 0 0 0-14.2-3.3L3.5 8.5M3.5 4v4.5H8M4.5 14a8 8 0 0 0 14.2 3.3l1.8-1.8M20.5 20v-4.5H16"/>',
  stringi: '<path d="M4 12h16M12 3v6M9 6.5l3 2.5 3-2.5M12 21v-6M9 17.5l3-2.5 3 2.5"/>',
  foto: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5.5-5 4 3.5 2.5-2 4 3.5"/>',
  diaf: '<circle cx="12" cy="12" r="9"/><path d="M12 3l3.5 7.5M21 12l-8 1M16.5 19.8 12 13M7.5 19.8 11 12.2M3 12l8.2-1.5M7.5 4.2 12 11"/>',
  aereo: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>'
 };
 const ico = (k, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;

 // ---------- il documento JPEG (icona generica del Finder) ----------
 const foglio = (w = 44, tipo = 'JPEG') => `<div class="ha-foglio" style="width:${w}px;height:${w * 1.25}px"><i></i><b>${tipo}</b></div>`;

 // ---------- la scrivania ----------
 const MELA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1-2.8-4.1zM14 5.2c.7-.8 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.4z"/></svg>';
 const menu = `<div class="ha-menu"><span>${MELA}</span><b>Finder</b><span>Archivio</span><span>Modifica</span><span>Vista</span><span>Vai</span><span>Finestra</span><span>Aiuto</span>
  <em><i class="ha-mini">Ha</i><i class="ha-mini ka">Ka</i><span>mer 23 dic 15:49</span></em></div>`;
 const APP = ['icona', 'pandora', 'kroma', 'theia', 'halo', 'siphon', 'argus', 'talos', 'pulse', 'atlas'];
 const dock = `<div class="ha-dock">${APP.map(a => `<img src="img/${a}-1024.png" alt="">`).join('')}</div>`;
 const file = (x, y, nome, vista, sel) => `<div class="ha-file${sel ? ' sel' : ''}" style="left:${x}px;top:${y}px">${vista}<span>${nome}</span></div>`;
 const foto = (f, w = 64, h = 48, video) => `<div class="ha-thumb${video ? ' film' : ''}" style="width:${w}px;height:${h}px;background-image:url(img/halo/${f}.jpg)"></div>`;
 const cartella = () => '<div class="ha-cartella"></div>';
 const scrivania = (sel, extra = '') => `${menu}
  ${file(1140, 64, 'tramonto-lago.jpg', foto('tramonto'))}
  ${file(1140, 166, 'tazze-mercato.heic', foto('tazze', 48, 60))}
  ${file(1140, 268, 'intervista.mov', foto('microfono', 46, 62, true))}
  ${file(1040, 64, 'preventivo.pdf', foglio(40, 'PDF'))}
  ${file(1040, 166, 'voce-off.m4a', foglio(40, 'M4A'))}
  ${file(30, 540, 'Clienti', cartella())}${file(130, 540, 'Reel dicembre', cartella())}${file(230, 540, 'Esportati', cartella())}
  ${sel ? '' : file(40, 64, 'vasi-ceramica.jpg', foto('vasi'))}
  ${extra}${dock}`;

 // ---------- la ruota ----------
 const VOCI = [['airdrop', 'AIRDROP'], ['pin', 'FLOAT'], ['copy', 'COPY'], ['folder', 'MOVE'], ['doc', 'COPY<br>PATH'], ['giro', 'CONVERTI'], ['stringi', 'COMPRIMI'], ['aereo', 'INVIA A']];
 const ruota = (cx, cy, su) => {
  const R = 214, r = 80, g = 1.4, P = Math.PI / 180;
  const pt = (rr, a) => `${(R + rr * Math.cos(a * P)).toFixed(1)} ${(R + rr * Math.sin(a * P)).toFixed(1)}`;
  const spicchi = VOCI.map((v, i) => {
   const a0 = -112.5 + i * 45 + g, a1 = a0 + 45 - 2 * g;
   return `<path d="M${pt(R - 10, a0)} A${R - 10} ${R - 10} 0 0 1 ${pt(R - 10, a1)} L${pt(r + 6, a1)} A${r + 6} ${r + 6} 0 0 0 ${pt(r + 6, a0)}Z" fill="${i == su ? '#663B24' : '#34251D'}"/>`;
  }).join('');
  const voci = VOCI.map(([k, t], i) => {
   const a = (-90 + i * 45) * P, rr = 150;
   return `<div class="ha-voce${i == su ? ' su' : ''}" style="left:${R + rr * Math.cos(a)}px;top:${R + rr * Math.sin(a)}px">${ico(k)}<b>${t}</b></div>`;
  }).join('');
  return `<div class="ha-ruota" style="left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px">
   <svg viewBox="0 0 ${2 * R} ${2 * R}" width="${2 * R}" height="${2 * R}"><circle cx="${R}" cy="${R}" r="${R - 1.5}" fill="#3C291E" stroke="#ED6B21" stroke-opacity=".75" stroke-width="2.5"/>${spicchi}
   <circle cx="${R}" cy="${R}" r="${r}" fill="#2B1F18" stroke="#ED6B21" stroke-opacity=".55" stroke-width="2"/></svg>
   ${voci}<div class="ha-centro">${foglio(46)}<span class="pill">vasi…ica.jpg</span></div></div>`;
 };
 const galleggia = (x, y) => `<div class="ha-float" style="left:${x}px;top:${y}px"><div class="img" style="background-image:url(img/halo/vasi.jpg)"></div>
  <b>vasi-ceramica.jpg</b><span class="acc">11,8 MB · 6000 × 4000 px</span><span>24,0 MP · 300 dpi</span><span>▭ ~/Desktop</span></div>`;

 if ($('h-ruota')) $('h-ruota').innerHTML = scrivania(true, ruota(500, 400, 1) + galleggia(740, 250));

 // ---------- la finestra Converti / Comprimi ----------
 const testa = `<div class="ha-semafori"><i></i><i></i><i></i></div>
  <div class="ha-testa">${foglio(40)}<div class="nm"><b>vasi-ceramica.jpg</b><span>IMMAGINI · JPG</span></div></div>`;
 const schede = c => `<div class="ha-schede"><div class="${c ? 'on' : ''}">${ico('giro', 15)} Converti<span>Cambia formato (es. MOV → MP4)</span></div><div class="${c ? '' : 'on'}">${ico('stringi', 15)} Comprimi<span>Stesso formato, file più leggero</span></div></div>`;
 const tab = righe => `<div class="ha-tab">${righe.map(([a, b, c]) => `<div><span>${a}</span><b class="${c ? 'acc' : ''}">${b}</b></div>`).join('')}</div>`;
 const opz = (l, on) => `<div class="ha-opz c${l.length}">${l.map(([a, b], i) => `<div class="${i == on ? 'on' : ''}"><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
 const finestra = (corpo, pie) => `<div class="ha-velo"></div><div class="ha-fin">${testa}<div class="ha-corpo">${corpo}</div><div class="ha-pie">${pie}</div></div>`;

 if ($('h-converti')) $('h-converti').innerHTML = scrivania(false, finestra(
  schede(true) +
  `<h6>CONVERTI IN</h6><div class="ha-formati">${['PNG', 'WEBP', 'HEIC', 'TIFF', 'AVIF', 'BMP', 'PDF'].map(f => `<span class="${f == 'WEBP' ? 'on' : ''}">${f}</span>`).join('')}</div>
   <h6>RISULTATO · WEBP</h6><div class="ha-box"><small>Dimensioni</small>
   ${opz([['Originale', '6000 × 4000'], ['75%', '4500 × 3000'], ['50%', '3000 × 2000'], ['25%', '1500 × 1000'], ['1080 px largh.', '1080 × 720']], 0)}
   ${tab([['Risoluzione', '6000 × 4000 px · 24,0 MP'], ['DPI', '300 dpi'], ['Stampa a 300 dpi', '50,8 × 33,9 cm'], ['Colore', 'RGB · 8 bit'], ['Peso stimato', '≈ 7,2 MB  (−39%)', 1]])}</div>`,
  '<span>Annulla</span><span class="acc">Converti in WEBP</span>'));

 if ($('h-comprimi')) $('h-comprimi').innerHTML = scrivania(false, finestra(
  schede(false) +
  `<h6>QUANTO COMPRIMERE</h6>${opz([['Leggera', 'Qualità quasi identica'], ['Media', 'Il miglior equilibrio'], ['Forte', 'Il più piccolo possibile']], 1)}
   <div class="ha-box"><small>Dimensioni</small>${opz([['Originale', '6000 × 4000'], ['2048 px largh.', '2048 × 1365'], ['1080 px largh.', '1080 × 720']], 0)}
   ${tab([['Formato', 'JPG (resta lo stesso)'], ['Peso originale', '11,8 MB'], ['Peso stimato', 'circa 5,9 MB (−50%)', 1], ['Dove', 'Accanto all\'originale, «nome (compresso)»']])}
   <p>L'originale non viene mai toccato; se non si guadagna niente, Halo tiene l'originale.</p></div>`,
  '<span>Annulla</span><span class="acc">Comprimi · Media</span>'));

 // ---------- le notifiche in vetro ----------
 const notifica = (t, s, dx, pie) => `<div class="ha-notifica"><div class="r"><i class="ha-mini">Ha</i><div><b>${t}</b><span>${s}</span></div>${dx}</div><div class="barra"><i style="width:${pie[0]}%"></i></div>${pie[1]}</div>`;
 if ($('h-avanza')) $('h-avanza').innerHTML = `<div class="ha-sfondo"></div>
  <div style="position:absolute;left:70px;top:70px;width:500px">${notifica('Converto in WEBP…', 'vasi-ceramica.jpg', '<em>47%</em>', [47, '<div class="sotto"><span>Conversione in corso</span><u>✕ Annulla</u></div>'])}</div>
  <div style="position:absolute;left:70px;top:260px;width:500px">${notifica('Conversione completata', 'vasi-ceramica.webp · 7,0 MB · 6000 × 4000 px', '<em class="ok">✓</em>', [100, '<div class="bt"><span>Converti ancora</span><span>Chiudi</span><span>Invia a…</span><span class="acc">Mostra nel Finder</span></div>'])}</div>`;

 // ---------- Invia a ----------
 const app = (s, c, n, a) => `<div class="ha-app"><i style="color:${c}">${s}</i><div><b>${n}</b><span>${a}</span></div></div>`;
 if ($('h-invia')) $('h-invia').innerHTML = scrivania(false,
  file(40, 166, 'vasi-ceramica.webp', foto('vasi')) +
  `<div class="ha-notifica alto"><div class="r"><i class="ha-mini">Ha</i><div><b>Conversione completata</b><span>vasi-ceramica.webp · 7,0 MB</span></div><em class="ok">✓</em></div><div class="barra"><i style="width:100%"></i></div>
   <div class="bt"><span>Converti ancora</span><span>Chiudi</span><span class="su">Invia a…</span><span class="acc">Mostra nel Finder</span></div></div>
  <div class="ha-invia"><small>INVIA A <em>· con Synapse</em></small><b class="nome">vasi-ceramica.webp · 7,0 MB</b>
   ${app('Pa', '#FBB366', 'Pandora', 'Nuovo progetto o progetto aperto')}${app('Th', '#98DE69', 'Theia', 'Mettilo sulla lavagna')}${app('Kr', '#E1E5EA', 'Kroma', 'Apri la foto')}
   <hr><div class="ha-app"><i class="drive"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8.5 3h7l6 10.5-3.5 6H6L2.5 13.5zM8.5 3l6 10.5M15.5 3l-6 10.5M2.5 13.5h12M6 19.5l3.5-6"/></svg></i><div><b>Drive · link</b><span>Carica e copia il link da mandare al cliente</span></div></div>
   <hr><div class="ha-app"><i class="drive"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1.5 2.5h5L16 13h5"/></svg></i><div><b>Lascia nel Cassetto</b><span>Resta in Synapse per 7 giorni</span></div></div></div>`);

 // ---------- tabella dei formati (da Formats.swift) ----------
 const tutti = (i, o) => Object.fromEntries(i.map(x => [x, o.filter(y => y != x)]));
 const img = ['jpg', 'png', 'webp', 'heic', 'tiff', 'svg', 'avif', 'bmp'], imgOut = ['jpg', 'png', 'webp', 'heic', 'tiff', 'avif', 'bmp', 'pdf'];
 const raw = ['cr2', 'cr3', 'crw', 'nef', 'nrw', 'arw', 'srf', 'sr2', 'dng', 'raf', 'orf'], rawOut = ['jpg', 'png', 'tiff', 'heic', 'webp', 'avif'];
 const tabella = (titolo, k, ins, outs, rows, on) => `<div class="ha-fam"><b>${ico(k, 16)} ${titolo}</b><table><tr><th>↥</th>${outs.map(o => `<th>${o.toUpperCase()}</th>`).join('')}</tr>
  ${ins.map(i => `<tr class="${i == on ? 'on' : ''}"><th>${i.toUpperCase()}</th>${outs.map(o => `<td>${rows[i].includes(o) ? '✓' : '–'}</td>`).join('')}</tr>`).join('')}</table></div>`;
 const elenco = ['JPG', 'PNG', 'WEBP', 'HEIC', 'TIFF', 'SVG', 'AVIF', 'BMP', 'CR2', 'CR3', 'CRW', 'NEF', 'NRW', 'ARW'];
 if ($('h-formati')) $('h-formati').innerHTML = scrivania(false, `<div class="ha-velo"></div><div class="ha-fin largo">
   <div class="ha-semafori"><i></i><i></i><i></i></div>
   <div class="ha-seg"><span>Generale</span><span class="on">Formati</span></div>
   <div class="ha-imp"><div class="ha-lista"><div class="cerca">⌕ Cerca</div>${elenco.map(f => `<span>${f}</span>`).join('')}</div>
   <div class="ha-tabelle">${tabella('Immagini', 'foto', img, imgOut, tutti(img, imgOut), 'jpg')}${tabella('Foto RAW', 'diaf', raw, rawOut, tutti(raw, rawOut))}</div></div></div>`);
})();
