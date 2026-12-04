/*
 * Usage counter (USAGE.md, protocol v1): one anonymous hit per page load to the Project
 * Dashboard. No cookies, no IP address, and never anything about the photos.
 *   ?f=<name>  this browser reports as <name> from now on (a personal link)
 *   ?me=1      this browser never reports (Mario's own devices)
 * Both are removed from the address bar once stored. Visits from localhost or file:// are
 * refused by the counter on purpose.
 */
(function () {
  const APP = 'photomosaic';
  const URL_ = 'https://project-dashboard-bonv.onrender.com/usage/hit';
  try {
    const q = new URLSearchParams(location.search), ls = localStorage;
    if (q.get('me') === '1') ls.setItem('usage.me', '1');
    if (q.has('f')) ls.setItem('usage.who', q.get('f').trim().toLowerCase().slice(0, 40));
    if (q.has('me') || q.has('f')) {
      q.delete('me'); q.delete('f');
      const rest = q.toString();
      history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    }
    if (ls.getItem('usage.me') === '1' || !navigator.sendBeacon) return;
    let visitor = ls.getItem('usage.visitor');
    if (!/^[a-z0-9-]{8,40}$/.test(visitor || '')) {
      visitor = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
      ls.setItem('usage.visitor', visitor);
    }
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).host : ''; } catch (e) {}
    navigator.sendBeacon(URL_, JSON.stringify({
      app: APP, path: location.pathname.slice(0, 200), visitor, who: ls.getItem('usage.who') || '', ref }));
  } catch (e) { /* never break the page over a count */ }
})();
