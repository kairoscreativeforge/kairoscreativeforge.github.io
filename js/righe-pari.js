// Stesse righe in tutte le lingue.
// Per ogni titolo e paragrafo conta le righe che servono in italiano, inglese e spagnolo alla larghezza di adesso.
// Se la lingua scelta ne usa di più della più corta, il testo prende un po' più di spazio (fin dove il riquadro lo
// permette); se non basta, il carattere si stringe un poco. Così ogni testo sta sullo stesso numero di righe, il minimo.
(() => {
 const SEL = 'h1,h2,h3,h4,p,.didascalia';
 const LINGUE = ['it', 'en', 'es'];
 let timer;

 const righe = el => {
  const r = document.createRange(); r.selectNodeContents(el);
  const soglia = parseFloat(getComputedStyle(el).fontSize) * .5;
  const top = [...r.getClientRects()].filter(x => x.width > 1).map(x => x.top).sort((a, b) => a - b);
  let n = 0, ultimo = -1e9;
  top.forEach(t => { if (t - ultimo > soglia) { n++; ultimo = t; } });
  return n;
 };
 const nodi = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const L = []; let n; while ((n = w.nextNode())) L.push(n); return L; };
 const testo = (t, l) => {
  const T = window.__lingue; const o = (T && T.orig.get(t)) || t.textContent;
  if (l == 'it' || !T) return o;
  const k = o.trim(), m = T.M[l];
  return m && m.has(k) ? o.replace(k, m.get(k)) : o;
 };
 const blocchi = () => [...document.querySelectorAll(SEL)].filter(e =>
  !e.closest('nav,footer,.schermo,.app,script,style') && !e.querySelector(SEL) && e.textContent.trim() && e.offsetParent);
 const pulisci = e => { ['width', 'max-width', 'margin-left', 'margin-right', 'font-size'].forEach(p => e.style.removeProperty(p)); e.querySelectorAll('span,em,b,strong,a').forEach(x => x.style.removeProperty('font-size')); };
 const bordo = a => parseFloat(getComputedStyle(a).borderTopWidth) > 0;
 const griglia = a => a && /grid|flex/.test(getComputedStyle(a).display);
 const interno = a => { const s = getComputedStyle(a); return a.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); };

 // quanto può allargarsi un testo: fino al riquadro che lo contiene (una scheda, una cella o la colonna della pagina)
 const tetto = e => {
  let cap = e.getBoundingClientRect().width, a = e.parentElement;
  while (a && a != document.body) {
   cap = Math.max(cap, interno(a));
   if (bordo(a)) return Math.min(cap, innerWidth - 24);
   if (griglia(a.parentElement) || a.classList.contains('largo')) break;
   a = a.parentElement;
  }
  // un testo libero nella colonna può usare anche un po' del margine della pagina (serve sul telefono)
  return Math.max(Math.min(cap, innerWidth - 24), innerWidth < 700 ? innerWidth - 32 : 0);
 };

 // allarga il testo (e se serve stringe un poco il carattere) finché sta in "meta" righe
 const adatta = (e, meta, w0, cap) => {
  if (righe(e) <= meta) return true;
  const centro = getComputedStyle(e).textAlign == 'center';
  const largo = w => { e.style.maxWidth = 'none'; e.style.width = w + 'px'; if (centro) e.style.marginLeft = e.style.marginRight = `calc((100% - ${w}px) / 2)`; };
  for (let w = Math.ceil(w0) + 8; w < cap; w += 8) { largo(w); if (righe(e) <= meta) return true; }
  largo(cap); if (righe(e) <= meta) return true;
  const pezzi = [e, ...e.querySelectorAll('span,em,b,strong,a')].map(x => [x, parseFloat(getComputedStyle(x).fontSize)]);
  const minimo = /^H[12]$/.test(e.tagName) ? .68 : .79;
  for (let k = .98; k >= minimo; k -= .02) {
   pezzi.forEach(([x, f]) => x.style.fontSize = (f * k) + 'px');
   if (righe(e) <= meta) return true;
  }
  pulisci(e);
  return false;
 };

 const pareggia = () => {
  if (!window.__lingue) return;
  const B = blocchi(); B.forEach(pulisci);
  B.forEach(e => {
   const w0 = e.getBoundingClientRect().width;
   // i paragrafi non diventano più larghi di così, se no si leggono male
   const cap = Math.max(w0, /^H\d$/.test(e.tagName) ? tetto(e) : Math.min(tetto(e), 960));
   const c = e.cloneNode(true);
   Object.assign(c.style, {position: 'absolute', visibility: 'hidden', pointerEvents: 'none', left: '0', top: '0', maxWidth: 'none', margin: '0'});
   e.after(c);
   const a = nodi(e), b = nodi(c);
   // righe di ogni lingua con lo spazio massimo e il carattere più stretto concesso
   const pe = [e, ...e.querySelectorAll('span,em,b,strong,a')], pc = [c, ...c.querySelectorAll('span,em,b,strong,a')];
   const minimo = /^H[12]$/.test(e.tagName) ? .68 : .79;
   const fs = pe.map(x => parseFloat(getComputedStyle(x).fontSize));
   const conta = (w, k) => {
    c.style.width = w + 'px'; pc.forEach((x, i) => x.style.fontSize = fs[i] * k + 'px');
    return LINGUE.map(l => { b.forEach((t, i) => { if (a[i]) t.textContent = testo(a[i], l); }); return righe(c); });
   };
   const qui = Math.min(...conta(w0, 1));
   // prima solo allargando: il numero di righe che tutte le lingue raggiungono con lo spazio massimo
   let meta = Math.max(...conta(cap, 1));
   // se una lingua già ne usa meno, le altre devono arrivarci stringendo un poco il carattere
   if (meta > qui) meta = Math.max(qui, Math.max(...conta(cap, minimo)));
   c.remove();
   adatta(e, meta, w0, cap);
  });
 };
 const presto = () => { clearTimeout(timer); timer = setTimeout(pareggia, 60); };
 document.addEventListener('lingua', presto);
 addEventListener('resize', presto);
 if (document.fonts) document.fonts.ready.then(presto);
})();
