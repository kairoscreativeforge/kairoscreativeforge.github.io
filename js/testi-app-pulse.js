// Traduzioni della pagina di Pulse (fa fede il testo italiano).
// La barra in alto e il piede usano data-i18n (window.TESTI); il resto della pagina, schermate comprese,
// si traduce pezzo per pezzo: ogni testo italiano ha la sua versione [inglese, spagnolo].
// Pulse è in italiano e spagnolo: lo spagnolo delle schermate è quello dell'app, l'inglese è tradotto qui.
window.TESTI = {
 en: {'piede.home': 'Home', 'piede.segnala': 'Report a problem', 'piede.privacy': 'Privacy', 'piede.termini': 'Terms', 'nav.segnala': 'Report a problem', 'nav.requisiti': 'Minimum requirements', 'nav.esterni': 'External services', 'piede.requisiti': 'Minimum requirements', 'piede.servizi': 'External services',
  __titolo: 'Pulse AutoClicker · Kairos Creative Forge',
  __descrizione: 'Pulse AutoClicker: set up mouse clicks and movements once and Pulse repeats them by itself, from the Mac menu bar. It stops with one key.'},
 es: {'piede.home': 'Inicio', 'piede.segnala': 'Informar de un problema', 'piede.privacy': 'Privacidad', 'piede.termini': 'Términos', 'nav.segnala': 'Informar de un problema', 'nav.requisiti': 'Requisitos mínimos', 'nav.esterni': 'Servicios externos', 'piede.requisiti': 'Requisitos mínimos', 'piede.servizi': 'Servicios externos',
  __titolo: 'Pulse AutoClicker · Kairos Creative Forge',
  __descrizione: 'Pulse AutoClicker: configuras una vez los clics y movimientos del ratón y Pulse los repite solo, desde la barra de menús del Mac. Se detiene con una tecla.'}
};

(() => {
 const R = [
 ["← I nove", "← The nine", "← Las nueve"],
 ["Automazioni · 08 / 09", "Automation · 08 / 09", "Automatización · 08 / 09"],
 ["Imposti una volta come muovere il mouse o dove cliccare, e Pulse lo ripete da solo quante volte vuoi. Si apre dalla barra dei menu e si ferma con un tasto.", "Set up once how to move the mouse or where to click, and Pulse repeats it by itself as many times as you like. It opens from the menu bar and stops with one key.", "Configuras una vez cómo mover el ratón o dónde hacer clic, y Pulse lo repite solo las veces que quieras. Se abre desde la barra de menús y se detiene con una tecla."],
 ["Scarica Kairos per Mac", "Download Kairos for Mac", "Descargar Kairos para Mac"],
 ["Guarda come funziona ↓", "See how it works ↓", "Mira cómo funciona ↓"],
 ["Video di presentazione", "Introduction video", "Vídeo de presentación"],
 ["In arrivo", "Coming soon", "Próximamente"],
 ["Sinistra e destra", "Left and right", "Izquierda y derecha"],
 ["Il mouse si muove,", "The mouse moves", "El ratón se mueve"],
 ["da solo.", "by itself.", "solo."],
 ["Scegli Sinistra o Destra e il cursore si sposta da solo, a passi regolari. Decidi quanti passi fa al secondo e di quanti pixel: con il movimento fluido scorre invece di saltare.", "Choose Left or Right and the pointer moves by itself, in steady steps. You set the steps per second and the pixels per step: with smooth movement it glides instead of jumping.", "Elige Izquierda o Derecha y el cursor se mueve solo, a pasos regulares. Decides cuántos pasos por segundo y de cuántos píxeles: con el movimiento suave se desliza en vez de saltar."],
 ["Velocità:", "Speed:", "Velocidad:"],
 ["da 1 a 60 spostamenti al secondo.", "from 1 to 60 moves per second.", "de 1 a 60 movimientos por segundo."],
 ["Intensità:", "Intensity:", "Intensidad:"],
 ["da 1 a 500 pixel a ogni passo.", "from 1 to 500 pixels each step.", "de 1 a 500 píxeles por paso."],
 ["Al bordo dello schermo:", "At the screen's edge:", "En el borde de la pantalla:"],
 ["il cursore riparte dal punto iniziale.", "the pointer goes back to the start.", "el cursor vuelve al punto inicial."],
 ["Timer:", "Timer:", "Temporizador:"],
 ["minuti e secondi, oppure senza limite.", "minutes and seconds, or no limit.", "con o sin límite."],
 ["Archivio", "File", "Archivo"],
 ["Modifica", "Edit", "Edición"],
 ["Vista", "View", "Visualización"],
 ["Vai", "Go", "Ir"],
 ["Finestra", "Window", "Ventana"],
 ["Aiuto", "Help", "Ayuda"],
 ["lun 28 dic 17:59", "Mon 28 Dec 17:59", "lun 28 dic 17:59"],
 ["Pronto · ⌃⌥P per avviare", "Ready · ⌃⌥P to start", "Listo · ⌃⌥P para empezar"],
 ["Sinistra", "Left", "Izquierda"],
 ["Destra", "Right", "Derecha"],
 ["Click", "Click", "Clic"],
 ["Velocità", "Speed", "Velocidad"],
 ["spostamenti al secondo", "moves per second", "movimientos por segundo"],
 ["Intensità", "Intensity", "Intensidad"],
 ["pixel per spostamento", "pixels per move", "píxeles por movimiento"],
 ["Movimento fluido", "Smooth movement", "Movimiento suave"],
 ["≈ 100 px al secondo", "≈ 100 px per second", "≈ 100 px por segundo"],
 ["Timer", "Timer", "Temporizador"],
 ["∞ Illimitato", "∞ Unlimited", "∞ Ilimitado"],
 ["Avvia", "Start", "Iniciar"],
 ["Parti dopo 3 s", "Start after 3 s", "Empezar tras 3 s"],
 ["Esci", "Quit", "Salir"],
 ["Clicca al posto tuo,", "It clicks for you,", "Hace clic por ti,"],
 ["quanto vuoi.", "on repeat.", "cuanto quieras."],
 ["In modalità Click Pulse preme il tasto del mouse dove si trova il cursore, a ritmo costante. Scegli ogni quanto, con quale tasto e quante volte, oppure lascialo andare finché non lo fermi tu.", "In Click mode Pulse presses the mouse button wherever the pointer is, at a steady pace. Choose how often, with which button and how many times, or let it run until you stop it.", "En modo Clic Pulse pulsa el botón del ratón donde está el cursor, a ritmo constante. Elige cada cuánto, con qué botón y cuántas veces, o déjalo hasta que lo detengas."],
 ["Ogni quanto:", "How often:", "Cada cuánto:"],
 ["in millisecondi, secondi o minuti.", "in milliseconds, seconds or minutes.", "en ms, segundos o minutos."],
 ["Tasto:", "Button:", "Botón:"],
 ["sinistro, destro oppure doppio clic.", "left, right or double click.", "izquierdo, derecho o doble clic."],
 ["Numero di click:", "Number of clicks:", "Número de clics:"],
 ["fino a 100.000, o illimitati.", "up to 100,000, or unlimited.", "hasta 100.000, o ilimitados."],
 ["si ferma da solo quando scade il tempo.", "it stops by itself when time is up.", "para solo al acabar el tiempo."],
 ["clic", "click", "clic"],
 ["Click ogni", "Click every", "Clic cada"],
 ["≈ 4 click al secondo", "≈ 4 clicks per second", "≈ 4 clics por segundo"],
 ["Tasto", "Button", "Botón"],
 ["Sinistro", "Left", "Izquierdo"],
 ["Numero di click", "Number of clicks", "Número de clics"],
 ["Mentre lavora", "While it works", "Mientras trabaja"],
 ["Lo fermi", "You stop it", "Lo detienes"],
 ["con un tasto.", "with one key.", "con una tecla."],
 ["Mentre lavora, accanto all'icona nella barra dei menu vedi i click fatti o i pixel percorsi. Per fermarlo premi Esc, oppure Ctrl + Option + P, in qualsiasi momento.", "While it works, next to its icon in the menu bar you see the clicks made or the pixels covered. To stop it press Esc, or Ctrl + Option + P, at any moment.", "Mientras trabaja, junto a su icono en la barra de menús ves los clics hechos o los píxeles recorridos. Para detenerlo pulsa Esc, o Ctrl + Option + P, en cualquier momento."],
 ["Parti dopo 3 s:", "Start after 3 s:", "Empezar tras 3 s:"],
 ["hai il tempo di mettere il mouse dove vuoi.", "time to put the mouse where you want.", "te da tiempo a colocar el ratón."],
 ["Senza aprire il pannello:", "No panel needed:", "Sin abrir el panel:"],
 ["Ctrl + Option + P lo avvia e lo ferma.", "Ctrl + Option + P starts and stops it.", "Ctrl + Option + P lo inicia y lo detiene."],
 ["Esc ferma sempre:", "Esc always stops it:", "Esc siempre lo detiene:"],
 ["anche con il pannello chiuso.", "even with the panel closed.", "incluso con el panel cerrado."],
 ["Le scelte restano:", "Your choices stay:", "Tus ajustes se quedan:"],
 ["la volta dopo ritrovi tutto com'era.", "next time you find everything as it was.", "la próxima vez todo sigue igual."],
 ["128 click · 0:32", "128 clicks · 0:32", "128 clics · 0:32"],
 ["Ferma", "Stop", "Detener"],
 ["E poi", "And then", "Y además"],
 ["Tutto il resto", "Everything else", "Todo lo demás"],
 ["che serve.", "you need.", "que necesitas."],
 ["Nella barra dei menu", "In the menu bar", "En la barra de menús"],
 ["Pulse sta in alto accanto all'orologio: un clic sull'icona e il pannello si apre.", "Pulse sits at the top next to the clock: one click on the icon and the panel opens.", "Pulse está arriba junto al reloj: un clic en el icono y se abre el panel."],
 ["Insieme a Kairos", "Together with Kairos", "Junto a Kairos"],
 ["Con Kairos aperto, Pulse sta nel menu di Kairos e il pannello si apre lì accanto.", "With Kairos open, Pulse sits in the Kairos menu and the panel opens right next to it.", "Con Kairos abierto, Pulse está en el menú de Kairos y el panel se abre justo al lado."],
 ["Il cursore scorre a piccoli passi invece di saltare, come se lo muovessi tu.", "The pointer glides in small steps instead of jumping, as if you were moving it.", "El cursor se desliza a pasos pequeños en vez de saltar, como si lo movieras tú."],
 ["Permesso di Accessibilità", "Accessibility permission", "Permiso de Accesibilidad"],
 ["macOS lo chiede una volta: serve a Pulse per cliccare e muovere il mouse.", "macOS asks for it once: Pulse needs it to click and move the mouse.", "macOS lo pide una vez: Pulse lo necesita para hacer clic y mover el ratón."],
 ["Pulsante Ripara", "Repair button", "Botón Reparar"],
 ["Se il permesso risulta attivo in Impostazioni ma non in Pulse, lo richiede pulito.", "If the permission shows as on in Settings but not in Pulse, it asks for it again cleanly.", "Si el permiso aparece activo en Ajustes pero no en Pulse, lo vuelve a pedir limpio."],
 ["Leggerissimo", "Very light", "Ligerísimo"],
 ["Pesa circa 1,5 MB e non ha finestre da tenere aperte: vive nella barra dei menu.", "It weighs about 1.5 MB and has no windows to keep open: it lives in the menu bar.", "Pesa unos 1,5 MB y no tiene ventanas que dejar abiertas: vive en la barra de menús."],
 ["Pulse è dentro Kairos", "Pulse is inside Kairos", "Pulse está dentro de Kairos"],
 ["Pronto a", "Ready to", "¿Listo para"],
 ["cliccare meno?", "click less?", "clicar menos?"],
 ["← Torna ai nove", "← Back to the nine", "← Volver a las nueve"]
 ];
 const M = {en: new Map(), es: new Map()};
 R.forEach(([it, en, es]) => { M.en.set(it, en); M.es.set(it, es); });
 const orig = new WeakMap();
 window.__lingue = {M, orig}; // serve a js/righe-pari.js per contare le righe in ogni lingua
 const testi = () => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement.closest('nav,footer,script,style') ? 2 : 1});
  const L = []; let n; while ((n = w.nextNode())) L.push(n); return L;
 };
 document.addEventListener('lingua', e => {
  const m = M[e.detail];
  testi().forEach(t => {
   if (!orig.has(t)) orig.set(t, t.textContent);
   const o = orig.get(t), k = o.trim();
   t.textContent = m && m.has(k) ? o.replace(k, m.get(k)) : o;
  });
  // le finestre cambiano un po' di larghezza: si riscalano
  window.dispatchEvent(new Event('resize'));
 });
})();
