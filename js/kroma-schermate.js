// Schermate di Kroma PhotoEditor per la pagina app-kroma.html.
// Ridisegnate dalle schermate vere dell'app, con nomi di clienti e progetti inventati.
(() => {
 const $ = id => document.getElementById(id);
 const F = n => `url(img/kroma/${n}.jpg)`;

 // ---------- pezzi comuni ----------
 const barraModifica = file => `<div class="riq kr-top">
  <div class="kr-logo"><b>Kr</b><span>KROMA</span></div>
  <div class="kr-seg"><span class="on">≡ Modifica</span><span>▣ Crea</span></div>
  <span class="kr-b">+ Aggiungi foto</span><span class="kr-b tenue">↶</span><span class="kr-b tenue">↷</span>
  <span class="kr-sp"></span><span class="kr-tit">${file}</span><span class="kr-sp"></span>
  <span class="kr-b">Adatta</span><span class="kr-b">100%</span><span class="kr-b">◫ Prima/Dopo</span><span class="kr-b">▣ Usa in un post</span><span class="kr-b">⋯</span><span class="kr-b cromo">⇪ Esporta</span>
 </div>`;

 const railModifica = on => `<div class="riq kr-rail">${[['☼','Luce'],['◍','Colore'],['✦','Effetti'],['◎','Dettaglio'],['◯','Maschere'],['⊞','Libreria']]
  .map(([i, n]) => `<div class="${n == on ? 'on' : ''}"><i>${i}</i>${n}</div>`).join('')}</div>`;

 const sl = (n, v, p, c = '') => `<div class="kr-sl ${c}"><div class="r"><span>${n}</span><em>${v}</em></div><div class="t"><i style="left:${p}%"></i></div></div>`;

 // istogramma disegnato (rosso, verde, blu e luminanza)
 const isto = `<div class="kr-isto"><svg viewBox="0 0 300 76" preserveAspectRatio="none" width="100%" height="100%">
  <path d="M0 76 L0 60 C20 20 30 8 45 18 C60 30 70 50 95 52 C130 56 170 62 210 66 C250 70 280 72 300 74 L300 76Z" fill="rgba(232,80,80,.55)"/>
  <path d="M0 76 L0 66 C18 34 32 22 50 30 C70 40 85 46 110 50 C150 56 190 64 230 69 C260 72 285 73 300 75 L300 76Z" fill="rgba(90,220,120,.5)"/>
  <path d="M0 76 L0 50 C14 14 26 4 40 24 C55 44 75 56 105 60 C145 64 190 68 240 71 C270 73 290 74 300 75 L300 76Z" fill="rgba(80,140,240,.55)"/>
  <path d="M0 76 L0 64 C25 40 40 36 60 42 C90 50 130 58 180 64 C230 69 270 72 300 74 L300 76Z" fill="rgba(240,240,245,.35)"/></svg></div>`;

 const libreria = sel => `<div class="riq kr-lib">
  <div><div class="m">LIBRERIA</div><div class="kr-b cromo">◷ Importazioni</div><div class="kr-b">▤ Per data</div><div style="font-size:10px;color:#6C6E75">5 foto</div></div>
  <div class="kr-gr">${[['21 dicembre, 18:40', 1, ['cane-dopo']], ['18 dicembre, 12:15', 2, ['gamberi', 'paella']], ['18 dicembre, 11:02', 2, ['terrazza', 'spiaggia']]]
   .map(([d, k, l]) => `<div><div class="d">${d}<span>${k}</span></div><div class="mi">${l.map(f => `<div class="${f == sel ? 'sel' : ''}" style="${f ? `background-image:${F(f)}` : 'background:#050506'}"></div>`).join('')}</div></div>`).join('')}</div>
 </div>`;

 // la foto in verticale dentro la tela: prima e dopo divisi a metà
 const tela = (inner, extra = '') => `<div class="riq kr-tela">${extra}${inner}</div>`;
 const fotoCane = (img, split) => {
  const st = 'left:50%;top:50px;width:356px;height:532px;margin-left:-178px';
  if (!split) return `<div class="kr-foto" style="${st};background-image:${F(img)}"></div>`;
  return `<div class="kr-foto" style="${st};background-image:${F('cane-dopo')}"></div>
   <div class="kr-foto" style="${st};background-image:${F('cane-prima')};clip-path:inset(0 50% 0 0)"></div>
   <div class="kr-div" style="left:50%;top:50px;bottom:auto;height:532px"></div>
   <span class="kr-lab" style="left:calc(50% - 170px);top:60px">PRIMA</span><span class="kr-lab" style="left:calc(50% + 124px);top:60px">DOPO</span>`;
 };

 // ---------- 1. Modifica: Luce, prima e dopo ----------
 if ($('k-modifica')) $('k-modifica').innerHTML = barraModifica('bruno_DSC04418.ARW') +
  `<div class="kr-mid">${railModifica('Luce')}
   <div class="riq kr-pan">${isto}<div class="kr-h"><b>Luce</b><span>6.000 × 4.000</span></div>
    ${sl('Esposizione', '+0,35', 56)}${sl('Contrasto', '+18', 59)}${sl('Luci', '−42', 29)}${sl('Ombre', '+36', 68)}${sl('Bianchi', '+12', 56)}${sl('Neri', '−8', 46)}
    <div class="kr-riga">∿ Curva<em>‹</em></div>
    <div class="kr-h" style="margin-top:16px"><b>Colore</b><span></span></div>
    ${sl('Temperatura', '+14', 57, 'temp')}${sl('Vividezza', '+22', 61)}${sl('Saturazione', '+8', 54)}
   </div>
   ${tela(fotoCane('', true), `<div class="kr-pill" style="left:12px;top:10px"><span class="kr-b">+ Maschera ▾</span></div>`)}
  </div>` + libreria('cane-dopo');

 // ---------- 2. Maschere: soggetto scelto da solo ----------
 if ($('k-maschere')) $('k-maschere').innerHTML = barraModifica('gamberi_DSC05127.ARW') +
  `<div class="kr-mid">${railModifica('Maschere')}
   <div class="riq kr-pan">${isto}<div class="kr-h"><b>Maschere</b><span>6.000 × 4.000</span></div>
    <div style="font-weight:600">⊕ Nuova maschera ▾</div>
    <div class="kr-mask"><div class="tt"><i></i>Maschera 1<span class="kr-sp"></span><span style="color:#8A8C93">⋯ ◉</span></div>
     <div class="sub">⊕ ☺ Soggetto<span class="kr-sp"></span><span style="color:#8A8C93">◑ ⌫</span></div>
     <div style="display:flex;gap:6px"><span class="kr-b" style="flex:1;justify-content:center">+ Aggiungi ▾</span><span class="kr-b" style="flex:1;justify-content:center">− Sottrai ▾</span></div></div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">Mostra overlay <span class="kr-tog"></span></div>
    <div class="kr-sez"><span>Soggetto</span><span style="font-weight:500;color:#B9BBC2">☐ Inverti</span></div>
    ${sl('Sfumatura', '12', 12)}
    <div class="kr-sez"><span>Maschera 1</span><a>Reimposta</a></div>
    ${sl('Quantità', '100', 50)}
    <div class="kr-sez"><span>⌄ Luce</span></div>
    ${sl('Esposizione', '+0,20', 54)}${sl('Ombre', '+24', 62)}
   </div>
   ${tela(fotoCane('gamberi-maschera'), `<div class="kr-pill" style="left:12px;top:10px"><span class="kr-b cromo">☺ Maschera 1</span><span class="kr-b">+ Maschera ▾</span></div><div class="kr-pill" style="right:12px;top:10px"><span class="kr-b">◑ Overlay</span></div>
    <div class="kr-menu" style="left:14px;top:48px">
     <div class="on">☺ Soggetto</div><div>▭ Sfondo</div><div>☻ Persone</div><div>⬡ Oggetti</div><hr>
     <div>✎ Pennello</div><div>▤ Sfumatura lineare</div><div>◌ Sfumatura radiale</div><hr>
     <div>⁄ Intervallo colore</div><div>☼ Intervallo luminanza</div></div>`)}
  </div>` + libreria('gamberi');

 // ---------- pezzi di Crea ----------
 const barraCrea = `<div class="riq kr-top">
  <div class="kr-logo"><b>Kr</b><span>KROMA</span></div>
  <div class="kr-seg"><span>≡ Modifica</span><span class="on">▣ Crea</span></div>
  <span class="kr-b">File ▾</span><span class="kr-b">⟷ Ridimensiona ▾</span><span class="kr-b tenue">↶</span><span class="kr-b tenue">↷</span>
  <span class="kr-sp"></span><span class="kr-tit">Cena sul mare · Brezza</span><span class="kr-sp"></span>
  <span class="kr-b">Brezza ▾</span><span class="kr-b">▶ Anteprima</span><span class="kr-b">➤ Invia ad Argus</span><span class="kr-b cromo">⇪ Esporta</span>
 </div>`;
 const railCrea = on => `<div class="riq kr-rail"><div><i class="piu">+</i>Crea</div>${[['⊞','Modelli'],['⧉','Carosello'],['❖','Elementi'],['Aa','Testo'],['◍','Brand'],['⇪','Caricamenti'],['▨','Foto'],['■','Sfondo'],['✂','Strumenti'],['≋','Livelli'],['▢','Progetti']]
  .map(([i, n]) => `<div class="${n == on ? 'on' : ''}" style="padding:5px 2px"><i>${i}</i>${n}</div>`).join('')}</div>`;

 // la pagina del post (4:5) al centro della tela
 const pagina = sel => `${sel ? '' : '<div style="position:absolute;left:0;right:0;top:12px;text-align:center;font-size:11px;color:#8A8C93">'}${sel ? '' : 'Clicca un elemento della pagina per modificarlo · doppio clic su un testo per scrivere</div>'}
  <div class="kr-pagina" style="left:50%;top:40px;width:404px;height:505px;margin-left:-202px">
   <div class="kr-foto" style="left:96px;top:118px;width:212px;height:212px;border-radius:44% 56% 52% 48% / 50% 46% 54% 50%;background-image:${F('caprese')};background-position:50% 60%"></div>
   <div style="position:absolute;left:40px;top:44px;right:40px;text-align:center;font:700 34px/1 Georgia,serif;color:#fff">Cena sul mare</div>
   <div style="position:absolute;left:40px;top:88px;right:40px;text-align:center;font-size:12px;letter-spacing:.3em;color:#E0975F">OGNI VENERDÌ</div>
   <div style="position:absolute;left:290px;top:110px;font-size:46px">🎉</div>
   <div class="kr-stella" style="left:290px;top:318px;width:92px;height:92px"><span>DALLE<br>20:00</span></div>
   <svg style="position:absolute;left:140px;top:404px" width="124" height="20" viewBox="0 0 124 20"><path d="M2 14 Q12 0 22 14 T42 14 T62 14 T82 14 T102 14 T122 14" fill="none" stroke="#E0975F" stroke-width="3" stroke-linecap="round"/></svg>
   <div style="position:absolute;left:0;right:0;top:446px;text-align:center;font-size:15px;color:#fff">⌖ Lungomare, Cefalù</div>
  </div>
  <div class="kr-zone" style="left:50%;top:52px;width:380px;height:481px;margin-left:-190px"></div>
  ${sel ? `<div class="kr-sel" style="left:calc(50% - 106px);top:${40 + 118}px;width:212px;height:212px"><i style="left:0;top:0"></i><i style="left:50%;top:0"></i><i style="left:100%;top:0"></i><i style="left:0;top:50%"></i><i style="left:100%;top:50%"></i><i style="left:0;top:100%"></i><i style="left:50%;top:100%"></i><i style="left:100%;top:100%"></i></div>` : ''}
  <div class="riq" style="position:absolute;right:12px;top:${sel ? 52 : 40}px;width:220px;padding:9px;background:#1D1D21">
   <div style="display:flex;align-items:center;gap:6px;font-weight:600;margin-bottom:8px">⊡ Da parte <span class="kr-b" style="padding:1px 7px">2</span><span class="kr-sp"></span>⤢ ≡</div>
   <div style="display:flex;gap:6px"><div style="width:62px;height:48px;border-radius:5px;background:#0B0B0C;display:grid;place-items:center;font:700 7px Georgia,serif;color:#D07FE0">SERATA TAPAS</div><div style="width:62px;height:48px;border-radius:5px;background:#F3EEE7;display:grid;place-items:center;font:800 8px Inter Tight,sans-serif;color:#B8652F">HAPPY HOUR</div></div></div>
  <span class="kr-b cromo" style="position:absolute;left:12px;bottom:12px">◉ Zone sicure</span>
  <div style="position:absolute;right:12px;bottom:12px;display:flex;gap:6px"><span class="kr-b">−</span><span class="kr-b">Adatta</span><span class="kr-b">+</span></div>`;

 const pagine = `<div class="riq kr-pag">
  <div style="text-align:center;font-size:10px;color:#8A8C93"><div class="p on" style="background:radial-gradient(circle at 50% 46%,transparent 0 13px,#120E0C 14px),url(img/kroma/caprese.jpg) 50% 60%/40px auto no-repeat,#120E0C"></div>1</div>
  <div style="text-align:center;font-size:10px;color:#8A8C93"><div class="p" style="background-image:${F('toast')}"></div>2</div>
  <div class="add">+</div><span style="color:#8A8C93">⧉</span><span class="kr-sp"></span>
  <div style="text-align:right;font-size:11px;color:#8A8C93">4:5 · 1080 × 1350<br>Pagina 1/2 · 60%</div></div>`;

 // ---------- 3. Crea: modelli ----------
 const modello = (n, f, sfondo, tit, st, foto) => `<div><div class="c" style="background:${sfondo}"><div style="${st}">${tit}</div>${foto ? `<div class="f" style="${foto == 'nero' ? 'background:#050506' : `background-image:${F(foto)}`}"></div>` : ''}</div><div class="n">${n}<span>${f}</span></div></div>`;
 if ($('k-crea')) $('k-crea').innerHTML = barraCrea +
  `<div class="kr-mid">${railCrea('Modelli')}
   <div class="riq kr-pan"><div class="kr-h" style="margin-bottom:0"><b>Modelli</b></div>
    <div class="kr-cerca">⌕ Cerca modelli: menu, evento, saldi…</div>
    <div class="kr-chips"><span class="on">Tutti</span><span>Post</span><span>Storie</span><span>Caroselli</span><span>YouTube</span></div>
    <div class="kr-sez" style="margin-top:4px"><span>I tuoi modelli</span><span style="font-weight:500;color:#8A8C93;font-size:11px">Salva questo progetto</span></div>
    <div style="font-size:11px;color:#8A8C93;margin-bottom:8px">Ancora nessuno: apri un progetto che ti piace e salvalo come modello.</div>
    <div class="kr-sez"><span>Post Instagram</span><span style="font-weight:500;color:#8A8C93;font-size:11px">Mostra tutto (10)</span></div>
    <div class="kr-mod">
     ${modello('Copertina · Crema elegante', '4:5', '#F1E9DF', 'Cena sotto le stelle', 'font:600 14px/1.1 Georgia,serif;color:#3A2A22', 'mare')}
     ${modello('Copertina · Pop', '4:5', '#FFD23F', 'PASTA NIGHT', 'font:900 15px Impact,sans-serif;color:#2A1A08', 'pasta')}
     ${modello('Copertina · Pastello', '4:5', '#E9DDF7', 'Aperitivo al tramonto', 'font:800 13px/1.15 Inter Tight,sans-serif;color:#5A3E8F', 'sangria')}
     ${modello('Copertina · Editoriale', '4:5', '#FFFFFF', 'La nuova carta', 'font:600 13px Georgia,serif;color:#111', 'paella')}
    </div>
   </div>
   ${tela(pagina(false))}
  </div>` + pagine;

 // ---------- 4. Crea: livelli ----------
 const liv = (mn, n, t, on, st = '') => `<div class="kr-liv ${on ? 'on' : ''}"><div class="mn" style="${st}">${mn}</div><div><b>${n}</b><span>${t}</span></div><em>◉ 🔓︎</em></div>`;
 if ($('k-livelli')) $('k-livelli').innerHTML = barraCrea +
  `<div class="kr-mid">${railCrea('Livelli')}
   <div class="riq kr-pan"><div class="kr-h" style="margin-bottom:6px"><b>Livelli</b></div>
    <div class="kr-chips"><span class="on">Tutti</span><span>Sovrapposti all'elemento</span></div>
    <div style="font-size:10.5px;color:#8A8C93;margin:-2px 0 8px">Trascina per spostare sopra o sotto · in alto = davanti</div>
    ${liv('Aa', 'Cena sul mare', 'Testo')}${liv('⌖', 'Icona', 'Grafica')}${liv('<span style="color:#E0975F">∿∿</span>', 'Linea', 'Forma')}
    ${liv('<span style="color:#F25A6A">✸</span>', 'DALLE 20:00', 'Forma · Rimbalzo')}${liv('🎉', 'Grafica 3D', 'Grafica')}
    ${liv('', 'Foto in cornice', 'Cornice', 1, `background-image:${F('caprese')}`)}
    ${liv('', 'Sfondo', 'Sempre in fondo · clic per cambiarlo', 0, 'background:radial-gradient(80% 60% at 50% 100%,#B8652F,#0B0B0C)')}
    <div style="font-size:10px;color:#8A8C93;margin-top:4px">⌘] avanti · ⌘[ indietro · ⌥⌘] davanti a tutto</div>
   </div>
   ${tela(pagina(true), `<div class="kr-pill" style="left:50%;top:8px;transform:translateX(-50%)"><span class="kr-b">◌ Contorno</span><span class="kr-b">✦ Animazione</span><span class="kr-b cromo">≋ Livelli</span><span class="kr-b">Posizione ▾</span><span class="kr-b">🔓︎</span></div>`)}
  </div>` + pagine;

 // ---------- 5. Generatore di caroselli ----------
 const chips = (l, on) => `<div class="kr-chips" style="margin-bottom:0">${l.map(x => `<span class="${x == on ? 'on' : ''}">${x}</span>`).join('')}</div>`;
 const slide = (i, h, p, f) => `<div class="kr-slide" style="height:232px"><div class="az"><span>✎</span><span>↻</span></div>${i ? `<div class="num">${i}</div>` : ''}<h4>${h}</h4><p>${p}</p>${f ? `<div class="ft" style="${f == 'nero' ? 'background:#050506' : `background-image:${F(f)}`}"></div>` : ''}</div>`;
 if ($('k-carosello')) $('k-carosello').innerHTML = barraCrea +
  `<div class="kr-mid">${railCrea('Carosello')}
   <div class="riq kr-pan"><div class="kr-h" style="margin-bottom:4px"><b>Genera carosello ✧</b></div>
    <div class="kr-lbl" style="margin-top:4px">COME</div>
    <div class="kr-seg" style="display:grid;grid-template-columns:1fr 1fr;text-align:center"><span>A · Dal mio testo</span><span class="on">B · Scrive Claude</span></div>
    <div style="font-size:10.5px;color:#8A8C93;margin:7px 0 4px">B: Claude scrive i testi in uno stile diretto, con Claude Code e il tuo account Claude. Ci mette circa mezzo minuto.</div>
    <div style="font-size:11px;color:#4FC36A">✓ Claude Code collegato al tuo account</div>
    <div class="kr-lbl">IDEA O TESTO</div>
    <div class="kr-ta">5 errori che i ristoranti fanno su Instagram, educativo, tono diretto</div>
    <div class="kr-lbl">TIPO</div>${chips(['Educativo', 'Lista / consigli', 'Domande e risposte', 'Prima / dopo', 'Storia', 'Piatto / evento'], 'Lista / consigli')}
    <div style="display:flex;gap:24px"><div><div class="kr-lbl">LINGUA</div>${chips(['Italiano', 'Español', 'English'], 'Italiano')}</div><div><div class="kr-lbl">SLIDE</div>${chips(['5', '7', '10', 'Auto'], '7')}</div></div>
    <div style="display:flex;gap:24px"><div><div class="kr-lbl">CLIENTE</div><span class="kr-b">Brezza ▾</span></div><div><div class="kr-lbl">FORMATO</div>${chips(['4:5', '1:1', '9:16'], '4:5')}</div></div>
    <div class="kr-lbl">STILE</div>
    <div class="kr-stili"><div class="on"><i style="background:radial-gradient(90% 50% at 50% 105%,#B8652F,#0B0B0C)"></i>Scuro</div><div><i style="background:#F3EEE7"></i>Avorio</div><div><i style="background:#0F2238"></i>Notte</div><div><i style="background:#D3B27F"></i>Sabbia</div></div>
    <div style="display:flex;gap:8px;margin-top:14px"><span class="kr-b cromo" style="flex:1;justify-content:center;padding:9px">✧ Genera</span><span class="kr-b" style="flex:1;justify-content:center;padding:9px">↻ Rigenera</span></div>
   </div>
   <div class="riq kr-pan" style="padding:14px 16px">
    <div class="kr-h"><b>Anteprima</b><span>7 slide · Italiano · 4:5</span></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
     ${slide('', '5 errori che i ristoranti fanno su Instagram', 'Scorri e scopri se li fai anche tu →', 'lungomare')}
     ${slide('01', 'Pubblicare senza un piano', 'Scegli tre giorni a settimana e rispettali.', 'toast')}
     ${slide('02', 'Foto scure dei piatti', 'Scatta vicino alla finestra, mai sotto le luci della cucina.', 'paella')}
     ${slide('03', 'Niente prezzi, niente orari', 'La gente decide in due secondi: dille tutto.', 'terrazza')}
     ${slide('04', 'Ignorare i commenti', 'Ogni risposta è un tavolo prenotato la settimana dopo.', 'pasta')}
     ${slide('05', 'Solo piatti, mai persone', 'Mostra lo staff e la sala, non solo i piatti.', 'mare')}
     ${slide('', 'Salva questo post', 'e segui @brezza per altri consigli', 'sangria')}
     <div style="display:grid;gap:7px;align-content:end"><span class="kr-b">⇅ Riordina</span><span class="kr-b">➤ Invia ad Argus</span><span class="kr-b">↗ Apri nell'editor</span><span class="kr-b cromo">⇪ Esporta carosello</span></div>
    </div>
   </div>
  </div>` + `<div class="riq kr-pag">${['lungomare', 'toast', 'paella', 'terrazza', 'pasta', 'mare', 'sangria'].map((f, i) => `<div style="text-align:center;font-size:10px;color:#8A8C93"><div class="p ${i ? '' : 'on'}" style="background:${f ? `linear-gradient(#0B0B0C 45%,transparent 45%),${F(f)} center/cover` : 'radial-gradient(90% 50% at 50% 105%,#7A4220,#0B0B0C)'}"></div>${i + 1}</div>`).join('')}<div class="add">+</div><span class="kr-sp"></span><div style="text-align:right;font-size:11px;color:#8A8C93">4:5 · 1080 × 1350<br>Pagina 1/7 · 60%</div></div>`;
})();
