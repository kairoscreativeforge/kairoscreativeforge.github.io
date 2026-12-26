// Traduzioni della pagina «Segnala un problema» (fa fede il testo italiano).
// La barra in alto e il piede usano data-i18n (window.TESTI); il resto si traduce pezzo per pezzo.
// I messaggi del modulo (invio, errori, conferma) hanno le loro lingue in js/segnala.js.
window.TESTI = {
 en: {'piede.home': 'Home', 'piede.privacy': 'Privacy', 'piede.termini': 'Terms', 'piede.segnala': 'Report a problem', 'nav.segnala': 'Report a problem', 'nav.requisiti': 'Minimum requirements', 'nav.esterni': 'External services', 'piede.requisiti': 'Minimum requirements', 'piede.servizi': 'External services',
  __titolo: 'Report a problem · Kairos Creative Forge',
  __descrizione: 'Report a problem with Kairos Creative Forge or one of its apps: we reply by email.'},
 es: {'piede.home': 'Inicio', 'piede.privacy': 'Privacidad', 'piede.termini': 'Términos', 'piede.segnala': 'Informar de un problema', 'nav.segnala': 'Informar de un problema', 'nav.requisiti': 'Requisitos mínimos', 'nav.esterni': 'Servicios externos', 'piede.requisiti': 'Requisitos mínimos', 'piede.servizi': 'Servicios externos',
  __titolo: 'Informar de un problema · Kairos Creative Forge',
  __descrizione: 'Informa de un problema de Kairos Creative Forge o de una de sus apps: te respondemos por correo.'}
};

(() => {
 const R = [
 ["← Torna alla home", "← Back to home", "← Volver al inicio"],
 ["Segnala", "Report", "Informa de"],
 ["un problema.", "a problem.", "un problema."],
 ["Per un'assistenza più rapida, ti consigliamo di inviare la segnalazione dall'app Kairos: il registro diagnostico viene allegato in automatico e ci aiuta a individuare subito il problema.", "For faster support, we recommend sending your report from the Kairos app: the diagnostic log is attached automatically and helps us pinpoint the issue right away.", "Para una asistencia más rápida, te recomendamos enviar el informe desde la app Kairos: el registro de diagnóstico se adjunta automáticamente y nos ayuda a localizar el problema."],
 ["Qualcosa non funziona in Kairos o in una delle sue app? Raccontaci cosa succede: ti rispondiamo via email.", "Something not working in Kairos or one of its apps? Tell us what happens: we reply by email.", "¿Algo no funciona en Kairos o en una de sus apps? Cuéntanos qué pasa: te respondemos por correo."],
 ["Email", "Email", "Correo"],
 ["Nome", "Name", "Nombre"],
 ["facoltativo", "optional", "opcional"],
 ["App", "App", "App"],
 ["Il sito", "The website", "El sitio web"],
 ["Oggetto", "Subject", "Asunto"],
 ["Descrizione", "Description", "Descripción"],
 ["Screenshot", "Screenshot", "Captura de pantalla"],
 ["Scegli un'immagine", "Choose an image", "Elige una imagen"],
 ["Togli", "Remove", "Quitar"],
 ["Invia la segnalazione", "Send the report", "Enviar el informe"],
 ["Usiamo la tua email solo per risponderti su questa segnalazione.", "We use your email only to reply to you about this report.", "Usamos tu correo solo para responderte sobre este informe."],
 ["Privacy", "Privacy", "Privacidad"],
 ];
 const M = {en: new Map(), es: new Map()};
 R.forEach(([it, en, es]) => { M.en.set(it, en); M.es.set(it, es); });
 const orig = new WeakMap();
 window.__lingue = {M, orig}; // serve a js/righe-pari.js per contare le righe in ogni lingua
 const SALTA = 'nav,footer,script,style,#stato,#fotoInfo,#antispam';
 const testi = () => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement.closest(SALTA) ? 2 : 1});
  const L = []; let n; while ((n = w.nextNode())) L.push(n); return L;
 };
 document.addEventListener('lingua', e => {
  const m = M[e.detail];
  testi().forEach(t => {
   if (!orig.has(t)) orig.set(t, t.textContent);
   const o = orig.get(t), k = o.trim();
   t.textContent = m && m.has(k) ? o.replace(k, m.get(k)) : o;
  });
 });
})();
