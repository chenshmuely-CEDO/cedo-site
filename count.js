// Visit counter of cedo.co.il. No cookies, nothing is stored on the visitor's device.
// Sends only which page was opened and where the visit came from. The numbers are at /visits/.
(function () {
  if (!/(^|\.)cedo\.co\.il$/.test(location.hostname)) return; // only the real site, never tests
  if (navigator.webdriver || /[?&](test|end|dbg)\b/.test(location.search)) return;

  var page = { '/': 'home', '/carmela/': 'carmela', '/game/': 'game' }[location.pathname.replace(/index\.html$/, '')];
  if (!page) return;

  function source() {
    var q = new URLSearchParams(location.search), ua = navigator.userAgent, from = '';
    var tag = (q.get('utm_source') || '').toLowerCase();
    try { from = new URL(document.referrer).hostname; } catch (e) {}
    if (/(^|\.)cedo\.co\.il$/.test(from)) return 'site';
    if (/^(ig|insta)/.test(tag) || /Instagram/.test(ua) || /(^|\.)instagram\.com$/.test(from)) return 'instagram';
    if (/^(fb|facebook|meta)/.test(tag) || /FBAN|FBAV/.test(ua) || /(^|\.)(facebook|fb)\.com$/.test(from) || q.has('fbclid')) return 'facebook';
    if (/^(wa|whatsapp)/.test(tag) || /(^|\.)whatsapp\.com$/.test(from)) return 'whatsapp';
    if (/^google/.test(tag) || q.has('gclid') || /(^|\.)google\./.test(from)) return 'google';
    return from || tag ? 'other' : 'direct';
  }

  function send() {
    fetch('https://udhnvupyzpmvzvmytoqx.supabase.co/rest/v1/rpc/web_visit', {
      method: 'POST',
      keepalive: true,
      headers: { apikey: 'sb_publishable_Uad-pxV8rfTQHkNFlb-lZA_EIDVAyR0', 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_page: page, p_source: source() })
    }).catch(function () {});
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', send, { once: true });
  else send();
})();
