// Schermate di Pandora ridisegnate come l'app vera (nomi dei clienti inventati).
// Ogni finestra è larga 1280×800 e si scala da sola. Le scritte sono in italiano:
// le traduce js/testi-app-pandora.js.
(() => {
const $ = id => document.getElementById(id);
const F = n => `img/pandora/${n}.jpg`;

/* ---------- pezzi comuni ---------- */
const barra = o => `
<div class="ed-top">
 <span class="ed-logo"><span class="ic">⌂</span>PANDORA <b>Studio</b></span>
 <span class="ed-tab"><i style="background:${o.col}"></i><span>${o.cliente} · ${o.progetto}</span><span class="x">×</span></span><span class="ed-piu">+</span>
 <span class="sp"></span>
 <span class="ed-seg"><span class="${o.v ? 'on' : ''}">▯ 9:16</span><span class="${o.v ? '' : 'on'}">▭ 16:9</span></span>
 <span class="ed-ws"><span class="ic">◫</span><span>Spazio di lavoro</span> ▾</span>
 <span class="sp"></span>
 <span class="ed-salv"><i></i><span>Salvato · adesso</span></span>
 <span class="ed-gh"><span class="ic">⚡</span><span>Esportazione rapida</span></span>
 <span class="ed-gh or"><span>Esporta</span> ⌘M</span>
</div>`;

const linguette = (voci, on) => `<div class="ed-ling">${voci.map(v => `<span class="${v === on ? 'on' : ''}">${v}${v === 'Siphon' ? ' <b class="piu">+</b>' : ''}</span>`).join('')}</div>`;

const monitor = o => `
<div class="ed-pan ed-mon">
 <div class="ed-mon-testa"><span class="ed-chip">Programma · ${o.progetto}</span><span class="tenue">${o.v ? '1080 × 1920' : '1920 × 1080'} · 30 fps</span></div>
 <div class="ed-mon-area"><div class="ed-quadro ${o.v ? 'v' : 'o'}">${o.quadro}</div></div>
 ${o.v ? `<div class="ed-tcriga"><span class="tc">${o.tc}</span><span class="tenue"> / ${o.durata}</span></div>` : ''}
 <div class="ed-trasporto">${o.v ? '' : `<span class="tc">${o.tc}</span><span class="tenue"> / ${o.durata}</span><span class="sp"></span>`}<span>⏮</span><span>⏴︎❙</span><span class="play">▶</span><span>❙⏵︎</span><span>⏭</span>${o.v ? '<span class="sp"></span><span class="tenue">▦</span><span class="on">▭</span><span class="tenue">▯</span>' : '<span class="sp"></span><span class="ed-mini">▦ <span>Fondo</span></span>'}<span class="ed-mini"><span>Adatta</span> ▾</span><span class="ed-mini">½ ▾</span></div>
</div>`;

const traccia = (n, audio) => `<div class="ed-tr ${audio ? 'a' : ''}"><span class="nome">${n}</span>${audio ? '<b>M</b><b>S</b><b>⊡</b>' : '<b>◉</b><b>⊡</b>'}</div>`;

const timeline = o => `
<div class="ed-pan ed-tl">
 <div class="ed-tl-testa">
  <span class="tc">${o.tc}</span>
  ${o.seq ? o.seq.map((s, i) => `<span class="ed-seqtab ${i === o.seqOn ? 'on' : ''}">${s}</span>`).join('') : ''}
  <span class="ed-mini on2"><span class="ic">⊓</span><span>Calamita</span></span><span class="ed-mini"><span class="ic">◇</span><span>Keyframe</span></span>
  <span class="sp"></span>
  <span class="ed-mini"><b>+</b> <span>Traccia video</span></span><span class="ed-mini"><b>+</b> <span>Traccia audio</span></span>
  <span class="ed-lung">LUNGHEZZA</span>
  <span class="ed-seg sm"><span>↔ <span>Infinita</span></span><span class="on">⤢ <span>Adatta al video</span></span></span>
  <span class="ed-zoom"><i></i></span>
 </div>
 <div class="ed-tl-corpo">
  <div class="ed-teste">${['V3', 'V2', 'V1'].map(n => traccia(n)).join('')}<div class="ed-sep"></div>${['A1', 'A2', 'A3'].map(n => traccia(n, 1)).join('')}</div>
  <div class="ed-piste">
   <div class="ed-righello">${o.righello.map(t => `<span>${t}</span>`).join('')}</div>
   ${o.clip.map(r => `<div class="ed-riga ${r.a ? 'a' : ''}">${r.c.map(c => `<div class="ed-clip ${c[3] || ''}" style="left:${c[0]}%;width:${c[1]}%"><span>${c[2]}</span></div>`).join('')}</div>`).join('').replace(/<div class="ed-riga a">/, '<div class="ed-sep"></div><div class="ed-riga a">')}
   <div class="ed-testina" style="left:${o.testina}%"></div>
  </div>
 </div>
 <div class="ed-scorc"><span class="or">Selezione</span><span><b>Spazio</b> play</span><span><b>J</b><b>K</b><b>L</b> <span>indietro · stop · avanti</span></span><span><b>⌘</b><b>K</b> <span>taglia al cursore</span></span><span><b>Q</b><b>W</b> <span>taglia inizio / fine al cursore</span></span><span><b>⌫</b> <span>elimina</span></span><span><b>⇧</b><b>⌫</b> <span>elimina e ricompatta</span></span><span class="sp"></span><span><b>?</b> <span>tutte</span></span></div>
</div>`;

const attrezzi = `<div class="ed-pan ed-attr"><span class="on">↖</span><span>⇥</span><span>[→</span><span>✂</span><span>↔</span><span>⚇</span><span>⛉</span><span>✋</span><span>⌕</span><span>T</span></div>`;
const db = `<div class="ed-pan ed-db"><span>dB</span><div class="ed-db-barre"><i style="height:62%"></i><i style="height:57%"></i></div><span class="tenue">−60</span></div>`;

/* pannelli a destra (Siphon) */
const siphonLink = `
${linguette(['Media', 'Effetti', 'Audio', 'Siphon'], 'Siphon')}
<div class="ed-pad">
 <div class="ed-seg sm larga"><span class="on">Link</span><span>Musica e suoni gratis</span></div>
 <div class="ed-campo tenue">Incolla il link (Instagram, TikTok, YouTube, Facebook)</div>
 <div class="ed-riga-bt"><span class="ed-mini">⎘ <span>Incolla</span></span><span class="ed-mini or">⇣ <span>Scarica</span></span></div>
 <div class="ed-riga-bt"><span class="ed-seg sm"><span class="on">Video MP4</span><span>Solo audio</span></span><span class="ed-seg sm"><span class="on">Migliore</span><span>1080p</span><span>720p</span></span></div>
 <div class="sp-v"></div>
 <p class="tenue piccolo">Il file arriva già nel progetto, rinominato cliente_titolo_progetto. Funziona anche senza aprire l'app Siphon.</p>
</div>`;

const brani = [['Estate lenta', '1:58', 'CC BY'], ['Caffè del mattino', '2:24', 'CC BY'], ['Onde corte', '1:31', 'CC BY-SA'], ['Passi leggeri', '3:02', 'CC BY'], ['Luci in città', '2:47', 'CC BY-SA'], ['Domenica', '1:46', 'CC BY']];
const siphonMusica = `
${linguette(['Media', 'Effetti', 'Audio', 'Siphon'], 'Siphon')}
<div class="ed-pad">
 <div class="ed-seg sm larga"><span>Link</span><span class="on">Musica e suoni gratis</span></div>
 <div class="ed-campo"><span class="sel">estate</span></div>
 <div class="ed-riga-bt"><span class="ed-seg sm"><span class="on">Musica</span><span>Effetti</span></span><span class="ed-seg sm"><span class="on">Usabili per i clienti</span><span>Tutte</span></span></div>
 ${brani.map(([t, d, l]) => `<div class="ed-brano"><span class="pl">▶</span><div><b>${t}</b><div class="tenue piccolo">${d} · jamendo · ${l}: <span>${l === 'CC BY' ? 'cita l\'autore' : 'cita l\'autore, stessa licenza'}</span></div></div><span class="ed-mini or">+ <span>Nel progetto</span></span></div>`).join('')}
 <p class="tenue piccolo" style="margin-top:6px">Freesound, Jamendo e altri archivi. Le licenze «non commerciale» restano nascoste con «Usabili per i clienti». Controlla sempre la licenza prima di pubblicare.</p>
</div>`;

const versioni = `
${linguette(['Controlli', 'Sottotitoli', 'Marker', 'Colore', 'Versioni'], 'Versioni')}
<div class="ed-pad">
 <p class="tenue">Ogni modifica si salva subito. In più, ogni 15 minuti una copia va in «Versioni» (⌘S = adesso). «Apri» la apre in una scheda nuova: questa non si tocca.</p>
 <div class="ed-riga-bt"><span class="ed-mini">↺ <span>Salva una versione adesso</span></span><span class="ed-mini">▭ <span>Apri la cartella</span></span></div>
 <div class="ed-vers">${[['Oggi · 11:45', 'Tre errori'], ['Oggi · 11:30', 'Tre errori'], ['Oggi · 11:15', 'Tre errori'], ['Ieri · 18:40', 'Tre errori']].map(([q, n]) => `<div><span class="tenue">${q}</span><b>${n}</b><span class="ed-mini">Apri</span></div>`).join('')}</div>
</div>`;

/* sottotitolo sul monitor */
const zona = `<div class="ed-zona"><span>ZONA SICURA INSTAGRAM</span></div>`;

/* ================= MANUALE (verticale) ================= */
if ($('s-manuale')) $('s-manuale').innerHTML = barra({col: '#EE8A3C', cliente: 'Nova', progetto: 'Tre errori', v: 1}) + `
<div class="ed-corpo vert">
 ${monitor({v: 1, progetto: 'Tre errori', tc: '00:00:04:12', durata: '00:00:27:08', quadro: `<div class="foto" style="background-image:url(${F('parla-locale')})"></div>${zona}<div class="cap" style="bottom:22%;font-size:21px">tre <em>errori</em></div>`})}
 <div class="ed-pan ed-c">${versioni}</div>
 <div class="ed-pan ed-d">${siphonMusica}</div>
 <div class="ed-basso">${attrezzi}${timeline({tc: '00:00:04:12', seq: ['Tre errori', 'Tre errori 16:9'], seqOn: 0, testina: 16,
  righello: ['00:00:00', '00:00:05', '00:00:10', '00:00:15', '00:00:20', '00:00:25'],
  clip: [
   {c: [[1, 14, 'T Tre errori', 't'], [33, 16, 'T Il primo', 't'], [61, 15, 'T Il secondo', 't'], [86, 12, 'T Segui', 't']]},
   {c: [[1, 97, '◫ Livello di regolazione · Look caldo', 'r']]},
   {c: [[1, 19, 'nova_IMG_2041.mov', 'v sel'], [20.3, 13, 'nova_IMG_2043.mov', 'v'], [33.6, 22, 'nova_IMG_2047.mov', 'v'], [56, 20, 'nova_IMG_2052.mov', 'v'], [76.3, 21.7, 'nova_IMG_2058.mov', 'v']]},
   {a: 1, c: [[1, 97, '♪ Voce · −14,1 dB', 'au']]},
   {a: 1, c: [[1, 97, '♫ estate_lenta.mp3 · −24 dB', 'mu']]},
   {a: 1, c: [[19.8, 4, '✳ whoosh', 'fx'], [33.2, 4, '✳ pop', 'fx'], [55.6, 4, '✳ whoosh', 'fx']]}
  ]})}${db}</div>
</div>`;

/* ================= KEYFRAME A SCHERMO INTERO ================= */
const prop = [['Posizione X', '493', 1, '#EE8A3C'], ['Posizione Y', '960', 0, '#B98A54'], ['Scala', '125,5 %', 1, '#5C7D9E'], ['Rotazione', '12,0°', 1, '#9B6BFF'], ['Ancoraggio X', '0', 0, '#4E8C6E'], ['Ancoraggio Y', '0', 0, '#4E8C6E'], ['Opacità', '79,7 %', 1, '#fff'], ['Ritaglio sinistra', '0,0 %', 0, '#9E4A4A'], ['Ritaglio destra', '0,0 %', 0, '#9E4A4A'], ['Ritaglio alto', '0,0 %', 0, '#9E4A4A'], ['Ritaglio basso', '0,0 %', 0, '#9E4A4A'], ['Sfumatura bordo', '0,0 px', 0, '#4E8C6E']];
const kfRighe = {'Posizione X': [[14, '#EE8A3C'], [44, '#EE8A3C']], 'Rotazione': [[14, '#9B6BFF'], [44, '#9B6BFF']], 'Opacità': [[1, '#fff'], [44, '#fff']]};
if ($('s-keyframe')) $('s-keyframe').innerHTML = `
<div class="kf">
 <div class="kf-testa"><span class="rombo">◆</span><b>Keyframe a schermo intero</b><span class="tenue">· nova_IMG_2041.mov</span><span class="sp"></span><span class="ed-mini">‹</span><span class="ed-mini">›</span><span class="ed-mini">↶ <span>Annulla</span></span><span class="ed-mini">↷ <span>Ripeti</span></span><span class="tenue piccolo">⇧K · esc</span><span class="ed-mini forte">Esci</span></div>
 <div class="kf-corpo">
  <div class="kf-sx">
   ${prop.map(([n, v, k, c], i) => `<div class="kf-prop ${i === 0 ? 'on' : ''}"><span class="tenue">◷</span><i style="background:${c}"></i><span class="${k ? '' : 'tenue2'}">${n}</span><span class="num">${v}</span><span class="tenue">${k ? '↺' : ''}</span><span style="color:${k ? c : 'rgba(255,255,255,.3)'}">◇</span></div>`).join('')}
   <div class="kf-sel">KEYFRAME SELEZIONATI · 1</div>
   <div class="kf-curve"><span class="ed-mini">Lineare</span><span class="ed-mini">Entrata morbida</span><span class="ed-mini">Uscita morbida</span><span class="ed-mini">Morbida</span><span class="ed-mini">Fermo</span></div>
   <p class="tenue piccolo" style="padding:0 6px">Clic su un keyframe nel grafico: compaiono le due maniglie, trascinale per la morbidezza.</p>
   <div class="kf-mini foto" style="background-image:url(${F('parla-locale')})"></div>
  </div>
  <div class="kf-dx">
   <div class="kf-chips"><span class="tenue">Grafico:</span><span class="ed-mini or2"><i style="background:#EE8A3C"></i>Posizione X</span><span class="ed-mini"><i style="background:#9B6BFF"></i>Rotazione</span><span class="ed-mini"><i style="background:#fff"></i>Opacità</span></div>
   <div class="kf-graf">
    <span class="kf-et">Posizione X · da 424,6 a 540,0</span>
    <div class="kf-asse">${['554', '530', '506', '482', '458', '435', '411'].map(n => `<span>${n}</span>`).join('')}</div>
    <svg viewBox="0 0 1000 400" preserveAspectRatio="none">
     ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="0" x2="1000" y1="${20 + i * 60}" y2="${20 + i * 60}" stroke="rgba(255,255,255,.05)"/>`).join('')}
     <path d="M0 330 C 250 330 300 50 420 50 L1000 50" fill="none" stroke="rgba(200,180,160,.55)" stroke-width="2"/>
     <path d="M0 330 C 280 330 330 50 440 50 L1000 50" fill="none" stroke="#7A5BC8" stroke-width="2"/>
     <path d="M0 50 L140 50 C 280 50 300 330 440 330 L1000 330" fill="none" stroke="#EE8A3C" stroke-width="3"/>
     <circle cx="140" cy="50" r="7" fill="#EE8A3C"/><circle cx="440" cy="330" r="7" fill="#EE8A3C"/>
     <line x1="290" x2="290" y1="0" y2="400" stroke="#EE8A3C" stroke-width="1.5"/>
    </svg>
   </div>
   <div class="kf-tempi"><b>Keyframe</b>${['00:00:00', '00:00:15', '00:01:00', '00:01:15', '00:02:00', '00:02:15', '00:03:00', '00:03:15', '00:04:00'].map(t => `<span>${t}</span>`).join('')}<em class="kf-tc">00:00:01:12</em></div>
   ${prop.map(([n]) => `<div class="kf-riga"><span class="${kfRighe[n] ? '' : 'tenue2'}">${n}</span>${(kfRighe[n] || []).map(([x, c]) => `<i style="left:calc(140px + ${x}% * .82);background:${c}"></i>`).join('')}</div>`).join('')}
   <div class="kf-linea"></div>
  </div>
 </div>
</div>`;

/* ================= ORIZZONTALE ================= */
if ($('s-oriz')) $('s-oriz').innerHTML = barra({col: '#EE8A3C', cliente: 'Nova', progetto: 'Tre errori', v: 0}) + `
<div class="ed-corpo oriz">
 <div class="ed-pan ed-c">${versioni}</div>
 ${monitor({v: 0, progetto: 'Tre errori 16:9', tc: '00:00:04:12', durata: '00:01:42:06', quadro: `<div class="foto" style="background-image:url(${F('parla-locale-16')})"></div><div class="cap" style="bottom:10%;font-size:22px;text-transform:none;font-weight:800">Tre errori che fanno quasi tutti</div>`})}
 <div class="ed-pan ed-d">${siphonLink}</div>
 <div class="ed-basso">${attrezzi}${timeline({tc: '00:00:04:12', seq: ['Tre errori', 'Tre errori 16:9'], seqOn: 1, testina: 4,
  righello: ['00:00:00', '00:00:20', '00:00:40', '00:01:00', '00:01:20', '00:01:40'],
  clip: [
   {c: [[1, 10, 'T Titolo', 't'], [70, 12, 'T Capitolo 2', 't']]},
   {c: []},
   {c: [[1, 32, 'nova_IMG_2041.mov', 'v sel'], [33.3, 20, 'nova_IMG_2043.mov', 'v'], [53.6, 26, 'nova_IMG_2047.mov', 'v'], [80, 18, 'nova_IMG_2058.mov', 'v']]},
   {a: 1, c: [[1, 97, '♪ Voce · −14,1 dB', 'au']]},
   {a: 1, c: [[1, 97, '♫ caffe_del_mattino.mp3 · −26 dB', 'mu']]},
   {a: 1, c: []}
  ]})}${db}</div>
</div>`;

/* ================= COLORE ================= */
const cursori = [['Temperatura', 58, '+12', 'linear-gradient(90deg,#4E8CF0,#ddd,#F2A33C)'], ['Tinta', 48, '−3', 'linear-gradient(90deg,#3FBF6A,#ddd,#D95AC8)'], ['Esposizione', 53, '0,3', ''], ['Contrasto', 59, '18', ''], ['Luci', 39, '−22', ''], ['Ombre', 57, '14', ''], ['Bianchi', 54, '8', ''], ['Neri', 47, '−6', ''], ['Saturazione', 64, '128', 'linear-gradient(90deg,#888,#F2683C)'], ['Vividezza', 57, '15', '']];
const ruota = (x, y) => `<div class="ed-ruota"><i style="left:${x}%;top:${y}%"></i></div>`;
if ($('s-colore')) $('s-colore').innerHTML = barra({col: '#4E8CF0', cliente: 'Albera', progetto: 'Pranzo in terrazza', v: 1}) + `
<div class="ed-corpo vert">
 ${monitor({v: 1, progetto: 'Pranzo in terrazza', tc: '00:00:02:21', durata: '00:00:15:00', quadro: `<div class="foto" style="background-image:url(${F('colore-dopo')})"></div><div class="foto" style="background-image:url(${F('colore-prima')});clip-path:inset(0 50% 0 0)"></div><div class="ed-split"></div><span class="ed-pd" style="left:6px">PRIMA</span><span class="ed-pd" style="right:6px">DOPO</span>`})}
 <div class="ed-pan ed-c">
  ${linguette(['Controlli', 'Sottotitoli', 'Marker', 'Colore', 'Versioni'], 'Colore')}
  <div class="ed-pad">
   <div class="ed-riga-bt"><b>Colore</b><span class="tenue">· albera_DSC05112_piatto.jpg</span><span class="sp"></span><span class="ed-mini on2">◫ <span>Prima / dopo</span></span><span class="ed-mini or">✦ <span>Auto</span></span><span class="ed-mini">↺ <span>Azzera</span></span></div>
   <div class="ed-riga-bt"><span class="ed-seg sm"><span>Solo questa clip</span><span class="on">★ <span>Clip maestra</span></span></span></div>
   <p class="tenue piccolo">Clip maestra ★ · vale in tutti i progetti</p>
   <b class="ed-sez">⌄ <span>Base</span></b>
   <div class="ed-cursori">${cursori.map(([n, p, v, g]) => `<span>${n}</span><div class="slider" ${g ? `style="background:${g}"` : ''}><i style="left:${p}%"></i></div><span class="num">${v}</span><span class="tenue">↺</span>`).join('')}</div>
   <b class="ed-sez">⌄ <span>Ruote · ombre · medi · luci</span></b>
   <div class="ed-ruote">${ruota(44, 56)}${ruota(52, 47)}${ruota(58, 44)}</div>
   <b class="ed-sez chiusa">› <span>Curve</span></b>
   <b class="ed-sez chiusa">› <span>Look e LUT</span></b>
  </div>
 </div>
 <div class="ed-pan ed-d">${siphonLink}</div>
 <div class="ed-basso">${attrezzi}${timeline({tc: '00:00:02:21', testina: 19,
  righello: ['00:00:00', '00:00:03', '00:00:06', '00:00:09', '00:00:12', '00:00:15'],
  clip: [
   {c: [[34, 20, 'T Menù di oggi', 't']]},
   {c: [[1, 97, '◫ Livello di regolazione · Look caldo', 'r']]},
   {c: [[1, 33, 'albera_DSC05112_piatto.jpg ★', 'v sel'], [34.3, 30, 'albera_C0115.mov', 'v'], [64.6, 33.4, 'albera_C0119.mov', 'v']]},
   {a: 1, c: []},
   {a: 1, c: [[1, 97, '♫ onde_corte.mp3 · −22 dB', 'mu']]},
   {a: 1, c: []}
  ]})}${db}</div>
</div>`;

/* ================= HOME con i clienti ================= */
const clienti = [['Nova', '#EE8A3C', 3, 'Inter Tight', 'JetBrains Mono', "'Inter Tight',sans-serif", 900], ['Albera', '#4E8CF0', 2, 'Georgia', 'Gill Sans', 'Georgia,serif', 400], ['Sale', '#3FB27F', 2, 'Impact', 'Trebuchet MS', "Impact,'Arial Black',sans-serif", 400], ['Fit Lab', '#E0558E', 1, 'Futura', 'Avenir', "Futura,'Trebuchet MS',sans-serif", 700]];
const recenti = [['parla-locale', 'Tre errori', 'Ibrido · 2 min fa'], ['colore-dopo', 'Pranzo in terrazza', 'Manuale · ieri'], ['allenamento', 'Allenamento', 'Manuale · 5 gg']];
if ($('s-home')) $('s-home').innerHTML = `
<div class="hm">
 <div class="ed-pan hm-sx">
  <div class="hm-logo">PANDORA <b>Studio</b></div>
  <div class="hm-voce on"><span class="ic">⌂</span><span>Home</span></div>
  <div class="hm-voce"><span class="ic">◷</span><span>Progetti automatici</span><em>2</em></div>
  <div class="hm-voce"><span class="ic">⚇</span><span>Clienti</span><em>4</em></div>
  <div class="hm-voce"><span class="ic">⚙</span><span>Impostazioni</span></div>
  <div class="hm-voce"><span class="ic">◫</span><span>Torna all'editor</span> (1)</div>
  <div class="hm-et">CLIENTI</div>
  ${clienti.map(([n, c, k]) => `<div class="hm-voce"><i class="pt" style="background:${c}"></i><span>${n}</span><em>${k}</em></div>`).join('')}
 </div>
 <div class="ed-pan hm-c">
  <div class="tenue">Mercoledì 23 dicembre</div>
  <h3>Cosa montiamo oggi?</h3>
  <div class="hm-modi">
   <div class="on"><span class="ic">✦</span><em>1</em><b>Automatico con IA</b><p>Trascini le clip, Claude (o le regole) monta tutto: tagli, sottotitoli, scritte. Poi ritocchi.</p></div>
   <div><span class="ic">▭</span><em>2</em><b>Manuale</b><p>Timeline professionale: tracce infinite, keyframe, fusioni, testi, marker. Tutto a mano.</p></div>
   <div><span class="ic">⇆</span><em>3</em><b>Ibrido</b><p>L'IA trascrive, taglia i momenti morti e fa i sottotitoli. Poi tutto va sulla timeline manuale.</p></div>
  </div>
  <div class="hm-drop"><span>⇣</span><span>Trascina qui le clip</span><span class="sp"></span><span class="ed-seg sm"><span class="on">Automatico</span><span>Manuale</span><span>Ibrido</span></span></div>
  <b class="hm-tit">Recenti</b>
  <div class="hm-rec">${recenti.map(([f, n, d]) => `<div><div class="foto" style="background-image:url(${F(f)})"></div><b>${n}</b><span class="tenue">${d}</span></div>`).join('')}</div>
 </div>
 <div class="ed-pan hm-dx">
  <div class="hm-et">AZIONI RAPIDE</div>
  <div class="hm-az"><span class="ic">⇣</span><span>Importa clip (manuale)</span></div>
  <div class="hm-az"><span class="ic">▭</span><span>Apri un progetto .pandora…</span></div>
  <div class="hm-az"><span class="ic">▤</span><span>Cartella dei progetti</span></div>
  <div class="hm-et">QUESTO MESE</div>
  <div class="hm-num"><span>Video esportati</span><b>31</b></div>
  <div class="hm-num"><span>Ore di girato</span><b>5 h 40 min</b></div>
  <div class="hm-num"><span>Ciak tolti</span><b>402</b></div>
  <div class="hm-et">SPAZIO</div>
  <div class="hm-num"><span>Cache e anteprime</span><b>2,1 GB</b></div>
  <div class="hm-pulisci">✦ <span>Pulisci la cache</span></div>
  <p class="tenue piccolo">Toglie solo anteprime, forme d'onda e file temporanei: progetti, media e preset restano.</p>
 </div>
 <div class="hm-velo"></div>
 <div class="hm-modale">
  <div class="hm-mtesta"><span class="sp"></span><span class="ed-mini or">Fatto</span></div>
  <div class="hm-mtit"><h3>Clienti</h3><span class="ed-mini or">+ <span>Nuovo cliente</span></span></div>
  ${clienti.slice(0, 3).map(([n, c, k, f1, f2, ff, w]) => `<div class="hm-cli"><div><div class="hm-cn"><b>${n}</b><span style="color:${c}">#${n.toLowerCase().replace(' ', '')}</span><i style="background:${c}"></i><i style="background:#111"></i></div><div class="hm-anteprima" style="font-family:${ff};font-weight:${w}">Così appaiono i sottotitoli</div><div class="hm-font"><span><em>PRINCIPALE</em><b style="font-family:${ff};font-weight:${w}">${f1}</b></span><span><em>SECONDARIO</em><b>${f2}</b></span></div><div class="tenue piccolo"><span>Direzione abituale: Educativo · Parlato: Italiano</span></div></div><div class="hm-cbt"><span class="ed-mini">Modifica</span><span class="ed-mini">Elimina</span></div></div>`).join('')}
 </div>
</div>`;
})();
