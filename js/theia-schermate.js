// Schermate di Theia Storyboards per la pagina app-theia.html.
// Ridisegnate dalle schermate vere dell'app, con un cliente inventato (Panificio Aurora).
// Al posto delle foto ci sono piccole scene disegnate.
(() => {
 const $ = id => document.getElementById(id);

 // ---------- foto delle scene (Pexels, uso libero) ----------
 const FOTO = ['notte', 'forno', 'farina', 'impasto', 'pane', 'negozio', 'alba', 'cornetti', 'caffe', 'forno2', 'lievito', 'vetrina', 'impasto2', 'cornetti2'];
 const sc = k => `<div class="sc" style="background:#0B0908 url(img/theia/${typeof k == 'string' ? k : FOTO[k % FOTO.length]}.jpg) center/cover"></div>`;

 // ---------- pezzi comuni della finestra ----------
 const giro = (bianco, tutti = true) => `<div class="vetro th-semafori"><i></i><i></i><i></i></div>
  <div class="vetro th-nome"><span class="th-logo">Th</span>Panificio Aurora · Reel<em>⋯</em></div>
  <div class="vetro th-alto"><span class="seg"><b class="${bianco ? '' : 'on'}">☾ Nero</b><b class="${bianco ? 'on' : ''}">☼ Bianco</b></span><span>▭</span><span>⇪ Condividi</span><span>▶ Presenta</span><span class="acc">Esporta</span></div>
  ${tutti ? '<div class="vetro th-zoom"><span>▣</span><span>−</span><span>72%</span><span>+</span><span>?</span></div>' : ''}`;
 const barra = on => `<div class="vetro th-barra">${[['✦', 'Claude'], ['➤', 'Seleziona'], ['⊞', 'Modelli'], ['#', 'Frame'], ['✎', 'Penna'], ['▤', 'Documento'], ['◰', 'Post-it'], ['T', 'Testo'], ['⬡', 'Forme'], ['☺', 'Sticker'], ['▭', 'Commenti'], ['+', 'Tutti']]
  .map(([i, n]) => `<div class="${[].concat(on).includes(n) ? 'on' : ''}"><i>${i}</i>${n}</div>`).join('')}<hr><div><i>↶</i>Annulla</div><div><i>↷</i>Ripeti</div></div>`;
 const maniglie = (x, y, w, h) => `<div class="th-maniglie" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([a, b]) => `<i style="left:${a}%;top:${b}%"></i>`).join('')}</div>`;

 // ---------- Storia in 5 atti ----------
 const ATTI = [['#8CE05A', 'Dove · Quando · Chi'], ['#A39C95', 'Qual è l\'obiettivo? Cosa c\'è in gioco'], ['#D9A43B', 'Cosa si mette in mezzo? Tensione e ostacoli'], ['#5B8DEF', 'La svolta: crescita, la storia si muove'], ['#A77BE8', 'La soddisfazione del pubblico: tutto ha senso']];
 const atto = (x, y, [col, tit], seme, piene) => {
  // 3×3 riquadri collegati a serpentina: → →, ↓, ← ←, ↓, → →
  const c = [];
  for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) {
   if (r % 2 == 0 && k % 2 == 0) { const n = r * 3 + k; c.push(`<div class="q">${piene.includes(n) ? sc(seme + n) : ''}</div>`); }
   else if (r % 2 == 0) c.push(`<div class="f">${r == 2 ? '←' : '→'}</div>`);
   else c.push(`<div class="f">${(r == 1 && k == 4) || (r == 3 && k == 0) ? '↓' : ''}</div>`);
  }
  return `<div class="th-atto" style="left:${x}px;top:${y}px"><h5>${tit}</h5><div class="bar" style="background:${col}"></div><div class="g">${c.join('')}</div><div class="bar b" style="background:${col}"></div></div>`;
 };
 const copione = (x, y, t, righe) => `<div class="th-vid" style="left:${x}px;top:${y - 22}px"><b>${t}</b><span>23 dic · Reel</span></div><div class="th-copione" style="left:${x}px;top:${y}px;width:170px;height:176px">${righe.map((r, i) => `<p><span>${i + 1}.</span>${r}</p>`).join('')}</div>`;
 const PASSO = 330;
 const riga = (y, t, righe, seme, piene) => copione(0, y + 22, t, righe) + `<div class="th-freccia" style="left:180px;top:${y + 96}px">⟶</div>` +
  ATTI.map((a, i) => atto(220 + i * PASSO, y, a, seme + i * 3, piene[i]) + (i < 4 ? `<div class="th-freccia" style="left:${220 + i * PASSO + 286}px;top:${y + 112}px">⟶</div>` : '')).join('');

 if ($('t-lavagna')) $('t-lavagna').innerHTML = `<div class="th-piano" style="left:24px;top:168px;transform:scale(.605)">
   <div class="th-legenda" style="left:0;top:26px"><b>LA STORIA IN 5 ATTI</b>1 Dove, quando, chi<br>2 Obiettivo e posta in gioco<br>3 Tensione e ostacoli<br>4 La svolta: la storia si muove<br>5 Soddisfazione: tutto ha senso</div>
   <div style="position:absolute;top:0;left:200px">${riga(0, 'VIDEO 1 (REEL)', ['Alle 4 il forno si accende', 'Marco impasta da solo', 'La farina finisce', 'Arriva la figlia ad aiutarlo', 'Alle 7 la fila fuori'], 0, [[0, 2, 6, 10, 12], [0, 4, 8, 12], [2, 6, 10], [0, 4, 12], [2, 8, 12]])}
   ${riga(330, 'VIDEO 2 (REEL)', ['Il quartiere dorme', 'Si sfornano i cornetti', 'Il caffè è freddo', 'La ricetta della nonna', 'Colazione al banco'], 7, [[0, 2], [0], [], [], []])}
   <div class="th-bottone" style="left:0;top:600px">+ Aggiungi un video</div></div>
  </div>` + giro(false) + barra('Seleziona');

 // ---------- Claude: copione → reel 9:16 ----------
 const scena = (x, y, n, k, txt, dur, inq) => `<div class="th-frame" style="left:${x}px;top:${y}px;width:118px;height:210px"><small>Scena ${n}</small><div style="border-radius:6px">${sc(k)}</div></div>
  <div class="th-nota" style="left:${x}px;top:${y + 218}px;width:118px"><b>${txt}</b>${dur} · ${inq}</div>`;
 if ($('t-claude')) $('t-claude').innerHTML = `<div class="th-piano" style="left:40px;top:92px">
   <div class="th-txt" style="left:0;top:0;font-size:26px;letter-spacing:-.02em">STORYBOARD REEL 9:16</div>
   <div class="th-nota" style="left:0;top:36px;font-size:12px">Panificio Aurora · «Alle 4 si accende il forno» · 30 s</div>
   ${scena(0, 86, 1, 'notte', 'Strada buia', '0–3 s', 'Campo largo')}${scena(132, 86, 2, 'forno', 'Il forno si accende', '3–7 s', 'Dettaglio')}${scena(264, 86, 3, 'farina', 'Uova e farina', '7–12 s', 'Dall\'alto')}${scena(396, 86, 4, 'forno2', 'Il pane esce', '12–18 s', 'Primo piano')}
   ${scena(528, 86, 5, 'negozio', 'La vetrina piena', '18–24 s', 'Carrellata')}${scena(660, 86, 6, 'alba', 'Alba sulla fila', '24–30 s', 'Campo largo')}
   ${[['#F8E38A', 'Musica: chitarra lenta, poi sale', -2], ['#C6B4F5', 'Testo a schermo: «Alle 4 siamo già qui»', 1.5], ['#9FC9F2', 'Girare sabato, luce dalla finestra', -1]].map(([c, x, r], i) => `<div style="position:absolute;left:${i * 150}px;top:380px;width:132px;height:96px;padding:10px;background:${c};color:#1C1714;font:600 11.5px/1.35 -apple-system,sans-serif;transform:rotate(${r}deg);box-shadow:0 8px 18px rgba(0,0,0,.4)">${x}</div>`).join('')}
  </div>
  <div class="th-claude"><div class="tt"><i>✦</i>Claude<em>✕</em></div>
   <div class="l">COSA POSSO FARE</div>
   <div class="th-azioni"><div><i>▤</i><b>Storyboard da copione</b><span>Incolli il copione, creo la Storia in 5 atti o il reel 9:16</span></div><div><i>◰</i><b>Post-it e idee</b><span>Mi dai un tema, riempio la lavagna a gruppi</span></div><div><i>☰</i><b>Riassumi la selezione</b><span>Riassunto o lista di cose da fare</span></div><div><i>✣</i><b>Mappa mentale</b><span>Da un'idea a una mappa collegata</span></div></div>
   <div class="th-chat"><div class="u">Reel di 30 secondi per Panificio Aurora: la strada è ancora buia, il forno si accende alle 4, si impasta, il pane esce, la vetrina si riempie e all'alba c'è già la fila.</div>
    <div class="c">Ho creato lo storyboard del reel 9:16: sei scene con durata e inquadratura, dalla strada buia alla fila all'alba.<div class="ok"><span class="g">Tienili</span><span>Annulla</span></div></div></div>
   <div class="th-scrivi">Scrivi a Claude…<i>↑</i></div>
   <div class="th-nota-piccola">Usa il tuo abbonamento Claude · ogni richiesta consuma un po' dei tuoi crediti</div>
  </div>` + giro(false, false) + barra(['Claude', 'Seleziona']);

 // ---------- Frame con il bordo ----------
 const frame = (x, y, w, h, t, k, neon, scritta) => `<div class="th-frame${neon ? ' neon' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><small>${t}</small><div style="${neon ? '' : 'border-radius:4px'}">${sc(k)}${scritta ? `<div class="th-txt" style="left:0;right:0;bottom:18%;text-align:center;font-size:${w / 9}px;line-height:1.05">${scritta}</div>` : ''}</div></div>`;
 if ($('t-frame')) $('t-frame').innerHTML = `
  ${frame(50, 104, 200, 356, 'Storia 1 · 9:16', 'forno', false, 'Alle 4<br>si accende')}
  ${frame(290, 104, 200, 356, 'Storia 2 · 9:16', 'pane', true, 'Pane<br>appena sfornato')}
  ${maniglie(281, 95, 218, 374)}
  ${frame(870, 104, 200, 356, 'Storia 3 · 9:16', 'negozio', false, 'Vieni<br>a trovarci')}
  ${frame(1098, 104, 140, 175, 'Post · 4:5', 'caffe', false, '')}
  ${frame(1098, 312, 140, 140, 'Post · 1:1', 'cornetti2', false, '')}
  <div class="th-pan" style="left:526px;top:92px;width:310px;padding:16px 16px 14px"><h6>Bordo del frame</h6>
   <div class="l" style="margin-top:2px">Colore</div><div class="sws">${['#FFFFFF', '#1C1714', '#8CE05A', '#F2C94C', '#E6964F', '#E8808A', '#DA0063', '#B698F2', '#5B8DEF', '#8FDCD2'].map(c => `<i class="${c == '#8CE05A' ? 'on' : ''}" style="background:${c}"></i>`).join('')}</div>
   <div class="l">Spessore · <b>5 px</b></div><div class="rng" style="--v:25%"></div>
   <div class="l">Stile della linea</div><div class="seg4"><span class="on">Continua</span><span>Tratteggio</span><span>Puntini</span><span>Doppia</span></div>
   <div class="l">Forma</div><div class="seg4"><span>Squadrata</span><span class="on">Arrotondata</span><span>Cerchio</span><span>Pillola</span></div>
   <div class="l">Angoli · <b>24 px</b></div><div class="rng" style="--v:20%"></div>
   <div class="tg">Bagliore (neon)<i class="on"></i></div><div class="tg">Ombra<i></i></div>
   <div class="bt"><span>Applica a tutti i frame</span><span>Salva come stile</span></div>
  </div>
  <div class="vetro th-ctx"><span><b>9:16</b> ▾</span><span><i class="sw" style="background:#E9D8BE"></i>Riempimento</span><span class="acc">▢ Bordo</span><span>⇄ Converti</span><span>◑ Stili</span><hr><span>◉</span><span>🔒︎</span><span>⋯</span></div>` + giro(false) + barra('Seleziona');

 // ---------- Scheda cliente e calendario ----------
 const blocco = (col, ic, t, li) => `<div style="background:${col}"><b>${ic} ${t}</b><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
 const POST = {3: ['#9BE07A', 'Reel: alle 4 si accende il forno'], 6: ['#9FC9F2', 'Post: carosello dei pani'], 9: ['#C6B4F5', 'Storie: sondaggio cornetto o brioche'], 12: ['#9BE07A', 'Reel: la ricetta della nonna'], 15: ['#9FC9F2', 'Post: il nuovo pane ai cereali'], 18: ['#F5A97F', 'Live: impasto in diretta'], 21: ['#9BE07A', 'Reel: dietro il bancone'], 24: ['#C6B4F5', 'Storie: orari delle feste'], 27: ['#9FC9F2', 'Post: chi c\'è dietro il forno'], 30: ['#9BE07A', 'Reel: un anno di Aurora']};
 const giorni = () => ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'].map(g => `<div class="n">${g}</div>`).join('') +
  Array.from({length: 35}, (_, i) => { const n = i - 2; if (n < 1 || n > 31) return '<div class="d v"></div>'; const p = POST[n]; return `<div class="d">${n}${p ? `<div class="p" style="background:${p[0]}">${p[1]}</div>` : ''}</div>`; }).join('');
 if ($('t-cliente')) $('t-cliente').innerHTML = `
  <div class="th-scheda" style="left:40px;top:96px;width:470px">
   <div class="cap"><div class="av">PA</div><div><h4>Panificio Aurora</h4><div class="sub">Forno di quartiere · Torino · cliente dal 2025</div><div class="pl"><span>Instagram · @panificioaurora</span><span>TikTok</span><span class="v">● Attivo</span></div></div></div>
   <div class="th-blocchi">
    ${blocco('#F6C6D2', '♡', 'Vita privata', ['Marco, 52 anni, fornaio da trenta', 'La figlia Giulia lo aiuta il sabato'])}
    ${blocco('#BCD8F5', '▣', 'Business', ['Pane, cornetti e focacce', 'Apre alle 6, fila già alle 7', 'Punto forte: lievito madre'])}
    ${blocco('#F8CD8A', '◁', 'Voce e social', ['Tono caldo e di famiglia', 'Funzionano i reel del forno'])}
    ${blocco('#C9E5A7', '◎', 'Obiettivi', ['5.000 follower entro giugno', 'Più ordini per le colazioni'])}
    ${blocco('#D5CCF7', '◫', 'Storie', ['Il forno della nonna del 1962', 'La prima fila dopo il lockdown'])}
    ${blocco('#F5BFC0', '⊘', 'Da evitare', ['Prezzi nei post', 'Musica troppo veloce'])}
   </div>
  </div>
  <div class="th-cal" style="left:546px;top:104px;width:690px"><h5>CALENDARIO SOCIAL · GENNAIO 2027</h5>
   <div class="leg"><span style="background:#9BE07A">Reel</span><span style="background:#9FC9F2">Post</span><span style="background:#C6B4F5">Storie</span><span style="background:#F5A97F">Live / evento</span></div>
   <div class="gg">${giorni()}</div></div>
  <div class="vetro th-toast" style="top:auto;bottom:90px">Calendario dal cliente: 10 argomenti messi nei giorni di gennaio</div>` + giro(false) + barra('Seleziona');

 // ---------- Nuovo board e modelli ----------
 const mini = {
  vuoto: '<b style="position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;border-radius:50%;background:#555"></b>',
  atti: `<div style="position:absolute;left:6%;top:34%;width:11%;height:30%;border:1px solid #666;border-radius:2px"></div>` + [0, 1, 2, 3, 4].map(i => `<div style="position:absolute;left:${21 + i * 15.6}%;top:22%;width:13%;height:56%;border-top:2px solid ${['#8CE05A', '#A39C95', '#D9A43B', '#5B8DEF', '#A77BE8'][i]};border-bottom:2px solid ${['#8CE05A', '#A39C95', '#D9A43B', '#5B8DEF', '#A77BE8'][i]};background:radial-gradient(circle,#DDD 0 1.5px,transparent 2px) 0 0/33.3% 33.3%,#0000;background:conic-gradient(#0000 0 0);display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:3px 0">${'<b style="background:#E6E1DC;border-radius:1px"></b>'.repeat(9)}</div>`).join(''),
  reel: [0, 1, 2, 3, 4, 5].map(i => `<div style="position:absolute;left:${6 + i * 15.3}%;top:14%;width:13%;height:52%;border-radius:3px;background:#2E2925;border:1px solid #444"></div><div style="position:absolute;left:${6 + i * 15.3}%;top:72%;width:13%;height:14%;background:#2E2925"></div>`).join(''),
  h169: [0, 1, 2, 3, 4, 5].map(i => `<div style="position:absolute;left:${8 + (i % 3) * 29}%;top:${16 + (i > 2) * 42}%;width:26%;height:30%;background:#2E2925;border:1px solid #444"></div>`).join(''),
  copione: `<div style="position:absolute;left:8%;top:28%;width:30%;height:3px;background:#ddd"></div>` + [0, 1, 2, 3, 4].map(i => `<div style="position:absolute;left:8%;right:8%;top:${42 + i * 9}%;height:6%;background:#2A2522"></div>`).join(''),
  shot: [0, 1, 2, 3, 4, 5].map(i => `<div style="position:absolute;left:8%;right:8%;top:${16 + i * 12}%;height:9%;background:#2E2925"></div>`).join(''),
  mood: `<div style="position:absolute;left:8%;top:14%;width:44%;height:44%;background:#3A302A"></div><div style="position:absolute;left:56%;top:14%;width:16%;height:20%;background:#4A403A"></div><div style="position:absolute;left:76%;top:14%;width:16%;height:20%;background:#4A403A"></div><div style="position:absolute;left:56%;top:38%;width:36%;height:20%;background:#4A403A"></div>` + ['#8CE05A', '#fff', '#E6964F', '#5B8DEF'].map((c, i) => `<i style="position:absolute;left:${24 + i * 9}%;top:70%;width:7%;aspect-ratio:1;border-radius:50%;background:${c}"></i>`).join(''),
  cal: Array.from({length: 28}, (_, i) => `<div style="position:absolute;left:${8 + (i % 7) * 12}%;top:${12 + Math.floor(i / 7) * 20}%;width:10.5%;height:17%;background:${[9, 17, 24].includes(i) ? ['#9BE07A', '#9FC9F2', '#C6B4F5'][[9, 17, 24].indexOf(i)] : '#2A2522'}"></div>`).join(''),
  pres: [0, 1, 2, 3, 4, 5].map(i => `<div style="position:absolute;left:${8 + (i % 3) * 29}%;top:${16 + (i > 2) * 40}%;width:26%;height:32%;border:1px solid #555"><b style="position:absolute;left:12%;top:16%;width:40%;height:3px;background:${i ? '#ddd' : '#8CE05A'}"></b></div>`).join('')
 };
 const MOD = [['vuoto', 'Vuoto'], ['atti', 'Storia in 5 atti'], ['reel', 'Storyboard reel 9:16'], ['h169', 'Storyboard 16:9'], ['copione', 'Copione a due colonne'], ['shot', 'Shot list'], ['mood', 'Moodboard'], ['cal', 'Calendario social'], ['pres', 'Presentazione cliente']];
 if ($('t-modelli')) $('t-modelli').innerHTML = `<div class="th-casa">
   <div class="th-lato"><div class="lg"><b>Th</b><div><span>Theia</span><small>STORYBOARDS</small></div></div>
    <div class="v on">◷ Recenti</div><div class="v">⊞ Tutti i board</div>
    <div class="m">CLIENTI <a>+ Nuovo cliente</a></div>
    <div class="v"><i class="c" style="background:#E6964F"></i>Panificio Aurora</div><div class="v" style="padding-left:28px">Reel di gennaio</div><div class="v"><i class="c" style="background:#B698F2"></i>Studio Vela</div><div class="v"><i class="c" style="background:#5B8DEF"></i>Ottica Riva</div>
    <div class="m">ALTRO</div><div class="v">▭ Senza cartella</div></div>
   <div class="th-corpo"><h3>Recenti</h3><div class="th-riga"><i></i><b>Reel · Alle 4 si accende il forno</b><span>22 dic, 18:40</span><span>63</span></div><div class="th-riga"><i></i><b>Calendario di gennaio</b><span>21 dic, 11:05</span><span>41</span></div></div>
  </div><div class="th-velo"></div>
  <div class="th-dialogo"><h6>Nuovo board <span>✕</span></h6>
   <div class="in">Reel · Colazione al banco</div>
   <div style="font-size:11px;color:#A69E97">▭ Cartella: <b style="color:#EDE8E2">Panificio Aurora</b></div>
   <div class="l">PARTI DA</div>
   <div class="th-modelli">${MOD.map(([k, n], i) => `<div class="${i == 1 ? 'on' : ''}"><i>${mini[k]}</i><b>${n}</b></div>`).join('')}</div>
   <div style="font-size:10.5px;color:#A69E97;margin-top:8px">Tutti gli altri modelli li trovi poi nella libreria «Modelli».</div>
   <div class="pie"><span>Annulla</span><span class="g">Crea board</span></div>
  </div>`;

 // ---------- telefono ----------
 if ($('t-telefono')) $('t-telefono').insertAdjacentHTML('beforeend', `<div class="tel-board">
   <div class="tel-pill" style="left:10px;top:40px"><b>Th</b>Panificio Aurora</div>
   <div class="tel-pill" style="right:10px;top:40px;padding:4px 10px">− 38% +</div>
   <div style="position:absolute;left:12px;top:92px;font:800 9px -apple-system,sans-serif;color:#EDE8E2">STORYBOARD REEL 9:16</div>
   ${['notte', 'forno', 'farina', 'forno2', 'negozio', 'alba'].map((k, i) => `<div style="position:absolute;left:${12 + (i % 3) * 70}px;top:${112 + Math.floor(i / 3) * 128}px;width:62px;height:110px;border-radius:4px;overflow:hidden">${sc(k)}</div>`).join('')}
   <div style="position:absolute;left:150px;top:250px;width:70px;padding:6px;background:#F8E38A;color:#1C1714;font:600 8px/1.3 -apple-system,sans-serif;transform:rotate(-3deg);box-shadow:0 4px 10px rgba(0,0,0,.4)">Più luce sul forno!</div>
   <div class="tel-barra"><span class="on"><i>➤</i>Muovi</span><span><i>◰</i>Post-it</span><span><i>T</i>Testo</span><span><i>▭</i>Commenta</span><span><i>↶</i>Annulla</span></div>
  </div>`);
})();
