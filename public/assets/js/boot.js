// Gökmen Design — ilk boyamadan önce: oturumdaki ilk sayfada açılış logosu, site içi geçişte perde kalkışı.
// Hareket azaltılmışsa ya da depolama kapalıysa hiçbiri görünmez.
(function () {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = document.documentElement, s = window.sessionStorage;
    if (s.getItem('gd-pt')) { s.removeItem('gd-pt'); r.classList.add('pt-enter'); }
    else if (!s.getItem('gd-intro')) r.classList.add('splash-on');
    s.setItem('gd-intro', '1');
  } catch (e) { /* gizli sekme / depolama kapalı: animasyonsuz aç */ }
})();
