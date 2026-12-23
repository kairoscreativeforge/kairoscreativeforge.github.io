// Home, «I tuoi file restano tuoi»: ogni promessa va sullo stesso numero di righe in italiano, inglese e spagnolo.
// Per ogni titolo e testo conta le righe che servono nelle tre lingue alla larghezza di adesso (anche col carattere
// un po' più piccolo). La lingua che ne usa di più stringe il carattere; quella che ne usa di meno stringe la colonna,
// così tutte arrivano allo stesso numero.
(() => {
 const LINGUE = ['it', 'en', 'es'];
 const blocchi = [...document.querySelectorAll('.promessa [data-i18n]')];
 const orig = new Map(blocchi.map(b => [b, b.innerHTML])); // italiano, letto prima che lingua.js traduca
 const MIN = .82;
 let timer;

 const righe = el => {
  const r = document.createRange(); r.selectNodeContents(el);
  const soglia = parseFloat(getComputedStyle(el).fontSize) * .5;
  const top = [...r.getClientRects()].filter(x => x.width > 1).map(x => x.top).sort((a, b) => a - b);
  let n = 0, ultimo = -1e9;
  top.forEach(t => { if (t - ultimo > soglia) { n++; ultimo = t; } });
  return n;
 };
 const html = (b, l) => l == 'it' ? orig.get(b) : ((window.TESTI || {})[l] || {})[b.dataset.i18n] ?? orig.get(b);

 const sistema = () => {
  const l = window.LINGUA || 'it';
  blocchi.forEach(b => {
   const p = b.parentElement; if (!p.offsetParent) return;
   const cs = getComputedStyle(p), largo = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
   // copia nascosta della stessa larghezza, per misurare le altre lingue
   const c = b.cloneNode(false);
   c.style.cssText = `display:block;position:absolute;visibility:hidden;left:0;top:0;width:${largo}px`;
   p.appendChild(c);
   const conta = (lg, scala) => {
    c.innerHTML = html(b, lg);
    if (scala != 1) [...c.children].forEach(x => x.style.fontSize = parseFloat(getComputedStyle(x).fontSize) * scala + 'px');
    return [...c.children].map(righe);
   };
   const pieno = LINGUE.map(lg => conta(lg, 1)), stretto = LINGUE.map(lg => conta(lg, MIN));
   c.remove();
   const figli = [...b.children];
   figli.forEach((x, i) => {
    x.style.fontSize = ''; x.style.maxWidth = ''; x.style.display = ''; x.style.marginLeft = ''; x.style.marginRight = '';
    // il numero di righe a cui tutte le lingue possono arrivare
    const meta = Math.max(...stretto.map(s => s[i]), Math.min(...pieno.map(p => p[i])));
    const fs0 = parseFloat(getComputedStyle(x).fontSize);
    // troppe righe: il carattere si stringe un poco
    for (let k = 0; righe(x) > meta && k <= 9; k++) x.style.fontSize = fs0 * (1 - (1 - MIN) * k / 9) + 'px';
    // troppo poche: la colonna si stringe finché il testo va a capo come le altre lingue
    if (righe(x) < meta) {
     x.style.display = 'block'; x.style.marginLeft = x.style.marginRight = 'auto';
     const w0 = largo;
     for (let w = w0; righe(x) < meta && w > w0 * .5; w -= 6) x.style.maxWidth = w + 'px';
    }
   });
  });
 };
 const presto = () => { clearTimeout(timer); timer = setTimeout(sistema, 120); };
 document.addEventListener('lingua', presto);
 addEventListener('resize', presto);
 document.fonts && document.fonts.ready.then(presto);
})();
