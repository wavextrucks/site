// Çerezsiz ziyaret sayacı (sayac.php). Kişisel bilgi göndermez.
(function () {
  try { if (localStorage.getItem('wavex-sayma')) return; } catch (e) {}
  if (navigator.webdriver) return;
  var adres = document.currentScript.src.replace(/g\/sayac\.js.*$/, 'sayac.php');
  var kaynak = '';
  try { kaynak = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  if (kaynak === location.hostname) kaynak = 'site-ici';
  else if (/[?&]fbclid=/.test(location.search) || /(^|\.)(facebook|fb)\.com$/.test(kaynak)) kaynak = 'facebook';
  else if (/(^|\.)google\.[a-z.]+$/.test(kaynak)) kaynak = 'google';
  function say(o) {
    var v = new URLSearchParams({ o: o, s: location.pathname, k: kaynak, d: (navigator.language || '').slice(0, 2).toLowerCase() });
    if (!(navigator.sendBeacon && navigator.sendBeacon(adres, v))) fetch(adres, { method: 'POST', body: v, keepalive: true }).catch(function () {});
  }
  say('ziyaret');
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.protocol === 'tel:') say('telefon');
    if (a.protocol === 'mailto:') say('eposta');
    if (a.hostname === 'wa.me') say('whatsapp');
  });
  addEventListener('play', function (e) { if (e.target.tagName === 'VIDEO' && !e.target.dataset.sayildi) { e.target.dataset.sayildi = '1'; say(e.target.dataset.olay || 'video'); } }, true);
  addEventListener('submit', function () { say('form'); }, true);
})();
