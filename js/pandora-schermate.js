// Schermate di Pandora 8, ridisegnate come l'app vera (clienti, progetti e numeri inventati).
// Ogni finestra è 1280×800 e si scala da sola. Le scritte sono in italiano:
// le traduce js/testi-app-pandora.js con le parole dell'app.
(() => {
const $ = id => document.getElementById(id);
const F = n => `url(img/pandora/${n}.jpg)`;

/* ---------- icone (tratto, come SF Symbols) ---------- */
const P = {
 casa: '<path d="M4 11 12 4l8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z"/>',
 film: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7.5 5v14M16.5 5v14M3.5 9.5h4M3.5 14.5h4M16.5 9.5h4M16.5 14.5h4"/>',
 persone: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M15.5 14.6c2.6-.2 4.5 1.3 5 4.4"/>',
 ingranaggio: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
 stelle: '<path d="M11 4.5c.6 3.9 2.4 5.8 6.5 6.5-4.1.7-5.9 2.6-6.5 6.5-.6-3.9-2.4-5.8-6.5-6.5 4.1-.7 5.9-2.6 6.5-6.5z"/><path d="M18 3.5v3M16.5 5h3"/>',
 cursori: '<path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M19 17h1"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="17.5" cy="17" r="2"/>',
 scambio: '<path d="M5 8h13M14 4l4 4-4 4M19 16H6M10 12l-4 4 4 4"/>',
 forbici: '<circle cx="6.5" cy="7" r="2.6"/><circle cx="6.5" cy="17" r="2.6"/><path d="M8.7 8.4 20 16M8.7 15.6 20 8"/>',
 giu: '<path d="M12 4v10M8 10.5l4 4 4-4"/><path d="M5 14v4.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
 cartella: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
 cassetto: '<path d="M4 13.5 6.5 6h11l2.5 7.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/>',
 cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
 ram: '<rect x="3.5" y="7" width="17" height="9" rx="1.5"/><path d="M7 16v2M11 16v2M15 16v2"/>',
 piu: '<path d="M12 5v14M5 12h14"/>',
 fulmine: '<path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12z"/>',
 esporta: '<path d="M12 15V4M8 7.5l4-4 4 4"/><path d="M6 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H18"/>',
 lente: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
 freccia: '<path d="M5 3.5 19 11l-6.5 1.8L9.7 19z" fill="currentColor"/>',
 rombo: '<path d="M12 3.5 20.5 12 12 20.5 3.5 12z"/>',
 occhio: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 lucchetto: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/>',
 fumetto: '<path d="M4 5.5h16v10H10l-4 3.5v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
 testo: '<path d="M5 6V4.5h14V6M12 4.5v15M9 19.5h6"/>',
 mano: '<path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10V5a1.5 1.5 0 0 1 3 0v6M14 10.5V6.5a1.5 1.5 0 0 1 3 0V14c0 3.6-2.4 6.5-6 6.5-2.4 0-3.8-1.1-5-3l-2.3-3.7a1.4 1.4 0 0 1 2.3-1.6L8 14"/>',
 scudo: '<path d="M12 3.5 19 6v6c0 4.2-3 7.3-7 8.5-4-1.2-7-4.3-7-8.5V6z"/>',
 persona: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/><path d="M18 3.5v4M16 5.5h4"/>',
 allarga: '<path d="M4 6v12M20 6v12M7.5 12h9M10 9.5 7.5 12l2.5 2.5M14 9.5l2.5 2.5-2.5 2.5"/>',
 entra: '<path d="M4 5.5v13M8 12h11M15 8l4 4-4 4"/>',
 avanti: '<path d="M5 6v12M9 6l6 6-6 6M15 6l6 6-6 6"/>',
 inizio: '<path d="M7 5v14M19 5 9 12l10 7z"/>',
 fine: '<path d="M17 5v14M5 5l10 7-10 7z"/>',
 passoi: '<path d="M16 6 9 12l7 6zM7 6v12"/>',
 passoa: '<path d="M8 6l7 6-7 6zM17 6v12"/>',
 play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
 griglia: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>',
 riquadro: '<rect x="4" y="6" width="16" height="12" rx="2" stroke-dasharray="3 2"/>',
 qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
 mirino: '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/><circle cx="12" cy="12" r="2.5"/>',
 indietro: '<path d="M9 7 4.5 11.5 9 16"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-1"/>',
 ripeti: '<path d="M15 7l4.5 4.5L15 16"/><path d="M19 11.5h-9a5 5 0 0 0 0 10h1"/>',
 onda: '<path d="M4 12h1M7 9v6M10 6v12M13 8v8M16 10v4M19 11.5v1"/>',
 telefono: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
 bacchetta: '<path d="m4 20 11-11M14 5l1-2 1 2 2 1-2 1-1 2-1-2-2-1zM19 11l.6-1.2L21 9.2l-1.4-.6L19 7.4l-.6 1.2-1.2.6 1.2.6z"/>',
 aggiungi: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>'
};
const ico = (k, s = 14, w = 1.8) => `<svg class="pv-i" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
const tessera = (t = 'Pa') => `<span class="pv-tess">${t}<small>pandora</small></span>`;
const intz = on => `<span class="pv-int${on ? ' on' : ''}"><i></i></span>`;
const semafori = '<span class="pv-sem"><i></i><i></i><i></i></span>';

/* ================================================================
   HOME
   ================================================================ */
const voci = [['casa', 'Home', ''], ['film', 'Progetti', '12'], ['persone', 'Clienti', '2'], ['ingranaggio', 'Impostazioni', '']];
const lato = on => `<div class="pv-pan pv-lato">
 <div class="pv-logo">${tessera()}<b>Pandora Studio</b></div>
 ${voci.map(([k, t, n]) => `<div class="pv-voce${t === on ? ' on' : ''}"><span class="c">${ico(k, 15)}</span><span>${t}</span><em>${n}</em></div>`).join('')}
 <div class="pv-cli" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 50%,rgba(0,0,0,.75)),${F('drink')}"><i style="background:#FF7A2B"></i><b>Nova Studio</b><span>8 progetti</span></div>
 <div class="pv-cli" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 50%,rgba(0,0,0,.75)),${F('porto')}"><i style="background:#2FB5E8"></i><b>Casa Albera</b><span>4 progetti</span></div>
 <div class="pv-nuovo">${ico('piu', 13, 2.2)}<span>Nuovo cliente</span></div>
</div>`;

const modi = [
 ['stelle', 'Automatico con IA', 'Trascini le clip e Pandora monta tutto. Poi ritocchi.', 'Motion · Claude', 1],
 ['cursori', 'Manuale', 'Timeline professionale, tutto a mano.', '', 0],
 ['scambio', 'Ibrido', "L'IA taglia e trascrive, tu finisci sulla timeline.", '', 0],
 ['forbici', 'Taglia e trascrivi', 'Da ore di video a pezzi, testo o audio.', 'in parte Claude', 0]
];
const recenti = [['drink', 'Nova · Tre errori', 'Ibrido · 15 minuti fa', '#FF7A2B'], ['piatto', 'Albera · Pranzo in terrazza', 'Manuale · ieri', '#2FB5E8'], ['salmone', "Nova · Menù d'estate", 'Automatico · 2 giorni fa', '#FF7A2B']];
const onda = `<svg class="pv-onda" viewBox="0 0 800 250" preserveAspectRatio="none">
 <defs><linearGradient id="pvOnda" x1="0" x2="1"><stop offset="0" stop-color="#ff5a1c" stop-opacity="0"/><stop offset=".45" stop-color="#ff7a2b"/><stop offset=".8" stop-color="#ffa31f"/><stop offset="1" stop-color="#ff5a1c" stop-opacity=".4"/></linearGradient></defs>
 ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M260 ${240 - i * 4} C 420 ${250 - i * 6}, 470 ${60 + i * 14}, 600 ${110 + i * 8} S 760 ${10 + i * 10}, 820 ${30 + i * 6}" fill="none" stroke="url(#pvOnda)" stroke-width="${i === 3 ? 3 : 1.4}" opacity="${i === 3 ? 1 : .45}"/>`).join('')}
 ${[0, 1, 2, 3, 4].map(i => `<path d="M380 ${-10 + i * 5} C 500 ${30 + i * 4}, 560 ${70 - i * 6}, 680 ${20 + i * 3} S 800 ${-20 + i * 6}, 830 ${-10}" fill="none" stroke="url(#pvOnda)" stroke-width="1.2" opacity=".35"/>`).join('')}
</svg>`;
const punti = Array.from({length: 4 * 34}, (_, i) => `<i style="opacity:${(Math.sin(i * 1.7) * .5 + .5) * .5 + .1}"></i>`).join('');

if ($('s-home')) $('s-home').innerHTML = semafori + `<div class="pv-home">
 ${lato('Home')}
 <div class="pv-centro">
  <div class="pv-pan pv-eroe">${onda}<span class="pv-data">Giovedì 31 dicembre</span><h3>Cosa montiamo <em>oggi?</em></h3></div>
  <div class="pv-modi">${modi.map(([k, t, d, tag, on]) => `<div class="pv-pan pv-modo${on ? ' on' : ''}"><span class="c">${ico(k, 17)}</span><div><b>${t}</b><p>${d}</p>${tag ? `<span class="pv-tag">${tag}</span>` : ''}</div></div>`).join('')}</div>
  <div class="pv-pan pv-recenti">
   <div class="pv-rtesta"><b>Recenti</b><span class="sp"></span><span class="tenue">Vedi tutti</span> ›</div>
   <div class="pv-rgriglia">
    ${recenti.map(([f, t, m, c]) => `<div class="pv-carta" style="background-image:linear-gradient(180deg,transparent 55%,rgba(0,0,0,.82)),${F(f)}"><b>${t}</b><span><i style="background:${c}"></i>${m}</span></div>`).join('')}
    <div class="pv-lascia"><span class="pv-tondo">${ico('giu', 22, 2)}</span><b>Trascina qui le clip</b><span class="tenue">partono in modalità Automatico</span><span class="pv-seg"><span class="on">Auto</span><span>Manuale</span><span>Ibrido</span></span></div>
   </div>
  </div>
 </div>
 <div class="pv-destra">
  <div class="pv-pan pv-stato">
   <div class="pv-rtesta"><b>Stato del Mac</b><span class="sp"></span><span class="pv-pronto">Pronto</span></div>
   <div class="pv-anello"><div><b>68%</b><span>potenza libera</span></div></div>
   ${[['cpu', 'CPU', 23, '23%'], ['griglia', 'GPU', 32, '32%'], ['ram', 'RAM', 46, '7,4 GB']].map(([k, t, p, v]) => `<div class="pv-barra">${ico(k, 13)}<span>${t}</span><i><b style="width:${p}%"></b></i><em>${v}</em></div>`).join('')}
   <div class="pv-punti">${punti}</div>
  </div>
  <div class="pv-pan pv-azioni"><b>Azioni rapide</b>
   ${[['giu', 'Importa clip (manuale)'], ['cartella', 'Apri un progetto…'], ['cassetto', 'Cartella dei progetti']].map(([k, t]) => `<div class="pv-az"><span class="c">${ico(k, 14)}</span>${t}</div>`).join('')}
  </div>
  <div class="pv-pan pv-mese"><b>Questo mese</b>
   <div><span>Video esportati</span><em>14</em></div><div><span>Ore lavorate</span><em>9 h 20 min</em></div><div><span>Media per video</span><em>40 min</em></div>
  </div>
  <div class="pv-pan pv-cache"><div><span class="tenue">Cache e anteprime</span><b>1,8 GB</b></div><span class="pv-bt">Pulisci</span></div>
 </div>
</div>`;

/* ================================================================
   EDITOR (pezzi comuni)
   ================================================================ */
const alto = o => `<div class="pv-alto">
 <span class="pv-tq">${ico('casa', 15)}</span>
 ${o.v ? `<span class="pv-ptab on"><i></i>${o.prog}<span class="x">×</span></span><span class="pv-tq">${ico('piu', 14)}</span>` : ''}
 <span class="sp"></span>
 <span class="pv-seg"><span class="${o.v ? 'on' : ''}">9:16</span><span class="${o.v ? '' : 'on'}">16:9</span></span>
 <span class="pv-ws">Workspace ▾</span>
 <span class="sp"></span>
 <span class="pv-salv"><i></i>Salvato · adesso</span>
 <span class="pv-qe">${ico('fulmine', 13)}Quick export</span>
 <span class="pv-esp">${ico('esporta', 13)}Esporta <b>⌘M</b></span>
</div>
${o.v ? '' : `<div class="pv-ptabs"><span class="pv-ptab"><i></i>${o.altro}</span><span class="pv-ptab on"><i></i>${o.prog}<span class="x">×</span></span><span class="pv-tq">${ico('piu', 14)}</span></div>`}`;

const ling = (voci, on, extra = '') => `<div class="pv-ling">${voci.map(v => `<span class="${v === on ? 'on' : ''}">${v}${v === 'Siphon' ? ' <b>+</b>' : ''}</span>`).join('')}${extra}</div>`;

const programma = o => `<div class="pv-pan pv-prog ${o.v ? 'v' : 'o'}">
 <div class="pv-ptesta"><b>Programma</b><span class="tenue">${o.v ? '1080 × 1920' : '1920 × 1080'} · 30 fps</span></div>
 <div class="pv-quadro"><div class="pv-img" style="background-image:${o.foto}">${o.dentro || ''}</div></div>
 <div class="pv-trasp"><span class="tc">${o.tc}</span><span class="sp"></span>
  ${['inizio', 'passoi'].map(k => `<span class="pv-tq">${ico(k, 13)}</span>`).join('')}<span class="pv-play">${ico('play', 18)}</span>${['passoa', 'fine'].map(k => `<span class="pv-tq">${ico(k, 13)}</span>`).join('')}
  <span class="sp"></span><span class="tc dim">${o.dur}</span></div>
 <div class="pv-strum">${['griglia', 'riquadro', 'qr', 'mirino'].map((k, i) => `<span class="pv-tq${i === 1 ? ' on' : ''}">${ico(k, 14)}</span>`).join('')}<span class="sp"></span><span class="pv-tend">Adatta ▾</span><span class="pv-tend">½ ▾</span></div>
</div>`;

const attrezzi = ['freccia', 'avanti', 'entra', 'forbici', 'allarga', 'persona', 'scudo', 'mano', 'lente', 'testo'];
const timeline = o => `<div class="pv-pan pv-tl">
 <div class="pv-tltesta">
  <span class="pv-sel">${ico('freccia', 15)}</span><span class="tc big">${o.tc}</span>
  <span class="pv-chip on">Calamita</span><span class="pv-chip">${ico('rombo', 12)}Keyframe</span>
  <span class="sp"></span>
  <span class="pv-chip">${ico('piu', 12, 2.2)}Traccia video</span><span class="pv-chip">${ico('piu', 12, 2.2)}Traccia audio</span>
  <span class="pv-seg"><span class="on">Infinita</span><span>Adatta al video</span></span>
  ${ico('lente', 13)}<span class="pv-zoom"><i></i></span>
 </div>
 <div class="pv-tlcorpo">
  <div class="pv-attr">${attrezzi.map(k => `<span class="pv-tq">${ico(k, 14)}</span>`).join('')}</div>
  <div class="pv-teste">
   <div class="pv-tt sub">${ico('fumetto', 13)}${ico('occhio', 12)}${ico('lucchetto', 12)}</div>
   ${o.tracce.map(t => `<div class="pv-tt ${t.k}${t.alta ? ' alta' : ''}"><b>${t.n}</b>${t.k === 'a' ? '<em>M</em><em>S</em>' : ico('occhio', 12)}${ico('lucchetto', 12)}</div>`).join('')}
  </div>
  <div class="pv-piste">
   <div class="pv-righ">${o.secondi.map(s => `<span>${s}</span>`).join('')}</div>
   <div class="pv-riga sub">${o.sub.map(c => `<div class="pv-clip s" style="left:${c[0]}%;width:${c[1]}%">${ico('fumetto', 11)}<span>${c[2]}</span></div>`).join('')}</div>
   ${o.tracce.map(t => `<div class="pv-riga ${t.k}${t.alta ? ' alta' : ''}">${(t.c || []).map(c => `<div class="pv-clip ${c[3] || t.k}${c[4] ? ' scelta' : ''}" style="left:${c[0]}%;width:${c[1]}%${c[3] === 'v' && t.foto ? `;--f:${F(t.foto)}` : ''}">${(c[3] || t.k) === 't' ? '<em>Aa</em>' : ''}<span>${c[2]}</span></div>`).join('')}</div>`).join('')}
   <div class="pv-testina" style="left:${o.testina}%"></div>
  </div>
 </div>
 <div class="pv-scorc"><span class="or">Selezione</span><span><b>Spazio</b>play</span><span><b>J K L</b>indietro · stop · avanti</span><span><b>⌘K</b>taglia al cursore</span><span><b>Q W</b>taglia inizio / fine al cursore</span><span><b>⌫</b>elimina</span><span><b>⇧⌫</b>elimina e ricompatta</span><span class="sp"></span><span><b>?</b>tutte</span></div>
</div>`;

const effetti = (f, sel) => `<div class="pv-pan pv-fx">
 ${ling(['Media', 'Effetti', 'Audio', 'Siphon'], 'Effetti')}
 <div class="pv-cerca">${ico('lente', 12)}<span class="tenue">Cerca un effetto…</span></div>
 <div class="pv-sub"><span class="on">Per i video</span><span>Per i testi</span><span>Transizioni</span><span>Testi pronti</span></div>
 <div class="pv-fxcorpo">
  <div class="pv-cat">${[['Tutti', 61], ['Entrate', 12], ['Uscite', 12], ['Movimento', 10], ['Trasforma', 6], ['Stile', 9], ['Sfocature', 6], ['Correggi', 6]].map(([t, n]) => `<div class="${t === sel ? 'on' : ''}"><span>${t}</span><em>${n}</em></div>`).join('')}</div>
  <div class="pv-mini">${['Dissolvenza', 'Sale dal basso', "Scende dall'alto", 'Da sinistra', 'Da destra', 'Cresce', 'Da grande', 'Pop'].map(t => `<div><i style="background-image:${F(f)}"></i><b>${t}</b><span><u>VIDEO</u><u class="t">TESTO</u></span></div>`).join('')}</div>
 </div>
 <div class="pv-nota">Trascina un effetto su una clip della timeline · doppio clic = sulla clip selezionata</div>
</div>`;

const cursore = (t, v, p, kf, grad) => `<div class="pv-cur"><span>${t}</span><i${grad ? ` style="background:${grad}"` : ''}><b style="left:${p}%"></b></i><em>${v}</em>${kf ? `<u class="${kf === 2 ? 'on' : ''}">${ico('rombo', 10, 2)}</u>` : ''}</div>`;

/* ================================================================
   MANUALE · 16:9
   ================================================================ */
if ($('s-manuale')) $('s-manuale').innerHTML = semafori + alto({v: 0, prog: 'Weekend al fiume', altro: 'Tre errori'}) + `<div class="pv-ed oriz">
 <div class="pv-pan pv-ctrl">
  ${ling(['Controlli', 'Sottotitoli', 'Marker', 'Versioni', 'Colore'], 'Controlli')}
  <div class="pv-ctesta"><i></i><b>fiume_tramonto.mov</b><span class="tenue">V1</span></div>
  <div class="pv-sez">Movimento</div>
  ${cursore('Posizione X', '960', 50, 1)}${cursore('Posizione Y', '612', 58, 2)}${cursore('Scala', '112,0 %', 56, 2)}${cursore('Rotazione', '0,0°', 50, 1)}
  <div class="pv-sez">Opacità e fusione</div>
  ${cursore('Opacità', '100,0 %', 100, 1)}
  <div class="pv-sez">Ritaglio</div>
  ${cursore('Ritaglio sinistra', '0,0 %', 0, 1)}${cursore('Ritaglio destra', '0,0 %', 0, 1)}
 </div>
 ${programma({v: 0, foto: F('fiume'), tc: '00:00:03:12', dur: '00:00:24:08', dentro: '<span class="pv-zona o"><em>ZONA SICURA 16:9</em></span><span class="pv-titolo">WEEKEND<br><em>AL FIUME</em></span>'})}
 ${effetti('fiume', 'Tutti')}
 ${timeline({tc: '00:00:03:12', testina: 14, secondi: ['0s', '2s', '4s', '6s', '8s', '10s', '12s', '14s', '16s', '18s', '20s', '22s'],
  sub: [[1, 12, 'Un weekend al fiume'], [14, 13, 'tra boschi e tramonti'], [42, 14, 'segui per altri posti']],
  tracce: [
   {n: 'V3', k: 'v', c: [[2, 18, 'Weekend al fiume', 't'], [44, 14, 'Tappa n. 2', 't']]},
   {n: 'V2', k: 'v', c: [[22, 40, 'Livello di regolazione · Colore caldo', 'r']]},
   {n: 'V1', k: 'v', alta: 1, foto: 'fiume', c: [[0, 26, 'fiume_tramonto.mov', 'v', 1], [26, 24, 'fiume_bosco.mov', 'v'], [50, 30, 'fiume_ponte.mov', 'v']]},
   {n: 'A1', k: 'a', c: [[0, 80, 'Voce · −14,1 dB', 'a']]},
   {n: 'A2', k: 'a', c: [[0, 92, 'estate_lounge.mp3 · −22 dB', 'm']]}
  ]})}
</div>`;

/* ================================================================
   AUTOMATICO
   ================================================================ */
const stili = [['Classico', 'Tre <em>errori</em>', 'cl'], ['Impatto', 'TRE <em>ERRORI</em>', 'im'], ['Parola singola', '<em>ERRORI</em>', 'ps'], ['Pulito', 'tre errori', 'pu'], ['Cinema', 'tre errori', 'ci'], ['Fondo mobile', 'Tre <em>errori</em>', 'fm']];
const righe = [['0:00', 'Oggi ti mostro', 'tre', 'errori'], ['0:02', 'che quasi', 'tutti', 'fanno'], ['0:03', 'quando aprono', 'un locale', ''], ['0:05', 'Il primo è', 'aspettare', 'troppo'], ['0:07', 'prima di', 'chiedere', 'un parere'], ['0:09', 'ai', 'clienti', ''], ['0:11', 'Il secondo è', 'copiare', ''], ['0:13', 'il menù di', "chi c'è già", ''], ['0:15', 'Il terzo è il più', 'costoso', ''], ['0:17', 'non contare le', 'spese piccole', ''], ['0:19', 'che a fine mese', 'pesano', ''], ['0:21', 'Scrivimi il tuo nei', 'commenti', '']];
if ($('s-auto')) $('s-auto').innerHTML = semafori + `<div class="pv-autoalto">
 ${tessera()}<b>Nova</b><span class="tenue">Nova · Tre errori</span><span class="sp"></span>
 <span class="pv-chip spento">${ico('indietro', 12)}Annulla</span><span class="pv-chip spento">${ico('ripeti', 12)}Ripeti</span>
 <span class="pv-chip">${ico('scambio', 13)}Porta in timeline manuale</span><span class="pv-chip">${ico('casa', 13)}Home</span>
</div>
<div class="pv-auto">
 <div class="pv-acol">
  <div class="pv-pan pv-stili"><div class="pv-et">STILE DEL VIDEO · 6 versioni, un clic per cambiare</div>
   <div class="pv-sgriglia">${stili.map(([t, c, k], i) => `<div class="${i === 0 ? 'on' : ''}"><i style="background-image:${F('drink')}"><u class="${k}">${c}</u></i><b>${t}</b></div>`).join('')}</div></div>
  <div class="pv-pan pv-testo"><div class="pv-et">TESTO DEL VIDEO</div><div class="pv-aiuto">Clic su una parola = in evidenza · tasto destro = taglia dal video / a capo · ✎ = correggi la frase</div>
   ${righe.map(([t, a, w, b]) => `<div class="pv-parole"><span class="t">${t}</span><span>${a}</span><b>${w}</b>${b ? `<span>${b}</span>` : ''}<em>✎</em></div>`).join('')}
  </div>
 </div>
 <div class="pv-anteprima">
  <div class="pv-tel" style="background-image:${F('drink')}"><span class="pv-zt">Nome e audio</span><span class="pv-zgr">griglia profilo 3:4</span><span class="pv-sottot">un parere <em>ai clienti</em></span><span class="pv-zb">Didascalia, nome, like</span></div>
  <span class="pv-safe">${ico('riquadro', 15)}<span>Safe zone</span></span>
  <div class="pv-tempo tenue">0:09.4 / 0:31.6 · anteprima dal vivo</div>
 </div>
 <div class="pv-pan pv-aside">
  <div class="pv-et">HOOK (primi 3 secondi)</div><div class="pv-campo">Tre errori da evitare</div>
  <div class="pv-et">POSIZIONE DEI SOTTOTITOLI</div><div class="pv-sl"><b style="width:40%"></b><i style="left:40%"></i></div><div class="pv-piccolo">posizione di base</div>
  <div class="pv-et">GRANDEZZA DEI SOTTOTITOLI</div><div class="pv-sl"><b style="width:52%"></b><i style="left:52%"></i></div><div class="pv-piccolo">100 %</div>
  <div class="pv-et">PAROLE IN EVIDENZA</div><div class="pv-pill"><span class="on">Fondo</span><span>Corsivo</span><span>Rimbalzo</span></div>
  <div class="pv-et">SUONI</div><div class="pv-riga2"><span>Musica</span>${intz(1)}</div><div class="pv-sl"><b style="width:24%"></b><i style="left:24%"></i></div>
  <div class="pv-riga2"><span>Effetti sonori (pop e whoosh)</span>${intz(1)}</div>
  <div class="pv-et">CLIENTE</div><div class="pv-piccolo">Inter Tight · ombra sì</div><div class="pv-pallini"><i style="background:#fff"></i><i style="background:#FF7A2B"></i></div>
  <span class="sp-v"></span><div class="pv-grande">${ico('esporta', 15)}Esporta il video</div>
 </div>
</div>
<div class="pv-pan pv-atl"><div><span>Video</span><p>${[9, 14, 6, 11, 5, 7, 3, 12, 15, 4, 9].map(w => `<i style="flex:${w}"></i>`).join('')}</p></div><div><span>Testi</span><p class="t">${[5, 5, 4, 1, 5, 3, 3, 4, 6, 3, 4, 5, 2, 4, 5, 3, 4, 5].map(w => `<i style="flex:${w}"></i>`).join('')}</p></div></div>`;

/* ================================================================
   COLORE · 16:9, cliente blu
   ================================================================ */
const colori = [['Temperatura', '+12', 58, 'linear-gradient(90deg,#4E8CF0,#ddd,#F2A33C)'], ['Tinta', '−3', 48, 'linear-gradient(90deg,#3FBF6A,#ddd,#D95AC8)'], ['Esposizione', '0,3', 53], ['Contrasto', '18', 59], ['Luci', '−22', 39], ['Saturazione', '128', 64, 'linear-gradient(90deg,#777,#F2683C)']];
const ruota = (x, y, t) => `<div class="pv-ruota"><div><i style="left:${x}%;top:${y}%"></i></div><span>${t}</span></div>`;
const media = ['piatto', 'olive', 'hummus', 'salmone', 'porto', 'drink'];
if ($('s-colore')) $('s-colore').innerHTML = semafori + alto({v: 1, prog: 'Pranzo in terrazza'}) + `<div class="pv-ed vert">
 <div class="pv-pan pv-ctrl">
  ${ling(['Controlli', 'Sottotitoli', 'Marker', 'Versioni', 'Colore'], 'Colore')}
  <div class="pv-ctesta"><b>Colore</b><span class="tenue">piatto_terrazza.jpg</span><span class="sp"></span><span class="pv-chip on">Auto</span><span class="pv-chip">Azzera</span></div>
  <div class="pv-pill sm"><span>Solo questa clip</span><span class="on">★ Clip maestra</span></div>
  <div class="pv-sez">Base</div>
  ${colori.map(([t, v, p, g]) => cursore(t, v, p, 0, g)).join('')}
  <div class="pv-sez">Ruote · ombre · medi · luci</div>
  <div class="pv-ruote">${ruota(44, 56, 'Ombre')}${ruota(55, 47, 'Medi')}${ruota(58, 40, 'Luci')}</div>
 </div>
 ${programma({v: 1, foto: F('colore-dopo'), tc: '00:00:02:21', dur: '00:00:15:00', dentro: `<span class="pv-prima" style="background-image:${F('colore-prima')}"></span><span class="pv-pd l">PRIMA</span><span class="pv-pd r">DOPO</span><span class="pv-taglio"></span>`})}
 <div class="pv-pan pv-fx">
  ${ling(['Media', 'Effetti', 'Audio', 'Siphon'], 'Media')}
  <div class="pv-cerca">${ico('lente', 12)}<span class="tenue">Cerca nel progetto</span><span class="sp"></span><span class="pv-chip">${ico('giu', 12)}Importa</span></div>
  <div class="pv-media">${media.map((f, i) => `<div><i style="background-image:${F(f)}"></i><b>albera_${['piatto', 'olive', 'hummus', 'salmone', 'vista', 'aperitivo'][i]}.${i < 2 ? 'jpg' : 'mov'}</b><span class="tenue">${['foto', 'foto', '0:12', '0:09', '0:21', '0:15'][i]}</span></div>`).join('')}</div>
 </div>
 ${timeline({tc: '00:00:02:21', testina: 12, secondi: ['0s', '1s', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s', '11s'],
  sub: [[2, 20, 'Il pranzo della domenica'], [24, 22, 'in terrazza da Albera']],
  tracce: [
   {n: 'V3', k: 'v', c: [[46, 16, 'Menù di oggi', 't']]},
   {n: 'V2', k: 'v', c: [[0, 92, 'Livello di regolazione · Look caldo', 'r']]},
   {n: 'V1', k: 'v', alta: 1, foto: 'colore-dopo', c: [[0, 28, 'piatto_terrazza.jpg ★', 'v', 1], [28, 30, 'albera_olive.jpg', 'v'], [58, 34, 'albera_hummus.mov', 'v']]},
   {n: 'A1', k: 'a', c: []},
   {n: 'A2', k: 'a', c: [[0, 92, 'onde_corte.mp3 · −22 dB', 'm']]}
  ]})}
</div>`;
$('s-colore') && $('s-colore').classList.add('blu');

/* ================================================================
   EFFETTI E MASCHERE · 9:16
   ================================================================ */
if ($('s-effetti')) $('s-effetti').innerHTML = semafori + alto({v: 1, prog: "Menù d'estate"}) + `<div class="pv-ed vert">
 ${programma({v: 1, foto: F('salmone'), tc: '00:00:04:02', dur: '00:00:18:10', dentro: '<span class="pv-zona v"><em>ZONA SICURA INSTAGRAM</em></span><span class="pv-maschera"></span><span class="pv-titolo v">MENÙ<br><em>D\'ESTATE</em></span>'})}
 <div class="pv-pan pv-ctrl">
  ${ling(['Controlli', 'Sottotitoli', 'Marker', 'Versioni', 'Colore'], 'Controlli')}
  <div class="pv-ctesta"><i></i><b>salmone_tavola.mov</b><span class="tenue">V1</span></div>
  <div class="pv-sez">Maschera oggetto</div>
  <div class="pv-maschere"><div class="on"><span class="c">${ico('bacchetta', 14)}</span><div><b>Piatto</b><span class="tenue">Maschera seguita per 6 s</span></div><span class="pv-chip on">Segui</span></div>
   <div><span class="c">${ico('persona', 14)}</span><div><b>Maschera oggetto</b><span class="tenue">clic sulla persona o su un oggetto</span></div><span class="pv-chip">${ico('aggiungi', 12)}</span></div></div>
  <div class="pv-sez">Effetti sulla clip</div>
  ${[['Bagliore', '30 %', 30], ['Sfocatura sullo sfondo', '18 px', 45], ['Grana pellicola', '12 %', 12]].map(([t, v, p]) => cursore(t, v, p, 1)).join('')}
  <div class="pv-sez">Movimento</div>
  ${cursore('Scala', '108,0 %', 54, 2)}${cursore('Rotazione', '0,0°', 50, 1)}
 </div>
 ${effetti('salmone', 'Entrate')}
 ${timeline({tc: '00:00:04:02', testina: 22, secondi: ['0s', '2s', '4s', '6s', '8s', '10s', '12s', '14s', '16s', '18s'],
  sub: [[3, 16, 'Il menù cambia'], [22, 18, 'arriva il salmone'], [44, 14, 'solo a pranzo']],
  tracce: [
   {n: 'V2', k: 'v', c: [[1, 24, "Menù d'estate", 't'], [56, 18, 'Prenota ora', 't']]},
   {n: 'V1', k: 'v', alta: 1, foto: 'salmone', c: [[0, 36, 'salmone_tavola.mov', 'v', 1], [36, 30, 'olive_ciotola.mov', 'v'], [66, 26, 'hummus_pane.mov', 'v']]},
   {n: 'A1', k: 'a', c: [[0, 92, 'estate_lenta.mp3 · −20 dB', 'm']]}
  ]})}
</div>`;
})();
