// Schermate di Talos VPN per la pagina app-talos.html.
// Ridisegnate dalle schermate vere dell'app e dal suo codice, con reti, dispositivi e indirizzi inventati.
(() => {
 const $ = id => document.getElementById(id);

 // ---------- icone (piene o a tratto, 24×24) ----------
 const ICO = {
  scudo: '<path d="M12 2.5 4 5.5v6c0 5 3.4 9 8 10.5 4.6-1.5 8-5.5 8-10.5v-6z" fill="currentColor" stroke="none"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.4a9.5 9.5 0 0 1 13 0M8.6 15.7a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/>',
  mac: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  bt: '<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  cam: '<rect x="3" y="7" width="13" height="10" rx="2" fill="currentColor" stroke="none"/><path d="m16 10.5 5-3v9l-5-3z" fill="currentColor" stroke="none"/>',
  globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  rete: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 7l4 9M17 7l-4 9M7 6h10"/>',
  provetta: '<path d="M9 3h6M10 3v6l-5 9.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3" fill="currentColor" stroke="none"/>',
  split: '<path d="M12 21v-8M12 13 6 5M12 13l6-8M4 5h4M16 5h4"/>',
  ingr: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  casa: '<path d="M3 11 12 3.5 21 11v9.5h-6v-6H9v6H3z" fill="currentColor" stroke="none"/>',
  power: '<path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0"/>',
  mano: '<path d="M8 11V5.5a1.5 1.5 0 0 1 3 0V10M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.5L8 14"/><path d="M4 4l16 16"/>',
  lucchetto: '<rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" stroke="none"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  avviso: '<path d="M12 3 2 20h20z" fill="currentColor" stroke="none"/><path d="M12 9.5v5M12 17v.4" stroke="#3A0A16" stroke-width="2.2"/>',
  fulmine: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z" fill="currentColor" stroke="none"/>',
  ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/>',
  router: '<rect x="3" y="12" width="18" height="7" rx="2"/><path d="M7 15.5h.01M10 15.5h.01M8 12 6 6M16 12l2-6"/>',
  tel: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M8 20.5h8"/>',
  presa: '<rect x="5" y="4" width="14" height="16" rx="3"/><path d="M10 9v3M14 9v3M12 15.5v.5"/>',
  stampante: '<path d="M7 9V3.5h10V9M7 17H4.5v-8h15v8H17"/><rect x="7" y="14" width="10" height="6.5"/>',
  domanda: '<path d="M9.3 9.2a2.8 2.8 0 1 1 3.8 2.6c-.7.3-1.1.9-1.1 1.6v.6M12 17v.3"/>',
  occhio: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>',
  campana: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" fill="currentColor" stroke="none"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  cuffie: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="1.5" fill="currentColor"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5" fill="currentColor"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
  cassa: '<rect x="6" y="3" width="12" height="18" rx="2.5"/><circle cx="12" cy="14" r="3"/><path d="M12 7.5v.1"/>',
  tag: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/>',
  persone: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  lente: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  freccia: '<path d="m9 6 6 6-6 6"/>',
  scambia: '<path d="M7 4 3.5 7.5 7 11M3.5 7.5h13M17 13l3.5 3.5L17 20M20.5 16.5h-13"/>'
 };
 const ico = (k, s = 16, w = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
 const MELA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.9-4.1zM14 5.1c.7-.9 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>';

 // icona «lucida» quadrata, come IconaLucida nell'app
 const TINTE = {rosso: ['#FFC2B8', '#FF7775'], blu: ['#FFD9D0', '#FFA095'], rosa: ['#FFC6C8', '#FF7F8C'], arancio: ['#FFE3BC', '#FFBF72'], verde: ['#C2F6DC', '#65DDA6'], grigio: ['#F3DDDC', '#C9A3A6']};
 const lucida = (k, t = 'rosso', s = 30) => `<span class="ta-luc" style="width:${s}px;height:${s}px;color:${TINTE[t][1]};background:linear-gradient(160deg,${TINTE[t][0]}33,${TINTE[t][1]}22)">${ico(k, Math.round(s * .52))}</span>`;
 // pallino d'esito
 const esito = e => e === 'ok' ? `<span class="ta-es ok">${ico('ok', 13, 2.6)}</span>` : e === 'no' ? `<span class="ta-es no">${ico('x', 12, 2.6)}</span>` : `<span class="ta-es am">!</span>`;
 const inter = (on = true) => `<span class="ta-int${on ? ' on' : ''}"><i></i></span>`;

 // scudo in rilievo, come Scudo3D
 const SCUDO = (l, casa = true, id = 'g') => `<svg viewBox="0 0 120 136" width="${l}" height="${Math.round(l * 136 / 120)}">
  <defs><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9C92"/><stop offset=".45" stop-color="#F7605F"/><stop offset=".8" stop-color="#C93345"/><stop offset="1" stop-color="#861A30"/></linearGradient>
  <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0EA"/><stop offset=".35" stop-color="#F7A79F"/><stop offset=".6" stop-color="#B34A55"/><stop offset=".8" stop-color="#FFCFC5"/><stop offset="1" stop-color="#A03A48"/></linearGradient>
  <radialGradient id="${id}l" cx=".35" cy=".25" r=".6"><stop offset="0" stop-color="#FFB59C" stop-opacity=".9"/><stop offset="1" stop-color="#FFB59C" stop-opacity="0"/></radialGradient></defs>
  <path d="M60 6 14 20c-3 1-5 3.6-5 6.8V62c0 33 22 56 51 68 29-12 51-35 51-68V26.8c0-3.2-2-5.8-5-6.8z" fill="#4A0C1A" transform="translate(0 4)"/>
  <path d="M60 6 14 20c-3 1-5 3.6-5 6.8V62c0 33 22 56 51 68 29-12 51-35 51-68V26.8c0-3.2-2-5.8-5-6.8z" fill="url(#${id}c)" stroke="url(#${id}b)" stroke-width="4.5"/>
  <path d="M60 16 22 27.5V62c0 26 16 45 38 55" fill="url(#${id}l)"/>
  <path d="M24 28c10-4 22-8 36-12" stroke="#FFE9E2" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" fill="none"/>
  ${casa ? '<g transform="translate(60 66)"><path d="M-27 2 0-21 27 2" fill="none" stroke="#FFF5F2" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19 -1V22h38V-1L0-16z" fill="#FFF5F2"/><rect x="-6" y="7" width="12" height="15" rx="1.5" fill="#D9454F"/><rect x="11" y="-18" width="6" height="11" fill="#FFF5F2"/></g>'
         : '<path d="M44 66l11 11 22-24" fill="none" stroke="#FFF5F2" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'}
 </svg>`;

 // ---------- barra del Mac e finestra di Talos ----------
 const menu = `<div class="ta-menu"><span>${MELA}</span><b>Talos</b><span>Modifica</span><span>Finestra</span>
  <em><i class="ta-scudino">${ico('scudo', 15)}</i><span>dom 27 dic 19:34</span></em></div>`;
 const VOCI = [['scudo', 'Protezione'], ['wifi', 'Wi‑Fi'], ['mac', 'Il tuo Mac'], ['bt', 'Bluetooth'], ['cam', 'Telecamere'], ['globo', 'Paesi'],
  ['rete', 'Rete privata'], ['provetta', 'Test perdite'], ['split', 'Split tunneling'], ['ingr', 'Impostazioni']];
 const lato = on => `<aside class="ta-lato">
  <div class="ta-marca">${SCUDO(24, true, 'm' + VOCI.findIndex(v => v[1] === on))}<b>TALOS</b><span class="ta-lin">IT</span></div>
  <div class="ta-nav">${VOCI.map(([k, t]) => `<span class="${t === on ? 'on' : ''}">${ico(k, 17)}<em>${t}</em></span>`).join('')}</div>
  <div class="ta-forn"><span class="ta-p">P</span><div><b>Proton</b><small>10 paesi</small></div><span class="ta-sc">${ico('scambia', 15)}</span></div>
 </aside>`;
 const fin = (on, corpo, cls = '') => `${menu}<div class="ta-fin">${lato(on)}<main class="ta-corpo ${cls}">${corpo}</main></div>`;
 const titolo = (t, s) => `<div class="ta-tit"><h3>${t}</h3><p>${s}</p></div>`;
 const tit = t => `<div class="ta-titoletto">${t}</div>`;
 const voce = (e, t, s, extra = '') => `<div class="ta-voce">${esito(e)}<div><b>${t}</b><span>${s}</span></div>${extra}</div>`;

 // ---------- 1. Protezione (Il mio Wi‑Fi) ----------
 const t1 = $('s-home');
 if (t1) t1.innerHTML = fin('Protezione', `
  <div class="ta-home">
   <div class="ta-centro">
    <div class="ta-aura"><i class="a1"></i><i class="a2"></i><i class="luna l1"></i><i class="luna l2"></i>${SCUDO(196, true, 'h')}</div>
    <div class="ta-modo"><span class="on">${ico('casa', 14)}Il mio Wi‑Fi</span><span>${ico('globo', 14)}VPN · paese</span></div>
    <h2 class="ta-grande">Protetto <em>in locale</em></h2>
    <p class="ta-sotto">Resti nel tuo paese · sul tuo Wi‑Fi «Lampone»</p>
    <span class="ta-power">${ico('power', 24, 2.4)}<b>Spegni</b></span>
   </div>
   <div class="ta-destra">
    <div class="ta-uscita">${lucida('casa', 'verde', 34)}<div><b>Resti nel tuo paese</b><span>I siti vedono il tuo IP vero: niente paese estero</span></div></div>
    <div class="ta-due">
     <div class="ta-t"><div class="ta-th">${lucida('wifi', 'rosso', 28)}<b>Il tuo Wi‑Fi</b><span class="ta-anello p100">100</span></div><span>Lampone</span><em class="v">✓ controllato ogni 30 s</em><a>Dettagli</a></div>
     <div class="ta-t"><div class="ta-th">${lucida('mano', 'rosa', 28)}<b>Tracker</b></div><span><strong>214</strong> bloccati oggi</span><a>Vedi elenco ›</a></div>
     <div class="ta-t"><div class="ta-th">${lucida('lucchetto', 'blu', 28)}<b>DNS cifrati</b></div><span>Il locale non vede i siti</span><em class="v">✓ Quad9 (Svizzera)</em></div>
     <div class="ta-t"><div class="ta-th">${lucida('avviso', 'rosso', 28)}<b>Siti truffa</b></div><span>Phishing e malware</span><em class="v">✓ bloccati</em></div>
    </div>
    <div class="ta-riga">${lucida('fulmine', 'rosso', 30)}<div><b>Se il Wi‑Fi è pericoloso</b><span>Passa da solo alla VPN</span></div>${inter()}</div>
    <div class="ta-cosa">Cosa NON fa lo scudo locale</div>
    <div class="ta-riga alta">${lucida('globo', 'grigio', 30)}<div><b>Non cifra tutto il traffico</b><span>Il locale vede a quali server ti colleghi (non cosa scrivi: l'HTTPS resta cifrato). Per nasconderlo del tutto usa «VPN · paese».</span></div></div>
   </div>
  </div>`);

 // ---------- 2. Wi‑Fi di casa, con la scheda di un dispositivo ----------
 const disp = (k, t, s, quando, on, sco) => `<div class="ta-disp">${sco ? `<span class="ta-dico q">${ico('domanda', 16, 2.4)}</span>` : `<span class="ta-dico">${ico(k, 17)}</span>`}<div><b>${t}</b><span>${s}</span></div><em><i class="${on ? 'on' : ''}"></i>${quando}</em><span class="ta-i">${ico('info', 17, 1.6)}</span></div>`;
 const t2 = $('s-wifi');
 if (t2) t2.innerHTML = fin('Wi‑Fi', `
  <div class="ta-col">
   ${titolo('Wi‑Fi', 'Talos controlla ogni rete nuova prima di fidarsi.')}
   <div class="ta-pt">${'<span class="ta-anello grande p100">100</span>'}<div><h4>Rete sicura</h4><span>«Lampone» · WPA2 · di casa</span><div class="ta-btn"><i>Ricontrolla</i><i>Segna come… ⌄</i></div></div></div>
   <div class="ta-riga">${esito('ok')}<div><b>Nessun segno di attacco</b><span>Password · Router · DNS · HTTPS: tutto regolare</span></div></div>
   ${tit('PAGELLA DEL ROUTER')}
   <div class="ta-pag">
    <div class="ta-voto"><span>B</span><div><b>Buono, si può migliorare</b><small>Talos guarda solo quello che il router «annuncia»: non entra nel router.</small></div></div>
    ${voce('ok', 'Cifratura AES', 'Il traffico tra Mac e router è cifrato bene')}
    ${voce('am', 'WPA3 non attivo', 'Se il router lo permette, attivalo: è più difficile da forzare')}
    ${voce('ok', 'WPS spento', 'Nessuna scorciatoia per entrare senza password')}
    ${voce('ok', 'Il nome non rivela chi sei', 'Né il tuo nome né la marca del router')}
    ${voce('ok', 'Connessione stabile', 'Nessuna caduta strana nelle ultime 24 ore')}
   </div>
  </div>
  <div class="ta-col stretta">
   <div class="ta-tl">${tit('ADESSO SULLA RETE')}<small>4 dispositivi</small></div>
   <div class="ta-nuovo"><b>${ico('avviso', 15)}Nuovo dispositivo collegato</b><span>«Dispositivo privato» è entrato alle 18:42. Lo conosci?</span><div class="ta-btn"><i>È mio</i><i>Non lo conosco</i></div></div>
   <div class="ta-lista">
    ${disp('router', 'Router', 'Router · 192.168.1.1', 'adesso', 1)}
    ${disp('mac', 'Questo Mac', 'Indirizzo privato · 192.168.1.20', 'adesso', 1)}
    ${disp('tel', 'Dispositivo privato', 'Telefono o tablet · 192.168.1.23', 'adesso', 1)}
    ${disp('tv', 'Televisore', 'Salotto · 192.168.1.40', 'adesso', 1)}
   </div>
   <div class="ta-tl">${tit('NON CI SONO ORA')}<small>ultimi 60 giorni</small></div>
   <div class="ta-lista">
    ${disp('tel', 'Dispositivo privato', 'Telefono o tablet · 192.168.1.31', 'oggi', 0)}
    ${disp('presa', 'Presa smart', 'Oggetto «smart» · 192.168.1.52', 'ieri', 0)}
    ${disp('', 'Dispositivo sconosciuto', '192.168.1.61', 'da 4 giorni', 0, 1)}
   </div>
  </div>
  <div class="ta-pop">
   <div class="ta-poph"><i></i>Dispositivo</div>
   <div class="ta-popt"><span class="ta-dico q">${ico('domanda', 17, 2.4)}</span><b>Dispositivo privato</b></div>
   <p>Telefono, tablet o computer recente con indirizzo privato: cambia indirizzo per non farsi seguire, quindi la marca non si vede.</p>
   <dl><dt>Stato</dt><dd class="v">sulla rete · adesso</dd><dt>Per Talos</dt><dd class="a">da confermare</dd><dt>Prima volta</dt><dd>oggi · 18:42</dd><dt>Indirizzo IP</dt><dd>192.168.1.23</dd><dt>Indirizzo MAC</dt><dd>3a:7c:e2:51:0b:9d (privato)</dd></dl>
   <div class="ta-btn larghi"><i>È mio</i><i>Non lo conosco</i></div>
   <div class="ta-btn larghi uno"><i>Blocca dal router</i></div>
  </div>`, 'wifi');

 // ---------- 3. Paesi ----------
 const P = [['nl', 'Paesi Bassi', 'NL#80', 48, 'on'], ['ch', 'Svizzera', 'CH#2', 61], ['pl', 'Polonia', 'PL#5', 68], ['ro', 'Romania', 'RO#30', 65],
  ['ca', 'Canada', 'CA#4', 125], ['mx', 'Messico', 'MX#2', 202], ['jp', 'Giappone', 'JP#12', 319]];
 const BAND = {nl: ['#AE1C28', '#fff', '#21468B'], ch: 'ch', pl: ['#fff', '#DC143C'], ro: 'ro', ca: 'ca', mx: 'mx', jp: 'jp', it: 'it', es: ['#AA151B', '#F1BF00', '#F1BF00', '#AA151B'], fr: 'fr', de: ['#000', '#DD0000', '#FFCE00'], gb: 'gb', pt: 'pt'};
 const band = c => {
  const b = BAND[c];
  if (Array.isArray(b)) return `<span class="ta-band" style="background:linear-gradient(${b.map((x, i) => `${x} ${i * 100 / b.length}% ${(i + 1) * 100 / b.length}%`).join(',')})"></span>`;
  const V = {ro: ['#002B7F', '#FCD116', '#CE1126'], mx: ['#006847', '#fff', '#CE1126'], it: ['#009246', '#fff', '#CE2B37'], fr: ['#0055A4', '#fff', '#EF4135'], ca: ['#D52B1E', '#fff', '#D52B1E'], pt: ['#006600', '#006600', '#FF0000', '#FF0000', '#FF0000']};
  if (V[b]) return `<span class="ta-band" style="background:linear-gradient(90deg,${V[b].map((x, i) => `${x} ${i * 100 / V[b].length}% ${(i + 1) * 100 / V[b].length}%`).join(',')})">${b === 'ca' ? '<i class="ca"></i>' : ''}</span>`;
  if (b === 'ch') return '<span class="ta-band" style="background:#D52B1E"><i class="ch"></i></span>';
  if (b === 'jp') return '<span class="ta-band" style="background:#fff"><i class="jp"></i></span>';
  if (b === 'gb') return '<span class="ta-band" style="background:#012169"><i class="gb"></i></span>';
  return '<span class="ta-band"></span>';
 };
 const t3 = $('s-paesi');
 if (t3) t3.innerHTML = fin('Paesi', `
  <div class="ta-ph">${titolo('Paesi', 'I paesi dei server che aggiungi si accendono: gli altri restano grigi, pronti per Mullvad.')}<div class="ta-btn"><i>Scarica da Proton</i><i class="acc">Aggiungi server</i></div></div>
  <div class="ta-paesi">
   ${P.map(([c, n, s, ms, on]) => `<div class="ta-paese${on ? ' on' : ''}">${band(c)}<div><b>${n}</b><span>${s} · ${ms} ms</span></div>${on ? '<em class="v">● Connesso</em><i class="ta-b acc">Disconnetti</i>' : '<i class="ta-b">Connetti</i>'}<span class="ta-dots">···</span></div>`).join('')}
  </div>
  ${tit('CON MULLVAD')}
  <div class="ta-grigi">${[['it', 'Italia'], ['es', 'Spagna'], ['fr', 'Francia'], ['de', 'Germania'], ['gb', 'Regno Unito'], ['pt', 'Portogallo']].map(([c, n]) => `<div class="ta-grigio">${band(c)}<b>${n}</b><span>Con Mullvad</span></div>`).join('')}</div>`, 'paesi');

 // ---------- 4. Il tuo Mac ----------
 const t4 = $('s-mac');
 if (t4) t4.innerHTML = fin('Il tuo Mac', `
  <div class="ta-col">
   ${titolo('Il tuo Mac', 'Le impostazioni che contano quando sei fuori casa.')}
   <div class="ta-pt"><span class="ta-anello grande am" style="--q:.778"><b>7</b><small>/9</small></span><div><h4>Quasi tutto a posto</h4><span>2 cose da sistemare · controllato ora</span><div class="ta-btn"><i>Controlla di nuovo</i></div></div></div>
   ${tit('DA SISTEMARE')}
   <div class="ta-sist">${esito('am')}<div><b>AirDrop aperto a tutti</b><span>Gli sconosciuti vicini possono mandarti file e vedere il tuo nome</span></div><i class="ta-b">Apri</i></div>
   <div class="ta-sist">${esito('am')}<div><b>Condivisione file accesa</b><span>Fuori casa spegnila: qualcuno può provare a entrare</span></div><i class="ta-b">Apri</i></div>
   <div class="ta-nota">${ico('info', 16)}<span>I pulsanti aprono l'impostazione giusta di macOS. Solo la modalità invisibile la accende Talos.</span></div>
  </div>
  <div class="ta-col stretta">
   ${tit('A POSTO')}
   <div class="ta-elenco">
    ${voce('ok', 'Firewall acceso', 'Le app non possono aprire porte di nascosto')}
    ${voce('ok', 'Modalità invisibile accesa', 'Il Mac non risponde a chi lo cerca sulla rete')}
    ${voce('ok', 'Disco cifrato (FileVault)', 'Se perdi il Mac, i dati restano illeggibili')}
    ${voce('ok', 'Indirizzo Wi‑Fi privato', 'Ogni rete vede un indirizzo diverso')}
    ${voce('ok', 'Gatekeeper e protezione di sistema', 'Solo app controllate, sistema non modificabile')}
    ${voce('ok', 'Nessun proxy nascosto', 'Il traffico non viene deviato')}
    ${voce('ok', 'Nessun certificato aggiunto', 'Nessuno può leggere l\'HTTPS dal Mac')}
   </div>
   ${tit('SCELTE TUE')}
   <div class="ta-elenco">${voce('ok', 'Nessun aggiornamento in attesa', 'Impostazione tua: Talos non la cambia')}</div>
   ${tit('FUORI CASA')}
   <div class="ta-riga">${lucida('campana', 'rosso', 30)}<div><b>Avvisami sulle reti pubbliche</b><span>Se entri in una rete non tua con una condivisione accesa, te lo dico subito.</span></div>${inter()}</div>
  </div>`, 'mac');

 // ---------- 5. Bluetooth ----------
 const t5 = $('s-bt');
 if (t5) t5.innerHTML = fin('Bluetooth', `
  <div class="ta-col">
   ${titolo('Bluetooth', 'Chi è collegato al tuo Mac e chi ti sta vicino.')}
   <div class="ta-btst">${lucida('bt', 'blu', 44)}<div><h4>Bluetooth acceso</h4><span>Sei su «Hotel Aurora» (rete pubblica)</span><p>Fuori casa, se non usi cuffie o tastiera, spegnerlo è la difesa più semplice.</p><div class="ta-btn"><i>Apri Impostazioni Bluetooth</i></div></div></div>
   <div class="ta-allarme">
    <div class="ta-ah">${lucida('tag', 'arancio', 34)}<div><b>Un tracker sembra seguirti</b><span>Un AirTag che non è tuo ti è vicino da 42 minuti, in 2 posti diversi. Se non è di chi è con te, cercalo in borsa, giacca o auto.</span></div></div>
    <div class="ta-btn"><i class="acc">Come trovarlo</i><i>È di chi è con me</i></div>
   </div>
   ${tit('COLLEGATI AL MAC')}
   <div class="ta-elenco">
    <div class="ta-voce">${lucida('cuffie', 'blu', 28)}<div><b>Cuffie</b><span>collegato</span></div></div>
    <div class="ta-voce">${lucida('mouse', 'grigio', 28)}<div><b>Mouse</b><span>collegato</span></div></div>
   </div>
  </div>
  <div class="ta-col stretta">
   ${tit('VICINO A TE')}
   <div class="ta-elenco">
    <div class="ta-voce">${lucida('tag', 'arancio', 28)}<div><b>AirTag · lontano dal proprietario</b><span class="a">Ti segue da 42 min · 2 posti</span></div></div>
    <div class="ta-voce">${lucida('tag', 'grigio', 28)}<div><b>Tile</b><span>Visto ora, solo qui: normale</span></div></div>
    <div class="ta-voce">${lucida('persone', 'grigio', 28)}<div><b>14 altri dispositivi</b><span>Telefoni, cuffie, orologi delle persone intorno</span></div></div>
   </div>
   <p class="ta-pnota">Talos guarda solo i tracker (AirTag, Tile, SmartTag). Li ricorda per 3 ore, solo in memoria: niente su disco, niente su internet.</p>
   ${tit('AVVISI')}
   <div class="ta-elenco">
    <div class="ta-voce"><div><b>Tracker che mi seguono</b><span>Dopo 30 minuti in almeno 2 posti</span></div>${inter()}</div>
    <div class="ta-voce"><div><b>Tastiere e mouse nuovi</b><span>Appena se ne collega uno mai visto</span></div>${inter()}</div>
    <div class="ta-voce"><div><b>Bluetooth acceso fuori casa</b><span>Un consiglio, una volta per rete</span></div>${inter()}</div>
   </div>
  </div>`, 'bt');

 // ---------- 6. Telecamere ----------
 const t6 = $('s-cam');
 if (t6) t6.innerHTML = fin('Telecamere', `
  <div class="ta-col">
   ${titolo('Telecamere nascoste', 'Per hotel e case in affitto: cerca telecamere sulla rete e intorno a te.')}
   <div class="ta-btst">${lucida('cam', 'rosso', 44)}<div><h4>Controllo finito · 1 cosa da guardare</h4><span>«Hotel Aurora» · ora</span><p>Circa 40 secondi: la rete Wi‑Fi in cui sei, i Wi‑Fi vicini e il Bluetooth.</p><div class="ta-btn"><i>Controlla di nuovo</i></div></div></div>
   <div class="ta-allarme rosso">
    <div class="ta-ah">${lucida('cam', 'rosso', 34)}<div><b>Una telecamera è sulla tua stessa rete</b><span>«Camera-3F21» (192.168.8.57) trasmette video: ha aperta la porta che usano le telecamere per lo streaming. Se sei in una stanza privata, cercala.</span></div></div>
    <div class="ta-btn"><i class="acc">Come cercarla</i></div>
   </div>
   <div class="ta-elenco">
    <div class="ta-voce">${lucida('wifi', 'rosso', 28)}<div><b>Rete Wi‑Fi</b><span>38 dispositivi controllati su «Hotel Aurora»</span></div>${esito('am')}</div>
    <div class="ta-voce">${lucida('wifi', 'grigio', 28)}<div><b>Nessun Wi‑Fi da telecamera vicino</b><span>23 reti vicine controllate</span></div>${esito('ok')}</div>
    <div class="ta-voce">${lucida('bt', 'grigio', 28)}<div><b>Nessuna telecamera Bluetooth</b><span>16 dispositivi vicini controllati</span></div>${esito('ok')}</div>
   </div>
  </div>
  <div class="ta-col stretta">
   ${tit('GUARDA ANCHE TU')}
   <div class="ta-guida">
    <div><i>1</i><div><b>Luci spente, fotocamera del telefono</b><span>Gli infrarossi delle telecamere appaiono come puntini viola o bianchi. Usa la fotocamera frontale.</span></div></div>
    <div><i>2</i><div><b>Dove guardare</b><span>Rilevatori di fumo, caricatori USB, sveglie, prese, quadri, peluche, rivolti al letto o alla doccia.</span></div></div>
    <div><i>3</i><div><b>Una torcia sui buchini</b><span>Una lente riflette la luce come un puntino brillante.</span></div></div>
    <div><i>4</i><div><b>Un rilevatore di lenti</b><span>Led rossi che lampeggiano: le lenti nascoste brillano. Trova anche le telecamere spente.</span></div></div>
   </div>
   <p class="ta-pnota">Talos guarda solo la rete in cui sei e i segnali radio pubblici intorno, e prova solo le porte usate per il video. Non salva nulla.</p>
  </div>`, 'cam');

 // ---------- 7. Test perdite (VPN accesa) ----------
 const t7 = $('s-test');
 if (t7) t7.innerHTML = fin('Test perdite', `
  <div class="ta-col">
   ${titolo('Test perdite', 'Parte da solo dopo ogni connessione. Ultimo: oggi 19:31 · tutto a posto.')}
   <div class="ta-uscita vpn">${band('nl')}<div><b>Esci da Paesi Bassi</b><span>I siti ti vedono in Paesi Bassi, non nel tuo paese</span></div><em>NL#80 · 48 ms</em></div>
   <div class="ta-elenco grande">
    ${voce('ok', 'IP nascosto', '3 servizi vedono 203.0.**.**')}
    ${voce('ok', 'DNS dentro la VPN', 'Nessuna richiesta esce dal tunnel')}
    ${voce('ok', 'IPv6 bloccato', 'Nessuna perdita IPv6')}
    ${voce('ok', 'Kill switch provato', 'Fuori dal tunnel internet resta bloccato')}
   </div>
   <div class="ta-btn"><i class="acc">Esegui di nuovo</i></div>
  </div>
  <div class="ta-col stretta">
   ${tit('SE UN TEST NON PASSA')}
   <div class="ta-elenco">${voce('ok', 'Talos ti avvisa e ricollega la VPN', 'Il kill switch tiene fermo internet finché il test non torna verde')}</div>
   ${tit('COSA CONTROLLA')}
   <p class="ta-box">IP: che i siti vedano il server VPN e non il tuo indirizzo. DNS: che le richieste dei nomi dei siti passino nel tunnel. IPv6: che non ci sia una strada che salta la VPN. Kill switch: che senza tunnel internet resti fermo.</p>
   ${tit('SPLIT TUNNELING')}
   <div class="ta-elenco">
    <div class="ta-voce">${lucida('globo', 'blu', 28)}<div><b>banca-esempio.it</b><span>Fuori dalla VPN quando è accesa</span></div></div>
    <div class="ta-voce">${lucida('globo', 'blu', 28)}<div><b>tv-esempio.it</b><span>Fuori dalla VPN quando è accesa</span></div></div>
   </div>
  </div>`, 'test');

 // ---------- 8. Pannello della barra dei menu (VPN accesa) ----------
 const t8 = $('s-pan');
 if (t8) t8.innerHTML = `<div class="ta-menu"><span>${MELA}</span><b>Talos</b><em><i class="ta-scudino on">${ico('scudo', 15)}</i><span>19:34</span></em></div>
  <div class="ta-pan">
   <div class="ta-panh"><div><h4>Protezione: <em>Ottima</em></h4><span>Connesso da 1 h 12 min</span></div>${SCUDO(46, false, 'p')}</div>
   <div class="ta-uscita vpn">${band('nl')}<div><b>Esci da Paesi Bassi</b><span>I siti ti vedono in Paesi Bassi, non nel tuo paese</span></div></div>
   <div class="ta-modo pic"><span>${ico('casa', 13)}Il mio Wi‑Fi</span><span class="on">${ico('globo', 13)}VPN · paese</span></div>
   <div class="ta-due">
    <div class="ta-t"><div class="ta-th">${lucida('globo', 'blu', 24)}<b>Paese VPN</b></div><span>Paesi Bassi</span><a>Cambia</a></div>
    <div class="ta-t"><div class="ta-th">${lucida('wifi', 'rosso', 24)}<b>Il tuo Wi‑Fi</b><strong class="ta-num am">62</strong></div><span>Hotel Aurora</span><em class="v">cifrato dalla VPN</em></div>
    <div class="ta-t"><div class="ta-th">${lucida('occhio', 'blu', 24)}<b>I siti vedono</b></div><span>203.0.**.** (Paesi Bassi)</span><em class="v">✓ Nessuna perdita</em></div>
    <div class="ta-t"><div class="ta-th">${lucida('mano', 'rosa', 24)}<b>Tracker</b></div><span>214 bloccati oggi</span><a>Vedi elenco ›</a></div>
   </div>
   <div class="ta-due int"><div class="ta-ip"><b>Kill switch</b>${inter()}</div><div class="ta-ip"><b>Blocca pubblicità</b>${inter()}</div></div>
   <div class="ta-panf"><span class="ta-q on">${ico('power', 16, 2.4)}</span><b>Apri Talos</b><i>·</i><em>Esci</em><span class="ta-q">${ico('ingr', 16)}</span></div>
  </div>`;
})();
