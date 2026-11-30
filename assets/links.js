/* Social + press accordion content.
   Static links below are the fallback and always render first.
   If Supabase returns rows for this client, they replace the fallback.
   If a list ends up with nothing in it, its accordion is hidden so it can never open empty. */
(function () {
  var SUPABASE_URL = 'https://aowblircaymwuymcmllh.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFvd2JsaXJjYXltd3V5bWNtbGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIzMzExMjcsImV4cCI6MjA2NzkwNzEyN30.qS7jxVwu83zEYMvxNo7C_2dtVrSZ6wYIFiNtoN69UkQ';
  var _me = document.currentScript;
  var CLIENT_IDS = (_me && _me.dataset.client) ? [_me.dataset.client] : ['Prehn Institute', 'The Prehn Institute'];

  var FALLBACK = {
    social: [
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/felix-nikolas-prehn/' },
      { name: 'YouTube', url: 'https://www.youtube.com/@felixprehn' },
      { name: 'Instagram', url: 'https://www.instagram.com/felixfriendsga/' },
      { name: 'X', url: 'https://x.com/felixprehn' }
    ],
    /* Add press mentions here as { name: 'Publication: headline', url: 'https://...' } */
    press: []
  };

  function render(kind, rows) {
    var lists = document.querySelectorAll('.social-media-list[data-list="' + kind + '"]');
    lists.forEach(function (el) {
      el.innerHTML = '';
      (rows || []).forEach(function (l) {
        if (!l || !l.url) return;
        var a = document.createElement('a');
        a.href = l.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'sml-link';
        if (l.icon) {
          var img = document.createElement('img');
          img.src = l.icon;
          img.alt = '';
          img.onerror = function () { img.remove(); };
          a.appendChild(img);
        }
        var span = document.createElement('span');
        var label = l.name || l.url;
        if (el.id === 'sml-soc-contact' && label === 'X') label = 'X Twitter';
        span.textContent = label;
        a.appendChild(span);
        el.appendChild(a);
      });
      var hasLinks = el.children.length > 0;
      var body = el.closest('.acc-body');
      var btn = body && body.previousElementSibling;
      if (body) body.hidden = !hasLinks;
      if (btn && btn.classList.contains('acc-btn')) btn.hidden = !hasLinks;
    });
  }

  function useRows(kind, rows) {
    if (rows && rows.length) render(kind, rows);
  }

  document.addEventListener('DOMContentLoaded', function () {
    render('social', FALLBACK.social);
    render('press', FALLBACK.press);
    if (typeof window.supabase === 'undefined') return;
    try {
      var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      Promise.all([
        sb.from('social_media').select('*').in('client_id', CLIENT_IDS),
        sb.from('news_links').select('*').in('client_id', CLIENT_IDS)
      ]).then(function (res) {
        useRows('social', res[0] && res[0].data);
        useRows('press', res[1] && res[1].data);
      }).catch(function () {});
    } catch (e) {}
  });
})();

function tog(btn, id) {
  var c = document.getElementById(id), open = c.classList.contains('open');
  document.querySelectorAll('.acc-body').forEach(function (e) { e.classList.remove('open'); });
  document.querySelectorAll('.acc-btn').forEach(function (e) { e.classList.remove('open'); e.setAttribute('aria-expanded', 'false'); });
  if (!open) { c.classList.add('open'); btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
}
