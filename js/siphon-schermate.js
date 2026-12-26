// Schermate di Siphon WebDownloader per la pagina app-siphon.html.
// Ridisegnate dalle schermate vere dell'app, con video, titoli e link inventati.
// Le foto dei video sono di Pexels (uso libero), in img/siphon: niente persone né marchi.
(() => {
 const $ = id => document.getElementById(id);

 // ---------- icone (tratto, 24×24) ----------
 const ICO = {
  cartella: '<path d="M3 6.5a1.5 1.5 0 0 1 1.5-1.5h4.6l2 2h8.4A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
  aereo: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  cestino: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  nota: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  pausa: '<path d="M8 5v14M16 5v14" stroke-width="3.2"/>',
  giu: '<path d="M12 4v14M6 12l6 6 6-6"/>',
  link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
  incolla: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/>',
  menu: '<path d="M5 9h14M5 15h14"/>'
 };
 const ico = (k, s = 13) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
 const MELA = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1-2.8-4.1zM14 5.2c.7-.8 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.4z"/></svg>';
 const barra = (nome, voci, ora) => `<div class="si-menu"><span>${MELA}</span><b>${nome}</b>${voci.map(v => `<span>${v}</span>`).join('')}
  <em><i class="si-mini">Si</i><i class="si-mini ka">Ka</i><span>${ora}</span></em></div>`;
 const menu = barra('Siphon WebDownloader', ['Modifica', 'Vista', 'Finestra', 'Aiuto'], 'sab 26 dic 16:07');

 const foto = f => `url(img/${f}.jpg)`;
 const B = {yt: 'YT', ig: 'IG', fb: 'FB', tt: 'TT'};
 const badge = s => `<span class="si-b b-${s}">${B[s]}</span>`;

 // ---------- i video scaricati (titoli inventati) ----------
 const VIDEO = [
  ['siphon/temporale', 'ig', 'Temporale sul lago', 'MP4 · 1080p · 38,2 MB'],
  ['siphon/meduse', 'yt', 'Meduse al buio', 'MP4 · 4K · 412 MB'],
  ['siphon/barche', 'fb', 'Barche a vela nella baia', 'MP4 · 720p · 21,4 MB'],
  ['siphon/pizza', 'tt', 'Pizza nel forno a legna', 'MP4 · 1080p · 44,7 MB'],
  ['siphon/lago', 'ig', 'Lago di montagna', 'MP4 · 720p · 18,9 MB'],
  ['siphon/pioggia', 'yt', 'Città sotto la pioggia', 'MP4 · 1080p · 96,3 MB'],
  ['siphon/sushi', 'ig', 'Sushi fatto in casa', 'MP4 · 720p · 15,1 MB'],
  ['siphon/cascata', 'fb', 'Cascata nella giungla', 'MP4 · 720p · 27,5 MB'],
  ['siphon/vinile', 'tt', 'Vinile anni Settanta', 'MP4 · 1080p · 22,8 MB'],
  ['siphon/vulcano', 'ig', 'Vulcano all\'alba', 'MP4 · 720p · 31,0 MB'],
  ['siphon/deserto', 'yt', 'Strada nel deserto', 'MP4 · 1080p · 128 MB'],
  ['siphon/fuochi', 'ig', 'Fuochi d\'artificio', 'MP4 · 720p · 19,6 MB'],
  ['siphon/bosco', 'fb', 'Bosco d\'autunno', 'MP4 · 720p · 24,3 MB'],
  ['siphon/mongolfiere', 'tt', 'Mongolfiere al tramonto', 'MP3 · 320 kbps · 6,4 MB']
 ];
 const scheda = ([f, s, t, m], su) => `<div class="si-f"><div class="img" style="background-image:${foto(f)}">${badge(s)}</div><b>${t}</b><small>${m}</small>
  <div class="az"><i>${ico('cartella', 12)}</i><i${su ? ' class="su"' : ''}>${ico('aereo', 12)}</i><i>${ico('cestino', 12)}</i></div></div>`;

 // ---------- la coda ----------
 const CODA = [
  ['siphon/aurora', 'Aurora boreale · timelapse', null, 'Scarico il video 62% · 01:12', 62],
  ['siphon/cascata2', 'Cascata ghiacciata', 'In attesa · MP4 · 720p'],
  ['siphon/neve', 'Neve sulle Alpi, ripresa dal drone', 'In attesa · MP4 · 1080p'],
  ['siphon/onde', 'Il suono delle onde', 'In attesa · MP3 · 320 kbps']
 ];
 const coda = (n = 4) => `<div class="si-coda">${CODA.slice(0, n).map(([f, t, st, run, p]) => `<div class="si-q${run ? ' on' : ''}"><div class="img" style="background-image:${foto(f)}"></div>
  <div><b>${t}</b>${run ? `<small class="acc">${run}</small><div class="barra"><i style="width:${p}%"></i></div>` : `<small>${st}</small>`}</div><span class="x">✕</span></div>`).join('')}</div>`;

 // ---------- la colonna di sinistra ----------
 const testa = '<div class="si-testa"><img src="img/siphon-1024.png" alt="">Siphon WebDownloader</div>';
 const nota = '<div class="si-nota">Usa Siphon per i tuoi contenuti, quelli dei clienti o quando hai il permesso di scaricarli.</div>';
 const salva = '<div class="si-salva">Salva in: <b>Scrivania</b> ⌄</div>';
 const lato = () => `<div class="si-lato">${testa}
  <div class="si-link">${badge('yt')}<span class="url">https://www.youtube.com/watch?v=esempio</span><u>Incolla ⌘V</u></div>
  <div class="si-prev"><div class="img" style="background-image:${foto('siphon/aurora')}"><div class="acqua" style="height:62%"></div><span class="dur">3:10</span></div>
   <b>Aurora boreale · timelapse</b><div class="st">Scarico il video 62%<br>01:12</div></div>
  <div class="si-seg"><span class="on">${ico('film')} Video MP4</span><span>${ico('nota')} Audio</span></div>
  <div class="si-chip"><span>Massima · 4K</span><span>1080p</span><span class="on">720p</span></div>
  ${salva}<div class="si-bot piano">${ico('pausa', 12)} Fermati dopo questo</div>${nota}</div>`;

 const finestra = (invia) => `${menu}<div class="si-fin">${lato()}
  <div class="si-main"><span class="si-lingua">IT</span>
   <div class="si-h">Coda <span>1 in corso, 3 in attesa</span></div>${coda()}
   <div class="si-h">Scaricati <span>14</span><em style="margin-right:30px">Svuota…</em></div>
   <div class="si-griglia">${VIDEO.map((v, i) => scheda(v, invia && i === 8)).join('')}</div>
   ${invia ? `<div class="si-invia" style="left:118px;top:300px"><small>INVIA A <em>· con Synapse</em></small><span class="nome">Vinile anni Settanta.mp4</span>
    <div class="si-app su"><img src="img/mini/pandora.png" alt=""><div><b>Pandora</b><span>Nuovo progetto o progetto aperto</span></div></div>
    <div class="si-app"><img src="img/mini/halo.png" alt=""><div><b>Halo</b><span>Converti o comprimi</span></div></div>
    <div class="si-app"><img src="img/mini/theia.png" alt=""><div><b>Theia</b><span>Mettilo sulla lavagna</span></div></div>
    <div class="si-app"><img src="img/mini/kroma.png" alt=""><div><b>Kroma</b><span>Apri la foto</span></div></div><hr>
    <div class="si-app"><i>△</i><div><b>Drive · link</b><span>Carica e copia il link da mandare al cliente</span></div></div><hr>
    <div class="si-app"><i style="color:#E6FBF8">▭</i><div><b>Lascia nel Cassetto</b><span>Resta in Synapse per 7 giorni</span></div></div></div>` : ''}
  </div></div>`;

 // ---------- audio (finestra piccola, solo la colonna delle scelte) ----------
 const audio = () => `<div class="si-fin" style="left:170px;right:170px;top:16px;bottom:16px"><div class="si-lato" style="width:100%;border:0">${testa}
  <div class="si-link">${badge('ig')}<span class="url">https://www.instagram.com/reel/esempio</span><u>Incolla ⌘V</u></div>
  <div class="si-prev" style="flex-direction:row;align-items:flex-start;text-align:left;justify-content:flex-start;padding:12px 0 0;gap:12px">
   <div class="img" style="width:84px;height:150px;background-image:${foto('siphon/onde')}"><span class="dur">0:42</span></div>
   <div style="display:grid;gap:5px;padding-top:4px"><b style="padding:0">Il suono delle onde</b><span class="si-nota" style="text-align:left;font-size:11.5px">verticale 9:16 · fino a 1080p</span><span class="si-nota" style="text-align:left;font-size:11.5px">circa 1,6 MB</span></div></div>
  <div style="flex:1"></div>
  <div class="si-seg"><span>${ico('film')} Video MP4</span><span class="on">${ico('nota')} Audio</span></div>
  <div class="si-chip"><span class="on">320</span><span>256</span><span>192</span><span>128</span><span>WAV</span></div>
  <div class="si-nota" style="margin-bottom:8px">MP3 · massima qualità<br>Vale per tutta la coda</div>
  ${salva}<div class="si-bot pieno">${ico('giu', 13)} Scarica tutti · 3</div>${nota}</div></div>`;

 // ---------- finestra stretta, accanto al browser ----------
 // ---------- pezzi del desktop: finestre, Dock ----------
 const luci = '<span class="de-luci"><i></i><i></i><i></i></span>';
 const dock = `<div class="de-dock">${['kairos', 'pandora', 'kroma', 'theia', 'halo', 'siphon', 'argus', 'synapse'].map(a => `<img src="img/mini/${a}.png" alt="">`).join('')}<hr><span class="de-cestino">${ico('cestino', 22)}</span></div>`;
 const piccola = ([f, s, t, m]) => `<div class="si-f"><div class="img" style="background-image:${foto(f)}">${badge(s)}</div><b>${t}</b><small>${m}</small>
  <div class="az"><i>${ico('cartella', 11)}</i><i>${ico('aereo', 11)}</i><i>${ico('cestino', 11)}</i></div></div>`;

 // ---------- scena 1: il browser e Siphon affiancati ----------
 const browser = () => `${barra('Browser', ['Archivio', 'Modifica', 'Vista', 'Cronologia', 'Finestra'], 'sab 26 dic 16:09')}
  <div class="de-win de-browser" style="left:18px;top:42px;width:742px;bottom:92px">
   <div class="de-tab">${luci}<span class="de-scheda">${badge('ig')} Reel · Fulmine sul mare <em>✕</em></span><span class="de-piu">+</span></div>
   <div class="de-ind"><span>‹</span><span>›</span><span>↻</span><div class="de-url sel">instagram.com/reel/esempio</div></div>
   <div class="de-copiato">${ico('incolla', 12)} Link copiato</div>
   <div class="de-pagina"><div class="de-reel" style="background-image:${foto('siphon/fulmine')}"><b>Fulmine sul mare</b><span>Ripreso in una notte di temporale</span></div>
    <div class="de-azioni"><i>♡</i><small>25 mila</small><i>◯</i><small>943</small><i>➤</i><small>692</small></div></div>
  </div>
  <div class="si-fin" style="left:772px;top:42px;right:18px;bottom:92px">
   <div class="si-lato" style="width:212px;padding:12px 10px 10px"><div class="si-testa" style="font-size:12.5px;gap:7px"><img src="img/siphon-1024.png" alt="" style="width:22px;height:22px">Siphon WebDownloader</div>
    <div class="si-link" style="font-size:11px">${badge('ig')}<span class="url">https://www.instagram.com/reel/esempio</span></div>
    <div class="si-prev"><div class="img" style="width:150px;height:240px;background-image:${foto('siphon/fulmine')}"><div class="acqua" style="height:48%"></div><span class="dur">0:38</span></div>
     <b style="font-size:13px">Fulmine sul mare</b><div class="st">Scarico il video 48%</div></div>
    <div class="si-seg"><span class="on" style="font-size:11px">${ico('film', 11)} Video MP4</span><span style="font-size:11px">${ico('nota', 11)} Audio</span></div>
    <div class="si-chip"><span style="font-size:11px;padding:4px 8px">Massima · 4K</span><span style="font-size:11px;padding:4px 8px" class="on">720p</span></div>
    ${salva}</div>
   <div class="si-main" style="padding:12px 12px"><span class="si-lingua">IT</span>
    <div class="si-h">Coda <span>1 in corso</span></div>
    <div class="si-q on" style="width:auto;margin-bottom:12px"><div class="img" style="background-image:${foto('siphon/fulmine')}"></div><div><b>Fulmine sul mare</b><small class="acc">Scarico il video 48%</small><div class="barra"><i style="width:48%"></i></div></div></div>
    <div class="si-h">Scaricati <span>14</span></div>
    <div class="si-griglia" style="grid-template-columns:repeat(2,minmax(0,1fr))">${VIDEO.slice(0, 4).map(piccola).join('')}</div></div>
  </div>${dock}`;

 // ---------- scena 2: una nota piena di link, Siphon e il Finder ----------
 const LINK = [['yt', 'youtube.com/watch?v=esempio1'], ['ig', 'instagram.com/reel/esempio2'], ['tt', 'tiktok.com/@studio/video/esempio3'], ['fb', 'facebook.com/share/r/esempio4'], ['ig', 'instagram.com/reel/esempio5']];
 const note = () => `${barra('Note', ['Archivio', 'Modifica', 'Formato', 'Vista', 'Finestra'], 'sab 26 dic 16:10')}
  <div class="si-fin" style="left:18px;top:42px;width:356px;bottom:92px;flex-direction:column">
   <div class="si-lato" style="width:100%;border:0;flex:none;padding-bottom:6px">${testa}
    <div class="si-link"><span style="color:rgba(230,251,248,.6)">${ico('link', 13)}</span><span class="vuoto">Incolla un link</span><u>Incolla ⌘V</u></div></div>
   <div class="si-main" style="padding:4px 14px 14px"><span class="si-lingua">IT</span>
    <div class="si-h">Coda <span>1 in corso, 4 in attesa</span></div>
    <div class="de-pila">${[['siphon/aurora', 'Aurora boreale · timelapse', 'Scarico il video 71%', 71], ['siphon/meduse', 'Meduse al buio', 'In attesa · MP4 · 720p'], ['siphon/pizza', 'Pizza nel forno a legna', 'In attesa · MP4 · 720p'], ['siphon/barche', 'Barche a vela nella baia', 'In attesa · MP4 · 720p'], ['siphon/lago', 'Lago di montagna', 'In attesa · MP4 · 720p']]
     .map(([f, t, st, p]) => `<div class="si-q${p ? ' on' : ''}" style="width:auto"><div class="img" style="background-image:${foto(f)}"></div><div><b>${t}</b><small${p ? ' class="acc"' : ''}>${st}</small>${p ? `<div class="barra"><i style="width:${p}%"></i></div>` : ''}</div><span class="x">✕</span></div>`).join('')}</div></div>
  </div>
  <div class="de-win de-note" style="left:386px;top:42px;width:420px;bottom:92px">
   <div class="de-tab">${luci}<b>Link da scaricare</b></div>
   <div class="de-testo"><b>Da scaricare per il montaggio</b><p>Video da mandare al cliente venerdì:</p>
    <div class="de-sel">${LINK.map(([s, u]) => `<p>${badge(s)} https://www.${u}</p>`).join('')}</div>
    <p class="tenue">Selezioni tutto, ⌘C: Siphon li mette in coda tutti.</p></div>
   <div class="de-copiato" style="left:auto;right:16px;top:56px">${ico('incolla', 12)} 5 link copiati</div>
  </div>
  <div class="de-win de-finder" style="left:818px;top:42px;right:18px;bottom:92px">
   <div class="de-tab">${luci}<b>Scrivania</b></div>
   <div class="de-corpo"><div class="de-lato"><small>Preferiti</small>${['Recenti', 'Applicazioni', 'Scrivania', 'Documenti', 'Download'].map(v => `<span${v == 'Scrivania' ? ' class="on"' : ''}>${v}</span>`).join('')}</div>
    <div class="de-file">${VIDEO.slice(0, 9).map(([f, s, t]) => `<span><i style="background-image:${foto(f)}"></i>${t}.mp4</span>`).join('')}</div></div>
  </div>${dock}`;

 if ($('s-finestra')) $('s-finestra').innerHTML = finestra(false);
 if ($('s-invia')) $('s-invia').innerHTML = finestra(true);
 if ($('s-audio')) $('s-audio').innerHTML = audio();
 if ($('s-browser')) $('s-browser').innerHTML = browser();
 if ($('s-note')) $('s-note').innerHTML = note();
})();
