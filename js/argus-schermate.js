// Schermate di Argus ContentPlanner per la pagina app-argus.html.
// Ridisegnate dalle schermate vere dell'app, con account, clienti, persone e messaggi inventati.
// Le foto dei post sono di Pexels (uso libero), in img/argus: niente persone né marchi.
(() => {
 const $ = id => document.getElementById(id);

 // ---------- icone (tratto, 24×24, come quelle di Argus) ----------
 const ICO = {
  piu: '<path d="M12 5v14M5 12h14"/>',
  fulmine: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  fumetto: '<path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.2-3.6A8 8 0 0 1 4 12z"/>',
  giu: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  grafico: '<path d="M4 20h16M7 16v-4M11 16V8M15 16v-6M19 16V5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  orologio: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  cerca: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  luna: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  sole: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
  ingr: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  busta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  storia: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  diretta: '<circle cx="12" cy="12" r="2"/><path d="M8 8a5.5 5.5 0 0 0 0 8M16 8a5.5 5.5 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  persona: '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  etich: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  testo: '<path d="M5 6h14M12 6v13"/>',
  indietro: '<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  clip: '<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.2 17.2a1.7 1.7 0 0 1-2.4-2.4L14.5 7"/>',
  domanda: '<circle cx="12" cy="12" r="8"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.5M12 16.6v.1"/>',
  campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
  clessidra: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  annulla: '<path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-4"/>',
  griglia: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  cestino: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
  cuore: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  aereo: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  segnalibro: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  persone: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  aggiorna: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  freccia: '<path d="m9 6 6 6-6 6"/>',
  pausa: '<path d="M9 5v14M15 5v14"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13v1M15 13v1"/>'
 };
 const ico = (k, s = 15) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
 const MELA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1-2.8-4.1zM14 5.2c.7-.8 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.4z"/></svg>';
 const foto = f => `url(img/argus/${f}.jpg)`;

 // ---------- barra del Mac e barra di Argus ----------
 const menu = `<div class="ar-menu"><span>${MELA}</span><b>Argus</b><span>Archivio</span><span>Modifica</span><span>Vista</span><span>Finestra</span><span>Aiuto</span>
  <em><i class="ar-mini">Ar</i><i class="ar-mini ka">Ka</i><span>dom 27 dic 16:58</span></em></div>`;
 // avatar: iniziali su colori pieni (niente volti)
 const COL = {sl: 'linear-gradient(135deg,#9FD0FF,#4E7FD9)', fv: 'linear-gradient(135deg,#7ED69A,#2E8F5A)', cm: 'linear-gradient(135deg,#F4955F,#C2563A)',
  gr: 'linear-gradient(135deg,#F28CB1,#B14E86)', lf: 'linear-gradient(135deg,#B99CFF,#6E52D9)', bn: 'linear-gradient(135deg,#F2C94C,#C08A1E)', sc: 'linear-gradient(135deg,#7FD3E6,#3A8EA8)'};
 const av = (k, t, s = 30) => `<span class="ar-av" style="width:${s}px;height:${s}px;background:${COL[k]};font-size:${Math.round(s * .36)}px">${t}</span>`;
 const NAV = ['Dashboard', 'Automazioni', 'Conversazioni', 'Calendario', 'Risultati'];
 const top = on => `<div class="ar-top"><div class="ar-marca"><i class="ar-tile">Ar</i><div><b>Argus</b><small>STATISTICS</small></div></div>
  <div class="ar-nav">${NAV.map(n => `<span class="${n === on ? 'on' : ''}">${n}</span>`).join('')}</div>
  <div class="ar-dx"><span class="ar-srv"><span>sempre sveglio · server attivo</span><i class="ar-dot"></i></span>
   <span class="ar-cliente">${av('sl', 'SL', 28)}<span>studio.lumen</span><i class="ar-giu">⌄</i></span>
   <span class="ar-temi"><i class="on">${ico('luna', 14)}</i><i>${ico('sole', 14)}</i><i>${ico('auto', 14)}</i></span>
   <span class="ar-ib">${ico('ingr', 15)}</span></div></div>`;
 const fin = (on, corpo, cls = '') => `${menu}<div class="ar-fin ${cls}">${top(on)}<div class="ar-corpo">${corpo}</div></div>`;

 // ================= 1 · DASHBOARD =================
 const dash = () => fin('Dashboard', `<div class="ar-pad">
  <h1 class="ar-h1">Ciao Marta</h1><div class="ar-sub">domenica 27 dicembre · Studio Lumen | Video e foto</div>
  <div class="ar-q4">
   <div class="ar-q main"><i>${ico('piu', 18)}</i><div><b>Programma un post</b><small>foto, carosello, reel, storia</small></div></div>
   <div class="ar-q"><i>${ico('fulmine', 18)}</i><div><b>Nuova automazione</b><small>da un modello pronto</small></div></div>
   <div class="ar-q"><i>${ico('fumetto', 18)}</i><div><b>Rispondi ai messaggi</b><small>4 persone aspettano</small></div></div>
   <div class="ar-q"><i>${ico('giu', 18)}</i><div><b>PDF per il cliente</b><small>rapporto degli ultimi 30 giorni</small></div></div>
  </div>
  <div class="ar-d3">
   <div class="ar-card"><div class="ar-ch"><i>${ico('grafico')}</i><b>Risultati · 30 giorni</b><a>Apri ›</a></div>
    <div class="ar-num3"><div><span class="ar-lab">Visualizzazioni</span><b>18,4K<em>+32%</em></b></div><div><span class="ar-lab">Nuovi follower</span><b>214<em>+18%</em></b></div><div><span class="ar-lab">Raggiunti · 28 gg</span><b>9,2K<em>+12%</em></b></div></div>
    <svg class="ar-spark" viewBox="0 0 320 70" preserveAspectRatio="none"><defs><linearGradient id="arsp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0FF" stop-opacity=".35"/><stop offset="1" stop-color="#9FD0FF" stop-opacity="0"/></linearGradient></defs>
     <path d="M0 58 L20 52 L40 55 L60 44 L80 48 L100 40 L120 45 L140 34 L160 38 L180 26 L200 33 L220 22 L240 28 L260 14 L280 20 L300 9 L320 12 L320 70 L0 70Z" fill="url(#arsp)"/>
     <path d="M0 58 L20 52 L40 55 L60 44 L80 48 L100 40 L120 45 L140 34 L160 38 L180 26 L200 33 L220 22 L240 28 L260 14 L280 20 L300 9 L320 12" fill="none" stroke="#9FD0FF" stroke-width="2"/></svg>
    <div class="ar-top1"><i style="background-image:${foto('girelle')}"></i><div><b>Girelle alla cannella, la ricetta</b><small>Il reel più visto · guardato in media 31%</small></div></div></div>
   <div class="ar-card"><div class="ar-ch"><i>${ico('fulmine')}</i><b>Automazioni</b><a>Tutte ›</a></div>
    <div class="ar-num3 due"><div><span class="ar-lab">Messaggi · 7 g</span><b>386</b></div><div><span class="ar-lab">Link cliccati</span><b>142</b></div></div>
    <div class="ar-reg"><i class="ar-sw on"></i><div><b>Link in DM dai commenti</b><small>attiva</small></div><em>212</em></div>
    <div class="ar-reg"><i class="ar-sw on"></i><div><b>Contatti dalle storie</b><small>attiva</small></div><em>96</em></div>
    <div class="ar-reg"><i class="ar-sw"></i><div><b>Rispondi a tutti i DM</b><small>in pausa</small></div><em>—</em></div></div>
   <div class="ar-card"><div class="ar-ch"><i>${ico('fumetto')}</i><b>Conversazioni</b><span class="ar-pill">4 da rispondere</span><a>Apri ›</a></div>
    ${[['gr', 'G', 'Giulia Rinaldi', '20 min', 'Grazie! Ma il link vale anche per la ricetta delle girelle?'],
      ['fv', 'F', 'Forno Verde | Pane e dolci', '2 h', 'Ciao! Possiamo spostare il reel di martedì alle 19?'],
      ['lf', 'L', 'Luca Ferri | Fotografia', '1 g', '🤖 Argus: Ecco il link che hai chiesto'],
      ['bn', 'B', 'Bottega Nove | Ceramiche', '3 g', 'Ci piacerebbe una collaborazione per Natale']].map(([k, i, n, t, m]) => `<div class="ar-conv">${av(k, i, 30)}<div><b>${n}</b><span class="ar-t"> · ${t}</span><p>${m}</p></div></div>`).join('')}</div>
  </div>
  <div class="ar-d2">
   <div class="ar-card"><div class="ar-ch"><i>${ico('cal')}</i><b>In programma questa settimana</b><a>Calendario ›</a></div>
    <div class="ar-week">${[['LUN', 21, ['a']], ['MAR', 22, []], ['MER', 23, ['g', 'a']], ['GIO', 24, []], ['VEN', 25, ['v']], ['SAB', 26, []], ['DOM', 27, ['a', 'y']]].map(([g, n, p], i) => `<div class="${i === 6 ? 'oggi' : ''}"><span>${g}</span><b>${n}</b><em>${p.map(c => `<i class="k-${c}"></i>`).join('')}</em></div>`).join('')}</div>
    <div class="ar-up"><i style="background-image:${foto('cappuccino')}"></i><div><span class="ar-chip">Reel</span><span class="ar-chip gr">◷ Programmato</span><b>Il cappuccino perfetto in 30 secondi</b></div><small>dom · 19:00</small></div></div>
   <div class="ar-card"><div class="ar-ch"><i>${ico('orologio')}</i><b>Il tuo pubblico</b></div>
    <span class="ar-lab">Ora migliore per pubblicare</span><div class="ar-big">19:00</div>
    <div class="ar-bars">${[2, 1, 1, 1, 1, 2, 4, 6, 8, 9, 9, 10, 12, 11, 10, 10, 11, 13, 16, 19, 18, 15, 10, 5].map(v => `<span class="${v >= 15 ? 'top' : ''}" style="height:${v / 19 * 100}%"></span>`).join('')}</div>
    <div class="ar-mut">25–34 anni · 68% Italia · 61% donne</div></div>
  </div>
  <div class="ar-drop"><span class="ar-lab">I tuoi clienti</span>
   <div class="it on">${av('sl', 'SL', 26)}<span>studio.lumen</span></div>
   <div class="it">${av('fv', 'FV', 26)}<span>forno.verde</span></div>
   <div class="it">${av('cm', 'CM', 26)}<span>caffe.marea</span></div>
   <div class="it piu"><i>+</i><span>Collega un account</span></div></div>
 </div>`);

 // ================= 2 · LAVAGNA DELLE AUTOMAZIONI =================
 const PAL = [
  ['QUANDO (INIZIO)', 'w', [['fumetto', 'Commento post/reel'], ['busta', 'Messaggio con parola'], ['storia', 'Risposta a una storia'], ['diretta', 'Commento in diretta']]],
  ['SE (CONDIZIONI)', 'i', [['persona', 'Ti segue?'], ['etich', "Ha un'etichetta"], ['orologio', 'Orario / giorno'], ['testo', 'Il testo contiene…']]],
  ['ALLORA (AZIONI)', 't', [['indietro', 'Risposta al commento'], ['busta', 'Messaggio + bottoni'], ['clip', 'File o link'], ['domanda', 'Domanda (es. email)'], ['etich', 'Etichetta'], ['campana', 'Avvisa me']]],
  ['ALTRO', 'o', [['clessidra', 'Aspetta'], ['griglia', 'Test A/B']]]
 ];
 const nodo = (c, x, y, t, b, p, extra = '', sel = '') => `<div class="ar-nodo c-${c} ${sel}" style="left:${x}px;top:${y}px"><div class="nt">${t}</div><div class="nb"><b>${b}</b>${p}${extra}</div><i class="in"></i><i class="out"></i></div>`;
 const lavagna = () => fin('Automazioni', `<div class="ar-lav">
  <div class="ar-pal">${PAL.map(([t, c, v]) => `<div class="ar-palt c-${c}">${t}</div>${v.map(([i, n]) => `<div class="ar-pv c-${c}">${ico(i, 14)}<span>${n}</span></div>`).join('')}`).join('')}
   <div class="ar-pv off c-o"><span>Risposta con Claude · in arrivo</span></div></div>
  <div class="ar-tela">
   <div class="ar-lbar"><span class="ar-btn sm">‹ Automazioni</span><b>Link in DM dai commenti</b><i class="ar-sw on"></i><span class="ar-mut">attiva · 212 invii</span>
    <em><span class="ar-btn">${ico('play', 13)}<span>Prova su di me</span></span><span class="ar-btn ic">${ico('annulla', 14)}</span><span class="ar-btn pieno">Pubblica</span></em></div>
   <svg class="ar-fili" viewBox="0 0 940 640"><g fill="none" stroke="#7E8EA3" stroke-width="1.6">
    <path d="M200 263 C 228 263, 222 161, 250 161"/><path d="M200 263 C 228 263, 222 371, 250 371"/>
    <path d="M450 371 C 478 371, 472 271, 500 271"/><path d="M450 371 C 478 371, 472 481, 500 481"/></g>
    <g font-size="11" font-weight="700" font-family="-apple-system,sans-serif"><text x="462" y="345" fill="#7ED69A">sì</text><text x="460" y="408" fill="#FF8F8F">no</text></g></svg>
   ${nodo('w', 0, 214, 'QUANDO', 'Commento su un post', '<p>Parola: <b>LINK, RICETTA</b><br>Su qualsiasi post o reel</p>', '', 'sel')}
   ${nodo('t', 250, 112, 'ALLORA', 'Risposta al commento', '<p>«Te l\'ho mandato in privato 📩»<br>3 varianti a caso</p>')}
   ${nodo('i', 250, 322, 'SE', 'Ti segue?', '<p>Ramo «sì» o «no»</p>')}
   ${nodo('t', 500, 222, 'ALLORA', 'Messaggio privato', '<p>Ciao {nome}! 👋 Ecco la ricetta che hai chiesto</p>', '<span class="ar-chipn">' + ico('link', 11) + '<span>Apri la ricetta</span></span>')}
   ${nodo('t', 500, 432, 'ALLORA', 'Messaggio privato', '<p>Seguici e rispondi FATTO: ti mando subito la ricetta 🎁</p>')}
   <div class="ar-zoom"><span>${ico('griglia', 13)}</span><span>mappa</span><span>−</span><b>92%</b><span>+</span></div>
  </div>
  <div class="ar-insp"><div class="ar-ih">${ico('fumetto', 15)}<b>Commento su un post</b><em>${ico('cestino', 14)}${ico('x', 14)}</em></div>
   <span class="ar-flab">Su quale post</span><div class="ar-inp">Qualsiasi post o reel<i>⌄</i></div>
   <span class="ar-flab">Con la parola</span><div class="ar-inp">LINK, RICETTA</div>
   <p class="ar-hint">Separa le varianti con la virgola. Maiuscole e accenti non contano. Vuoto = tutto.</p></div>
 </div>`, 'lav');

 // ================= 3 · MODELLI =================
 const MOD = [
  ['fumetto', 'Più follower dai commenti', 'Il premio arriva solo a chi ti segue'], ['etich', 'Link prodotti affiliati', 'Scheda prodotto con foto e link'],
  ['fumetto', 'Rispondi al commento in DM', 'Manda i tuoi prodotti in privato'], ['busta', 'Link automatici in DM', 'Basta «link in bio»'],
  ['fumetto', 'Vendi dai commenti dei reel', 'Il reel fa parlare? Entra nei loro DM'], ['fumetto', 'Da Instagram a WhatsApp', 'Porta i follower su WhatsApp'],
  ['fumetto', 'Commenti → iscrizioni', '«Commenta per partecipare» = «Sei iscritto»'], ['domanda', 'Quiz per qualificare', 'Domande, etichette e il messaggio giusto'],
  ['busta', 'Lancio di un corso', 'Accesso in anteprima a chi scrive'], ['diretta', 'DM durante la diretta', 'Link e contatti mentre sei in live'],
  ['domanda', 'Lista SMS', 'Numeri di telefono dai follower', 'SERVIZIO ESTERNO'], ['storia', 'FAQ dalle storie', 'Risposte veloci alle domande'],
  ['storia', 'Collaborazioni dalle storie', 'Risposte pronte a chi propone collab'], ['persona', 'Prima segui, poi omaggio', 'Premia i fan, non i curiosi'],
  ['domanda', 'Lista email', 'Raccogli email con un omaggio'], ['fulmine', 'Giveaway', "Fai crescere l'account con un concorso"],
  ['play', 'Iscritti YouTube', 'Porta il pubblico IG su YouTube'], ['clessidra', 'Promemoria dopo 23 ore', 'Se non ha cliccato, glielo ricorda']
 ];
 const tpl = ([i, b, p, tag], cls = '') => `<div class="ar-tpl ${cls}">${tag ? `<span class="tag">${tag}</span>` : ''}<i>${ico(i, 15)}</i><b>${b}</b><p>${p}</p></div>`;
 const modelli = () => fin('Automazioni', `<div class="ar-mod">
  <div class="ar-filtri"><span class="on">Tutti i modelli</span><small>PER OBIETTIVO</small><span>Più follower</span><span>Coinvolgi il pubblico</span><span>Porta traffico</span><span>Vendi</span>
   <small>PER INIZIO</small><span>Commento post o reel</span><span>Messaggio diretto</span><span>Risposta a una storia</span><span>Commento in diretta</span></div>
  <div class="ar-modc"><div class="ar-mbar"><div class="ar-cerca">${ico('cerca', 15)}<span>Cerca un modello</span></div><em><span class="ar-mut2">Le mie regole</span><span class="ar-btn pieno">${ico('piu', 13)}<span>Parti da zero</span></span></em></div>
   <h4>Più usati</h4><div class="ar-tg">${tpl(['fumetto', 'Link in DM dai commenti', 'Chi commenta una parola riceve il link in privato', 'POPOLARE'])}${tpl(['storia', 'Contatti dalle storie', 'Offerte a tempo nelle storie che diventano contatti'])}${tpl(['busta', 'Rispondi a tutti i DM', 'Risposte automatiche personalizzate'])}</div>
   <h4>Tutti i modelli</h4><div class="ar-tg">${MOD.map(m => tpl(m)).join('')}</div></div>
 </div>`);

 // ================= 4 · CONVERSAZIONI =================
 const CHAT = [['gr', 'G', 'Giulia Rinaldi', '20 min', 'Grazie! Ma il link vale anche…', 1], ['fv', 'F', 'Forno Verde | Pane e…', '2 h', 'Ciao! Possiamo spostare il…'],
  ['lf', 'L', 'Luca Ferri | Fotografia', '1 g', '🤖 Argus: Ecco il link che…'], ['bn', 'B', 'Bottega Nove | Ceram…', '3 g', 'Ci piacerebbe una collabor…'],
  ['sc', 'S', 'Sara Conti', '5 g', 'Allegato'], ['cm', 'C', 'Caffè Marea', '12 dic', 'Tu: Perfetto, ci sentiamo lunedì'], ['sl', 'M', 'Matteo Riva', '9 dic', 'Allegato']];
 const conversazioni = () => fin('Conversazioni', `<div class="ar-chat">
  <div class="ar-cl"><div class="ar-cerca">${ico('cerca', 15)}<span>Cerca</span></div>
   <div class="ar-pills"><span class="on">Tutte</span><span>Da rispondere</span><span>Automatiche</span></div>
   ${CHAT.map(([k, i, n, t, m, on]) => `<div class="ar-ci ${on ? 'on' : ''}">${av(k, i, 44)}<div><b>${n}</b><p>${m}</p></div><small>${t}</small></div>`).join('')}</div>
  <div class="ar-cm"><div class="ar-chd">${av('gr', 'G', 40)}<div><b>Giulia Rinaldi</b><span>@giulia.cucina</span></div>
   <em><span class="ar-chip gr">⏱ Finestra 24 h: 23 h 40 min</span><span class="ar-chip ve">${ico('robot', 13)}<span>Automatico attivo</span></span></em></div>
   <div class="ar-msgs">
    <div class="ar-data">oggi · 16:31</div>
    <div class="ar-mr in">${av('gr', 'G', 26)}<span class="ar-msg">Ha commentato il tuo reel: «RICETTA»</span></div>
    <div class="ar-mr out"><span class="ar-msg">Ciao Giulia! 👋 Ecco la ricetta che hai chiesto<span class="ar-mchip">${ico('link', 11)}<span>Apri la ricetta</span></span></span></div>
    <div class="ar-by">🤖 Argus · regola «Link in DM dai commenti»</div>
    <div class="ar-mr in">${av('gr', 'G', 26)}<span class="ar-msg">Grazie! Ma il link vale anche per la ricetta delle girelle?</span></div>
    <div class="ar-mr out"><span class="ar-msg">Certo! Le trovi nella stessa pagina, in fondo 🥐</span></div>
    <div class="ar-by">Inviato da te · 16:52</div>
   </div>
   <div class="ar-scrivi"><span class="ar-inp2">Scrivi un messaggio… (Argus si mette in pausa in questa chat)</span><span class="ar-btn">${ico('fulmine', 13)}<span>Risposte rapide</span></span><b>Invia</b></div>
   <div class="ar-rapide"><span class="ar-lab">Risposte rapide</span><div><b>Orari</b><span>Siamo aperti dal martedì alla domenica, 7–19.</span></div><div class="su"><b>Ricetta</b><span>La ricetta completa è nel link in bio 🥐</span></div><div><b>Collaborazioni</b><span>Scrivici a info@esempio.it e ti rispondiamo.</span></div></div>
  </div>
 </div>`);

 // ================= 5 · PROGRAMMA UN POST =================
 const post = () => `${menu}<div class="ar-fin"><div class="ar-top"><div class="ar-marca"><i class="ar-tile">Ar</i><div><b>Programma un post</b><small>STATISTICS</small></div></div>
   <div class="ar-passi"><span class="fatto">${ico('ok', 12)}</span><span>Reel / Video · IG + FB</span><i></i><span class="n on">2</span><b>Contenuto e dettagli</b><i></i><span class="n">3</span><span>Controlla e programma</span></div>
   <div class="ar-dx"><span class="ar-cliente">${av('fv', 'FV', 28)}<span>forno.verde</span></span><span class="ar-ib">${ico('x', 14)}</span></div></div>
  <div class="ar-corpo"><div class="ar-post">
   <div class="ar-pcol">
    <div class="ar-card pc"><div class="ar-ph">${ico('video', 15)}<b>Reel / Video</b><em>9:16</em></div>
     <div class="ar-file"><i style="background-image:${foto('girelle')}"></i><div><b>girelle-cannella.mov</b><span>0:38 · 9:16 · 84 MB · va bene per Instagram e Facebook</span></div><span class="ar-btn sm">Cambia</span></div></div>
    <div class="ar-card pc"><div class="ar-ph">${ico('testo', 15)}<b>Descrizione</b><em>182 / 2200 · 3/30 # · 1/20 @</em></div>
     <div class="ar-pills sm"><span class="on">Uguale per tutti</span><span>Diversa per ognuno</span></div>
     <div class="ar-area">Girelle alla cannella appena sfornate 🥐✨<br>Commenta <b>RICETTA</b> e ti mando la ricetta in privato!<br><br>Le trovi in forno da martedì a domenica. Foto di @studio.lumen<br><span class="ar-hash">#colazione #fornoartigianale #girelle</span></div>
     <div class="ar-strum"><span class="ar-btn sm">☺ Emoji</span><span class="ar-btn sm"># Hashtag</span><span class="ar-btn sm">@ Menziona</span></div></div>
    <div class="ar-pdue"><div class="ar-card pc"><div class="ar-ph">${ico('persone', 15)}<b>Collaboratori</b><em>fino a 3 · solo Instagram</em></div><div class="ar-tag">${av('sl', 'SL', 22)}<span>@studio.lumen</span><small>✓ trovato</small></div></div>
     <div class="ar-card pc"><div class="ar-ph">${ico('etich', 15)}<b>Tagga persone</b><em>solo Instagram</em></div><div class="ar-tag">${av('cm', 'CM', 22)}<span>@caffe.marea</span><small>✓ trovato</small></div></div></div>
    <div class="ar-card pc"><div class="ar-ph">${ico('cal', 15)}<b>Quando</b></div>
     <div class="ar-quando"><span class="ar-inp">30/12/2026</span><span class="ar-inp">19:00</span><span class="ar-chip ve">★ ora migliore 19:00</span><span class="ar-mut">mercoledì 30 dicembre</span></div>
     <div class="ar-inp sel">${ico('fulmine', 13)}<span>Link in DM dai commenti</span><i>⌄</i></div></div>
   </div>
   <div class="ar-anteprima"><div class="ar-pills sm cen"><span class="on">Reel Instagram</span><span>Reel Facebook</span><span>Nel feed</span></div>
    <div class="ar-tel"><div class="ar-schermo" style="background-image:${foto('girelle')}"><b class="ar-tt">Reel</b>
     <div class="ar-azr">${ico('cuore', 22)}<small>—</small>${ico('fumetto', 21)}<small>—</small>${ico('aereo', 20)}${ico('segnalibro', 20)}</div>
     <div class="ar-cap"><div>${av('fv', 'FV', 22)}<b>forno.verde</b><span class="ar-segui">Segui</span></div><p>Girelle alla cannella appena sfornate 🥐✨ Commenta RICETTA e ti mando…</p><small>♫ forno.verde · Audio originale</small></div></div></div>
    <div class="ar-mut cen">Anteprima dal vivo: cambia mentre scrivi.</div></div>
  </div>
  <div class="ar-pfondo"><span class="ar-btn">‹ Indietro</span><em><span class="ar-btn">Salva bozza</span><span class="ar-btn pieno">Continua ›</span></em></div></div></div>`;

 // ================= 6 · CALENDARIO =================
 const EV = {
  1: [['a', '✓', 'Reel · 19:00']], 3: [['y', '✓', 'Post · 12:30']], 5: [['g', '✓', 'Carosello · 18:00']], 8: [['a', '✓', 'Reel · 19:00'], ['v', '✓', 'Storia · 9:00']],
  10: [['y', '✓', 'Post · 13:00']], 12: [['g', '✓', 'Carosello · 18:30']], 15: [['a', '✓', 'Reel · 19:00']], 17: [['v', '✓', 'Storia · 8:30']], 18: [['y', '⚠', 'Post · 12:00', 'err']],
  19: [['a', '✓', 'Reel · 19:30']], 21: [['a', '✓', 'Reel · 19:00']], 23: [['g', '✓', 'Carosello · 18:00'], ['a', '✓', 'Reel · 20:00']], 25: [['v', '✓', 'Storia · 10:00']],
  27: [['a', '◷', 'Reel · 19:00'], ['y', '◷', 'Post · 21:00']], 28: [['v', '◷', 'Storia · 9:00']], 29: [['g', '✎', 'Carosello · 18:00', 'bozza']],
  30: [['a', '◷', 'Reel · 19:00'], ['v', '◷', 'Storia · 8:30']], 31: [['y', '◷', 'Post · 17:00']]
 };
 const calendario = () => {
  const celle = [];
  for (let i = 0; i < 35; i++) {
   const d = i === 0 ? 30 : i - 0; const fuori = i === 0 || d > 31; const n = i === 0 ? 30 : (d > 31 ? d - 31 : d);
   const ev = fuori ? [] : (EV[n] || []);
   celle.push(`<div class="${fuori ? 'fuori' : ''} ${!fuori && n === 27 ? 'oggi' : ''}"><span>${n}</span>${ev.map(([c, s, t, x]) => `<em class="ar-ev k-${c} ${x || ''} ${s === '✓' ? 'fatto' : ''}"><b>${s}</b> ${t}</em>`).join('')}</div>`);
  }
  return fin('Calendario', `<div class="ar-pad">
   <div class="ar-calh"><span class="ar-fr">‹</span><h2>Dicembre 2026</h2><span class="ar-fr">›</span>
    <div class="ar-leg"><span><b>◷</b> Programmato</span><span><b>✎</b> Bozza</span><span><b>✓</b> Pubblicato</span><span><b>⚠</b> Errore</span></div>
    <em><span class="ar-btn pieno">${ico('piu', 13)}<span>Programma un post</span></span><span class="ar-pills"><span class="on">Mese</span><span>Settimana</span><span>Elenco</span><span>6 mesi</span></span></em></div>
   <div class="ar-dow">${['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'].map(g => `<span>${g}</span>`).join('')}</div>
   <div class="ar-mese">${celle.join('')}</div>
   <div class="ar-giorno"><div class="ar-gh"><b>domenica 27 dicembre</b><span class="ar-mut">2 contenuti</span><i>${ico('x', 13)}</i></div>
    <div class="ar-gp"><i style="background-image:${foto('cappuccino')}"></i><div><div class="ar-r"><span class="ar-evs k-a">Reel</span><b>19:00</b><span class="ar-chip gr">◷ Programmato</span></div><p>Il cappuccino perfetto in 30 secondi ☕</p><span class="ar-chip">${ico('fulmine', 11)}<span>Link in DM dai commenti</span></span></div></div>
    <div class="ar-gp"><i style="background-image:${foto('tulipani')}"></i><div><div class="ar-r"><span class="ar-evs k-y">Post</span><b>21:00</b><span class="ar-chip gr">◷ Programmato</span></div><p>I fiori della settimana sono arrivati 🌷</p></div></div>
    <span class="ar-btn pieno lg">${ico('piu', 13)}<span>Programma in questo giorno</span></span></div>
  </div>`);
 };

 // ================= 7 · RISULTATI =================
 const REEL = [['girelle', 'Girelle alla cannella, la ricetta', '6.240', '11,8 s', '31%', '18%', '412'],
  ['cappuccino', 'Il cappuccino perfetto in 30 secondi', '4.115', '9,4 s', '42%', '24%', '198'],
  ['pane', 'Una notte in forno con noi', '2.870', '14,2 s', '28%', '29%', '87'],
  ['limoni', 'Torta al limone senza bilancia', '1.932', '8,1 s', '35%', '33%', '64']];
 const risultati = () => fin('Risultati', `<div class="ar-pad">
  <div class="ar-rh"><div><h1 class="ar-h1">Risultati</h1><div class="ar-sub">forno.verde · ultimi 30 giorni · aggiornati 2 h fa</div></div>
   <em><span class="ar-pills"><span>7 giorni</span><span class="on">30 giorni</span><span>90 giorni</span></span><span class="ar-btn ic">${ico('aggiorna', 14)}</span><span class="ar-btn">${ico('giu', 14)}<span>Esporta PDF per il cliente</span></span></em></div>
  <div class="ar-kpi">${[['Visualizzazioni', '18,4K', '+32%'], ['Account raggiunti · 28 gg', '9,2K', '+12%'], ['Interazioni', '2.316', '+21%'], ['Nuovi follower', '214', '+18%'], ['Visite al profilo', '1.087', '+9%'], ['Clic sui link', '142', '−4%', 1]].map(([l, v, d, n]) => `<div class="ar-card"><span class="ar-lab">${l}</span><b>${v}<em class="${n ? 'neg' : ''}">${d}</em></b></div>`).join('')}</div>
  <div class="ar-r2">
   <div class="ar-card"><span class="ar-lab">Visualizzazioni giorno per giorno</span><small class="ar-mut">Passa sopra un giorno per vedere i suoi numeri</small>
    <svg class="ar-graf" viewBox="0 0 600 170" preserveAspectRatio="none"><defs><linearGradient id="argr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0FF" stop-opacity=".32"/><stop offset="1" stop-color="#9FD0FF" stop-opacity="0"/></linearGradient></defs>
     <g stroke="rgba(159,208,255,.08)">${Array.from({length: 30}, (_, i) => `<path d="M${i * 20.7} 0V170"/>`).join('')}</g>
     <path d="M0 140 C 30 130, 40 120, 62 122 S 100 96, 124 100 S 160 112, 186 98 S 220 70, 248 78 S 290 92, 310 74 S 350 40, 372 50 S 410 76, 434 60 S 470 28, 496 34 S 540 52, 560 30 S 590 22, 600 18 V170 H0Z" fill="url(#argr)"/>
     <path d="M0 140 C 30 130, 40 120, 62 122 S 100 96, 124 100 S 160 112, 186 98 S 220 70, 248 78 S 290 92, 310 74 S 350 40, 372 50 S 410 76, 434 60 S 470 28, 496 34 S 540 52, 560 30 S 590 22, 600 18" fill="none" stroke="#9FD0FF" stroke-width="2"/>
     <circle cx="496" cy="34" r="4.5" fill="#9FD0FF"/></svg>
    <div class="ar-tip"><b>19 dic</b><span>1.240 visualizzazioni</span></div>
    <div class="ar-ax"><span>28 nov</span><span>27 dic</span></div></div>
   <div class="ar-card"><span class="ar-lab">Quando è online il tuo pubblico</span>
    <div class="ar-bars alto">${[2, 1, 1, 1, 1, 2, 4, 6, 8, 9, 9, 10, 12, 11, 10, 10, 11, 13, 16, 19, 18, 15, 10, 5].map(v => `<span class="${v >= 15 ? 'top' : ''}" style="height:${v / 19 * 100}%"></span>`).join('')}</div>
    <div class="ar-ax"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div>
    <div class="ar-mut" style="margin-top:12px">Ora migliore: <b class="ar-acc">19:00</b> · usata dal Calendario</div></div>
  </div>
  <div class="ar-r2">
   <div class="ar-card"><div class="ar-th"><span class="ar-lab">I reel · chi li guarda e quanto</span><span class="ar-pills sm"><span class="on">Reel</span><span>Post</span><span>Storie</span></span></div>
    <div class="ar-tab"><div class="h"><span>Reel</span><span>Visual.</span><span>Visione media</span><span>Guardato in media</span><span>Saltato in 3 s</span><span>Salvataggi</span></div>
     ${REEL.map(([f, t, v, m, g, s, sv]) => `<div><span><i style="background-image:${foto(f)}"></i><b>${t}</b></span><span>${v}</span><span>${m}</span><span>${g}</span><span class="${parseInt(s) > 25 ? 'neg' : ''}">${s}</span><span>${sv}</span></div>`).join('')}</div></div>
   <div class="ar-card"><span class="ar-lab">Pubblico</span><span class="ar-pills sm" style="margin:10px 0 12px"><span class="on">Follower</span><span>Chi interagisce</span></span>
    ${[['18–24', 18], ['25–34', 41], ['35–44', 24], ['45–54', 11], ['55+', 6]].map(([e, p]) => `<div class="ar-eta"><span>${e}</span><i><u style="width:${p * 2.2}%"></u></i><b>${p}%</b></div>`).join('')}
    <div class="ar-mut" style="margin-top:10px">61% donne · 68% Italia · prima città Bologna</div></div>
  </div>
  <div class="ar-nota">Meta dà le statistiche con fino a 48 ore di ritardo e le cancella dopo 2 anni: Argus ne salva una copia ogni giorno, così lo storico resta per sempre.</div>
 </div>`);


 // ================= 8 · RETENTION STIMATA (scheda di un reel, finestra piccola) =================
 const ret = () => {
  // curva: nei primi 3 s se ne va il 18%, poi cala piano rispettando la visione media
  const P = [[0, 1], [1, .95], [2, .88], [3, .82], [6, .76], [10, .71], [14, .66], [18, .6], [22, .55], [26, .51], [30, .47], [34, .42], [38, .37]];
  const W = 640, H = 150, x = s => s / 38 * W, y = v => H - v * (H - 12);
  const d = 'M' + P.map(([s, v]) => `${x(s).toFixed(1)} ${y(v).toFixed(1)}`).join(' L');
  return `<div class="ar-fin ar-mini-fin"><div class="ar-pad sm">
   <div class="ar-rt"><span class="ar-btn sm">‹ Risultati</span><i style="background-image:${foto('girelle')}"></i><div><b>Girelle alla cannella, la ricetta</b><span class="ar-mut">Reel · 0:38 · pubblicato il 19 dicembre</span></div></div>
   <div class="ar-kpi sm">${[['Visual.', '6.240'], ['Visione media', '11,8 s'], ['Saltato in 3 s', '18%'], ['Salvataggi', '412']].map(([l, v]) => `<div class="ar-card"><span class="ar-lab">${l}</span><b>${v}</b></div>`).join('')}</div>
   <div class="ar-card"><span class="ar-lab">Retention · stimata</span><div class="ar-mut xs">Calcolata da «saltato in 3 s» e visione media · la linea tratteggiata indica che è una stima</div>
    <div class="ar-retg"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="arrt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0FF" stop-opacity=".28"/><stop offset="1" stop-color="#9FD0FF" stop-opacity="0"/></linearGradient></defs>
     <path d="${d} L${W} ${H} L0 ${H}Z" fill="url(#arrt)"/><path d="${d}" fill="none" stroke="#9FD0FF" stroke-width="2.2" stroke-dasharray="7 5"/>
     <line x1="${x(3)}" y1="0" x2="${x(3)}" y2="${H}" stroke="rgba(159,208,255,.35)" stroke-dasharray="2 3"/><text x="${x(3) + 6}" y="14" fill="#9FD0FF" font-size="11" font-family="-apple-system,sans-serif">3 s</text></svg>
     <span class="ar-calo">Calo · 18% va via nei primi 3 s</span></div>
    <div class="ar-frames">${Array.from({length: 8}, (_, i) => `<i style="background-image:${foto('girelle')};background-position:${i * 14}% ${30 + (i % 3) * 20}%;background-size:${190 + (i % 4) * 25}%"></i>`).join('')}</div>
    <div class="ar-ax"><span>0:00</span><span>0:10</span><span>0:19</span><span>0:29</span><span>0:38</span></div>
    <p class="ar-hint">Instagram non dà la curva vera secondo per secondo: questa è ricostruita dai numeri che dà. Guardato in media: <b>31%</b>.</p></div>
  </div></div>`;
 };
 if ($('s-dash')) $('s-dash').innerHTML = dash();
 if ($('s-lavagna')) $('s-lavagna').innerHTML = lavagna();
 if ($('s-modelli')) $('s-modelli').innerHTML = modelli();
 if ($('s-chat')) $('s-chat').innerHTML = conversazioni();
 if ($('s-post')) $('s-post').innerHTML = post();
 if ($('s-cal')) $('s-cal').innerHTML = calendario();
 if ($('s-ris')) $('s-ris').innerHTML = risultati();
 if ($('s-ret')) $('s-ret').innerHTML = ret();
})();
