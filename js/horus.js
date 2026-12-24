// Horus: conta le visite al sito in forma anonima. Niente cookie, niente localStorage, nessun identificativo.
// Con «Do Not Track» o «Global Privacy Control» attivi non manda niente. Non rallenta mai la pagina né un clic.
(() => {
 // ⇩ l'unico punto da riempire: indirizzo del Worker «horus» e chiave pubblica di Turnstile
 const HORUS_URL = 'https://horus.justeaglesinc.workers.dev';
 const TURNSTILE = '0x4AAAAAAG_soyrUkcOC_Q0G';
 window.HORUS = {url: HORUS_URL, turnstile: TURNSTILE};

 const n = navigator;
 if (!HORUS_URL || n.doNotTrack == '1' || window.doNotTrack == '1' || n.globalPrivacyControl) return;

 let p = location.pathname; if (p.endsWith('/')) p += 'index.html';
 const ua = n.userAgent;
 const disp = /iPhone|iPad|Android|Mobile/i.test(ua) || (/Macintosh/.test(ua) && n.maxTouchPoints > 1) ? 'telefono'
  : /Mac/.test(ua) ? 'mac' : /Win/.test(ua) ? 'windows' : 'altro';

 // testo semplice: così sendBeacon parte senza richieste in più; il Worker legge il JSON dal corpo
 const manda = (via, dati) => {
  try {
   const b = JSON.stringify(dati);
   if (!(n.sendBeacon && n.sendBeacon(HORUS_URL + via, new Blob([b], {type: 'text/plain'}))))
    fetch(HORUS_URL + via, {method: 'POST', body: b, keepalive: true, mode: 'no-cors'}).catch(() => {});
  } catch (e) {}
 };

 // visita
 let da = '';
 try { const h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h != location.hostname) da = h; } catch (e) {}
 manda('/v', {
  p, da, disp,
  utm: new URLSearchParams(location.search).get('utm_source') || '',
  lb: (n.language || '').slice(0, 5),
  ls: window.LINGUA || document.documentElement.lang || '',
  w: Math.round((screen.width || innerWidth) / 10) * 10
 });

 // tempo sul sito, una volta sola quando la pagina si chiude o va in secondo piano
 const t0 = Date.now(); let fatto = false;
 const fine = () => { if (fatto) return; fatto = true; manda('/t', {p, s: Math.round((Date.now() - t0) / 1000), disp}); };
 addEventListener('pagehide', fine);
 document.addEventListener('visibilitychange', () => { if (document.visibilityState == 'hidden') fine(); });

 // clic su link e pulsanti: etichetta fissa (data-horus) o testo, posizione in percentuale della pagina
 document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('a,button,[data-horus]'); if (!el) return;
  const l = (el.dataset.horus || el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const d = document.documentElement, r = v => Math.round(v * 1000) / 10;
  manda('/c', {p, l, x: r(e.pageX / d.scrollWidth), y: r(e.pageY / d.scrollHeight), disp});
  if (/\.dmg($|\?)/.test(el.getAttribute('href') || '')) manda('/d', {p, l, disp});
 }, {capture: true, passive: true});
})();
