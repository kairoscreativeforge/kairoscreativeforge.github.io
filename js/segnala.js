// Modulo «Segnala un problema»: manda la segnalazione al Worker «horus» (stesso indirizzo del pulsante dentro Kairos).
// L'indirizzo e la chiave di Turnstile stanno in js/horus.js. Senza Turnstile non parte niente.
(() => {
 const $ = id => document.getElementById(id);
 const L = () => ['it', 'en', 'es'].indexOf(window.LINGUA || 'it');
 const T = {
  manca: ['Il modulo si attiva a breve: manca ancora il collegamento.', 'The form will be active soon: the connection is not set up yet.', 'El formulario se activará pronto: aún falta la conexión.'],
  campi: ['Scrivi la tua email, un oggetto e una descrizione.', 'Please add your email, a subject and a description.', 'Escribe tu correo, un asunto y una descripción.'],
  email: ['Controlla l\'email: sembra incompleta.', 'Check your email: it looks incomplete.', 'Revisa tu correo: parece incompleto.'],
  robot: ['Conferma il controllo anti-spam qui sopra.', 'Please complete the anti-spam check above.', 'Completa el control anti-spam de arriba.'],
  invio: ['Invio in corso…', 'Sending…', 'Enviando…'],
  ok: n => [`Inviata ✓ · ti rispondiamo via email${n ? ` · numero #${n}` : ''}`, `Sent ✓ · we'll reply by email${n ? ` · number #${n}` : ''}`, `Enviado ✓ · te respondemos por correo${n ? ` · número #${n}` : ''}`],
  errore: ['Non siamo riusciti a inviarla. Controlla la connessione.', 'We couldn\'t send it. Check your connection.', 'No hemos podido enviarlo. Revisa la conexión.'],
  rifiutata: ['Non inviata: ', 'Not sent: ', 'No enviado: '],
  riprova: ['Riprova', 'Try again', 'Reintentar'],
  grande: ['Questa immagine non si apre: prova con un PNG o un JPG.', 'This image can\'t be opened: try a PNG or JPG.', 'Esta imagen no se abre: prueba con un PNG o un JPG.'],
  vuoto: ['Al massimo 2 MB: la rimpiccioliamo noi prima di inviarla.', 'Up to 2 MB: we shrink it before sending.', 'Hasta 2 MB: la reducimos antes de enviarla.'],
  pronta: kb => [`Pronta · ${kb} KB`, `Ready · ${kb} KB`, `Lista · ${kb} KB`],
 };
 const stato = (tipo, testo, riprova) => {
  const s = $('stato'); s.className = 'stato ' + tipo; s.textContent = testo;
  if (riprova) { const b = document.createElement('button'); b.type = 'button'; b.textContent = T.riprova[L()]; b.onclick = invia; s.appendChild(b); }
 };

 // screenshot: rimpicciolito nel browser (lato lungo 1600 px, JPEG) finché sta sotto i 2 MB
 let foto = '';
 const MAX = 2 * 1024 * 1024;
 $('file').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
   const img = await createImageBitmap(f);
   let lato = 1600, q = .82, url;
   do {
    const k = Math.min(1, lato / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    url = c.toDataURL('image/jpeg', q); lato *= .8; q = Math.max(.6, q - .06);
   } while (url.length * .75 > MAX && lato > 300);
   foto = url;
   $('anteprima').src = url; $('foto').classList.add('piena');
   $('fotoInfo').textContent = T.pronta(Math.round(url.length * .75 / 1024))[L()];
  } catch (err) { foto = ''; $('foto').classList.remove('piena'); $('fotoInfo').textContent = T.grande[L()]; }
 });
 $('togli').addEventListener('click', () => { foto = ''; $('file').value = ''; $('foto').classList.remove('piena'); $('fotoInfo').textContent = T.vuoto[L()]; });

 // anti-spam: Cloudflare Turnstile, caricato solo qui
 let token = '', widget = null;
 const turnstile = () => {
  const H = window.HORUS || {};
  if (!H.turnstile) return;
  const go = () => {
   if (widget != null) window.turnstile.remove(widget);
   widget = window.turnstile.render('#antispam', {sitekey: H.turnstile, theme: 'dark', language: window.LINGUA || 'it',
    callback: t => token = t, 'expired-callback': () => token = '', 'error-callback': () => token = ''});
  };
  if (window.turnstile) return go();
  const s = document.createElement('script');
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; s.onload = go;
  document.head.appendChild(s);
 };

 async function invia(e) {
  if (e && e.preventDefault) e.preventDefault();
  const H = window.HORUS || {}, l = L();
  if (!H.url || !H.turnstile) return stato('errore', T.manca[l]);
  const v = id => $(id).value.trim();
  if (!v('email') || !v('oggetto') || !v('descrizione')) return stato('errore', T.campi[l]);
  if (!$('email').checkValidity()) return stato('errore', T.email[l]);
  if (!token) return stato('errore', T.robot[l]);
  $('invia').disabled = true; stato('attesa', T.invio[l]);
  let r;
  try {
   r = await fetch(H.url + '/segnala?lingua=' + ['it', 'en', 'es'][l], {method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({fonte: 'sito', email: v('email'), nome: v('nome'), app: $('app').value, oggetto: v('oggetto'),
     descrizione: v('descrizione'), screenshot: foto, lingua: window.LINGUA || 'it', turnstile: token})});
   const d = await r.json().catch(() => ({}));
   if (!r.ok) throw new Error(typeof d.errore == 'string' && d.errore ? d.errore : 'errore ' + r.status);
   stato('ok', T.ok(d.numero || d.id || '')[l]);
   $('modulo').querySelectorAll('input,select,textarea').forEach(x => x.disabled = true);
  } catch (err) {
   // Il Worker ha risposto: il suo messaggio. Nessuna risposta (rete, server irraggiungibile): «controlla la connessione».
   $('invia').disabled = false; stato('errore', r ? T.rifiutata[l] + err.message : T.errore[l], true);
   if (widget != null && window.turnstile) { window.turnstile.reset(widget); token = ''; }
  }
 }
 $('modulo').addEventListener('submit', invia);

 addEventListener('DOMContentLoaded', () => {
  const H = window.HORUS || {};
  if (!H.url || !H.turnstile) { $('invia').disabled = true; stato('attesa', T.manca[L()]); }
  turnstile();
 });
 document.addEventListener('lingua', () => {
  const H = window.HORUS || {};
  if (widget != null) turnstile();
  if (!foto) $('fotoInfo').textContent = T.vuoto[L()];
  if ((!H.url || !H.turnstile) && $('stato').classList.contains('attesa')) stato('attesa', T.manca[L()]);
 });
})();

// Menu delle app con l'icona: il <select> nascosto tiene il valore che parte con la segnalazione.
(() => {
 const sel = document.getElementById('app'), box = document.getElementById('scelta'), btn = document.getElementById('sceltaBtn'), lista = document.getElementById('sceltaLista');
 const mondo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>';
 const icona = v => v === 'Sito' ? mondo : `<img src="img/mini/${v.toLowerCase()}.png" alt="">`;
 let attiva = 0;
 const opz = () => [...sel.options];
 function disegna() {
  const o = sel.options[sel.selectedIndex];
  btn.innerHTML = icona(o.value) + '<span></span>'; btn.querySelector('span').textContent = o.textContent;
  lista.innerHTML = '';
  opz().forEach((x, i) => {
   const li = document.createElement('li');
   li.id = 'scelta-' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i === sel.selectedIndex);
   li.innerHTML = icona(x.value) + '<span></span>'; li.querySelector('span').textContent = x.textContent;
   li.addEventListener('mousemove', () => evidenzia(i));
   li.addEventListener('click', () => scegli(i));
   lista.appendChild(li);
  });
  evidenzia(attiva);
 }
 function evidenzia(i) {
  attiva = Math.max(0, Math.min(sel.options.length - 1, i));
  [...lista.children].forEach((li, k) => li.classList.toggle('attiva', k === attiva));
  lista.setAttribute('aria-activedescendant', 'scelta-' + attiva);
  const li = lista.children[attiva]; if (li && box.classList.contains('aperta')) li.scrollIntoView({block: 'nearest'});
 }
 function apri() { box.classList.add('aperta'); btn.setAttribute('aria-expanded', 'true'); evidenzia(sel.selectedIndex); lista.focus(); }
 function chiudi(fuoco) { box.classList.remove('aperta'); btn.setAttribute('aria-expanded', 'false'); if (fuoco) btn.focus(); }
 function scegli(i) { sel.selectedIndex = i; disegna(); chiudi(true); }
 btn.addEventListener('click', () => box.classList.contains('aperta') ? chiudi(true) : apri());
 btn.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); apri(); } });
 lista.addEventListener('keydown', e => {
  const k = e.key;
  if (k === 'ArrowDown') evidenzia(attiva + 1); else if (k === 'ArrowUp') evidenzia(attiva - 1);
  else if (k === 'Home') evidenzia(0); else if (k === 'End') evidenzia(sel.options.length - 1);
  else if (k === 'Enter' || k === ' ') scegli(attiva);
  else if (k === 'Escape' || k === 'Tab') { chiudi(k === 'Escape'); if (k === 'Tab') return; }
  else return;
  e.preventDefault();
 });
 document.addEventListener('click', e => { if (!box.contains(e.target)) chiudi(false); });
 addEventListener('lingua', () => setTimeout(disegna, 0));
 disegna();
})();
