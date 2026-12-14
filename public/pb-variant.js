/* Runs before the page draws, only on /purposebased/get.
   Marks the page for the allowlisted short variant (?v=short) and the visitor's
   phone type, so the right layout and store badge order show with no flash.
   Reads the address and the browser's own user agent; stores nothing. */
(function () {
  try {
    var p = location.pathname.replace(/\/+$/, '');
    if (p !== '/purposebased/get') return;
    var d = document.documentElement;
    var v = (new URLSearchParams(location.search).get('v') || '').toLowerCase();
    if (v === 'short') d.classList.add('pbg-v-short');
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) d.classList.add('pbg-os-ios');
    else if (/Android/.test(ua)) d.classList.add('pbg-os-android');
  } catch (e) {}
})();
