// Contact page (/contact/): topic tiles fill in the form; the form posts to /contact/send.php without leaving the page.
(function () {
  var form = document.querySelector('.tr-form'); if (!form) return;
  var tpl = window.FS_CONTACT_TPL || {}, sel = form.topic, msg = form.message, status = form.querySelector('.tr-status'), btn = form.querySelector('button[type=submit]');
  form.t.value = Date.now();
  var tiles = [].slice.call(document.querySelectorAll('.tr-topic'));
  function isTemplate(v) { v = v.trim(); if (!v) return true; for (var k in tpl) if (tpl[k] && v === tpl[k].trim()) return true; return false; }
  function pick(k, scroll) {
    sel.value = k;
    tiles.forEach(function (t) { t.classList.toggle('on', t.dataset.topic === k); });
    if (isTemplate(msg.value)) msg.value = tpl[k] || '';
    if (scroll) { document.getElementById('write').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { msg.focus({ preventScroll: true }); var n = msg.value.indexOf(':'); if (n > 0) msg.setSelectionRange(n + 2, n + 2); }, 450); }
  }
  tiles.forEach(function (t) { t.addEventListener('click', function () { pick(t.dataset.topic, true); }); });
  sel.addEventListener('change', function () { pick(sel.value, false); });
  var q = new URLSearchParams(location.search), qt = (q.get('topic') || '').toLowerCase();
  if (qt) [].slice.call(sel.options).forEach(function (o) { if (o.value.toLowerCase().indexOf(qt) === 0) pick(o.value, false); });
  function show(ok, text) { status.hidden = false; status.className = 'tr-status ' + (ok ? 'ok' : 'err'); status.textContent = text; }
  if (q.get('sent')) done(); else if (q.get('error')) show(false, 'Sorry, your message could not be sent. Please try again, or email us at hello@foreverstacks.com.');
  function done() {
    form.classList.add('sent');
    form.innerHTML = '<div class="tr-done"><div class="tr-mail-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h2>Thanks! Your message is on its way.</h2><p>We read every message and aim to reply within a few days. Replies come from hello@foreverstacks.com, so please check your spam folder if you don\'t see one.</p><a class="tr-btn ghost" href="' + location.pathname + '#write">Send another message</a></div>';
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.email.value.trim(), text = msg.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show(false, 'Please enter a valid email address so we can reply.'); form.email.focus(); return; }
    if (text.length < 10 || isTemplate(text)) { show(false, 'Please write a little more so we can help.'); msg.focus(); return; }
    btn.disabled = true; btn.classList.add('busy'); btn.querySelector('span').textContent = 'Sending…'; status.hidden = true;
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (r) { if (r.ok) done(); else throw new Error(r.message || ''); })
      .catch(function (err) {
        btn.disabled = false; btn.classList.remove('busy'); btn.querySelector('span').textContent = 'Send message';
        show(false, (err && err.message) || 'Sorry, your message could not be sent right now. Please try again, or email us at hello@foreverstacks.com.');
      });
  });
})();
