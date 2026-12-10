(function () {
  var body = document.body;
  // Sprache: gespeicherte Wahl, sonst Browsersprache
  function setLang(l) {
    body.setAttribute('data-lang', l);
    document.documentElement.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang');
  setLang(param === 'en' || param === 'de' ? param : (saved || ((navigator.language || 'de').slice(0, 2) === 'de' ? 'de' : 'en')));
  document.querySelectorAll('[data-lang-set]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-set')); });
  });

  // Mobile-Menü
  var t = document.querySelector('.nav-toggle'), m = document.getElementById('mobile-menu');
  if (t && m) t.addEventListener('click', function () {
    var open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open));
    m.hidden = open;
  });
  if (m) m.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { m.hidden = true; t.setAttribute('aria-expanded', 'false'); });
  });

  // Calendly erst nach Klick laden (Datenschutz)
  var loadBtn = document.getElementById('booking-load');
  if (loadBtn) loadBtn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://calendly.com/prof_fuchs/sprechstunde?embed_type=Inline&embed_domain=' + encodeURIComponent(location.hostname || 'professor.futureofmarketing.de');
    f.title = 'Terminbuchung Calendly';
    f.loading = 'lazy';
    var e = document.getElementById('booking-embed');
    e.appendChild(f); e.hidden = false;
    document.getElementById('booking-consent').hidden = true;
    document.getElementById('booking-card').classList.add('is-embedded');
  });

  // Semester-Tabs
  document.querySelectorAll('.term-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var term = tab.getAttribute('data-term');
      document.querySelectorAll('.term-tab').forEach(function (x) {
        var on = x === tab; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('[data-term-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-term-panel') !== term; });
    });
  });
})();

// Lehre: Karte anklicken öffnet Beschreibung
(function () {
  var dlg = document.getElementById('course-dialog');
  if (!dlg) return;
  var cover = dlg.querySelector('.course-dialog__cover'), body = dlg.querySelector('.course-dialog__body');
  function open(card) {
    cover.innerHTML = card.querySelector('.ccard__cover').innerHTML;
    body.innerHTML = card.querySelector('.ccard__detail').innerHTML;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    history.replaceState(null, '', '#' + card.id);
  }
  document.querySelectorAll('.ccard').forEach(function (c) { c.addEventListener('click', function () { open(c); }); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c); } }); });
  dlg.querySelector('.course-dialog__close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { history.replaceState(null, '', location.pathname); });
  var h = location.hash.slice(1), c = h && document.getElementById(h);
  if (c && c.classList.contains('ccard')) open(c);
})();

// eLearning-Zugang: Formular öffnet fertige E-Mail
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.classList || !f.classList.contains('access-form')) return;
  e.preventDefault();
  var v = function (n) { return (f.elements[n].value || '').trim(); };
  var hint = f.querySelector('.form-hint');
  if (!v('kurs') || !v('name') || !v('matrikel')) { if (hint) hint.hidden = false; return; }
  if (hint) hint.hidden = true;
  var body = 'Hallo Herr Fuchs,\n\nbitte schalten Sie mich für den eLearning-Kurs frei.\n\nKurs: ' + v('kurs') + '\nName: ' + v('name') + '\nMatrikelnummer: ' + v('matrikel') + (v('mail') ? '\nTHWS-E-Mail: ' + v('mail') : '') + '\n\nVielen Dank!';
  var key = f.getAttribute('data-key'), subject = 'Zugang eLearning: ' + v('kurs') + ' (' + v('name') + ')';
  if (!key) { location.href = 'mailto:andreas.fuchs@thws.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); return; }
  var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
  var data = { access_key: key, subject: subject, from_name: 'Website eLearning-Zugang', Kurs: v('kurs'), Name: v('name'), Matrikelnummer: v('matrikel'), 'THWS-E-Mail': v('mail') || '–' };
  if (v('mail')) data.replyto = v('mail');
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.success) throw 0; f.querySelectorAll('.field, .field-row, button').forEach(function (el) { el.style.display = 'none'; }); var ok = f.querySelector('.form-ok'); if (ok) ok.hidden = false; })
    .catch(function () { btn.disabled = false; location.href = 'mailto:andreas.fuchs@thws.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); });
});

// Tabs (z. B. Abschlussarbeiten: Anmeldung / Betreuung), per #hash ansteuerbar
(function () {
  var tabs = document.querySelectorAll('[data-tab]');
  if (!tabs.length) return;
  function show(name, scroll) {
    if (!document.querySelector('[data-panel="' + name + '"]')) {
      var el = name && document.getElementById(name), host = el && el.closest('[data-panel]');
      if (!host) return;
      name = host.getAttribute('data-panel');
    }
    document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    tabs.forEach(function (t) { var on = t.getAttribute('data-tab') === name; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    if (scroll) { var h = document.querySelector('.tabs'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    loadCal();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-tab], [data-tab-link]');
    if (!a) return;
    e.preventDefault();
    var name = a.getAttribute('data-tab') || a.getAttribute('data-tab-link');
    history.replaceState(null, '', '#' + name);
    show(name, !!a.getAttribute('data-tab-link'));
  });
  show(location.hash.slice(1) || tabs[0].getAttribute('data-tab'), false);
})();

// Calendly direkt einbetten, sobald der jeweilige Tab sichtbar ist
function loadCal() {
  document.querySelectorAll('.cal-embed[data-cal]').forEach(function (box) {
    if (box.dataset.loaded || box.closest('[hidden]')) return;
    box.dataset.loaded = '1';
    // In der Claude-Vorschau sind fremde Frames gesperrt: dort nur den Button zeigen
    if (/claude|frame\.localhost/.test(location.hostname)) { box.classList.add('cal-embed--preview'); return; }
    var f = document.createElement('iframe');
    f.src = box.getAttribute('data-cal') + '?embed_type=Inline&hide_gdpr_banner=1&primary_color=1d4e9c&hide_event_type_details=1&embed_domain=' + encodeURIComponent(location.hostname || 'professor.futureofmarketing.de');
    f.title = 'Terminbuchung (Calendly)';
    box.appendChild(f);
  });
}
loadCal();

// Newsletter: Premium-Zugang anfragen, Formular öffnet fertige E-Mail
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.classList || !f.classList.contains('nl-form')) return;
  e.preventDefault();
  var name = (f.elements.name.value || '').trim(), mail = (f.elements.mail.value || '').trim();
  var hint = f.querySelector('.form-hint');
  var consent = f.elements.consent && f.elements.consent.checked;
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail) || !consent) { if (hint) hint.hidden = false; return; }
  if (hint) hint.hidden = true;
  var body = 'Hallo Herr Fuchs,\n\nich studiere bei Ihnen und möchte gern die Premium-Inhalte von Future of Marketing lesen.\n\nName: ' + name + '\nE-Mail für den Newsletter: ' + mail + '\n\nVielen Dank!';
  var subject = 'Premium-Zugang Newsletter: ' + name, key = f.getAttribute('data-key');
  var mailto = function () { location.href = 'mailto:andreas.fuchs@thws.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); };
  if (!key) return mailto();
  var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: key, subject: subject, from_name: 'Website Newsletter', replyto: mail, Name: name, 'E-Mail': mail, Einwilligung: 'Ja, Anmeldung zum Newsletter Future of Marketing' }) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.success) throw 0; f.querySelectorAll('.field-row, .check, button').forEach(function (el) { el.style.display = 'none'; }); var ok = f.querySelector('.form-ok'); if (ok) ok.hidden = false; })
    .catch(function () { btn.disabled = false; mailto(); });
});

// Anmeldeformular Abschlussarbeit: per Web3Forms an andreas.fuchs@thws.de (Schlüssel in data-key), sonst mailto
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (!f.classList || !f.classList.contains('thesis-form')) return;
  e.preventDefault();
  var hint = f.querySelector('.form-hint'), okMsg = f.querySelector('.form-ok'), btn = f.querySelector('button[type=submit]');
  var seen = {}, bad = Array.prototype.filter.call(f.elements, function (el) { if (!el.required) return false; if (el.type === 'radio') { if (seen[el.name]) return false; seen[el.name] = 1; return !f.elements[el.name].value; } return el.type === 'checkbox' ? !el.checked : !String(el.value).trim(); });
  if (f.elements.email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.elements.email.value.trim())) bad.push(f.elements.email);
  f.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
  if (bad.length) { bad.forEach(function (el) { (el.closest('.seg') || el).classList.add('is-invalid'); }); if (hint) hint.hidden = false; bad[0].focus(); return; }
  if (hint) hint.hidden = true;
  var v = function (n) { return (f.elements[n].value || '').trim(); };
  var name = v('vorname') + ' ' + v('nachname');
  var rows = [['Nachname', v('nachname')], ['Vorname', v('vorname')], ['Matrikelnummer', v('matrikel')], ['E-Mail', v('email')],
    ['Art der Arbeit', v('art')], ['Fachsemester', v('fachsemester')], ['Studiengang', v('studiengang')],
    ['Erster Schwerpunkt', v('schwerpunkt1') || '–'], ['Zweiter Schwerpunkt', v('schwerpunkt2') || '–'],
    ['Voraussichtlicher Start', v('start')], ['Themenvorschlag', v('thema') || '–'], ['Anmerkungen', v('anmerkungen') || '–']];
  var subject = 'Anmeldung Abschlussarbeit: ' + name;
  var key = f.getAttribute('data-key');
  if (!key) {
    var body = 'Hallo Herr Fuchs,\n\nhiermit melde ich mich für eine Abschlussarbeit bei Ihnen an.\n\n' + rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n\nViele Grüße\n' + name;
    location.href = 'mailto:andreas.fuchs@thws.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    return;
  }
  var data = { access_key: key, subject: subject, from_name: 'Website Abschlussarbeiten', replyto: v('email') };
  rows.forEach(function (r) { data[r[0]] = r[1]; });
  btn.disabled = true;
  fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.success) throw 0; f.querySelectorAll('.tf-step, .check, button').forEach(function (el) { el.style.display = 'none'; }); okMsg.hidden = false; okMsg.scrollIntoView({ behavior: 'smooth', block: 'center' }); })
    .catch(function () { btn.disabled = false; if (hint) { hint.hidden = false; hint.textContent = 'Senden hat nicht geklappt. Bitte schreiben Sie an andreas.fuchs@thws.de.'; } });
});

// Newsletter-Artikel: Tabs Neueste/Top + aktueller Stand von speaking.futureofmarketing.de/data/posts.json
(function () {
  var tabs = document.querySelectorAll('.arts-tab');
  if (!tabs.length) return;
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
      document.querySelectorAll('[data-arts-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-arts-panel') !== b.getAttribute('data-arts'); });
    });
  });
  var first = document.querySelector('[data-src]'); if (!first || !window.fetch) return;
  var SPK = 'https://speaking.futureofmarketing.de', MON = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sept.','Okt.','Nov.','Dez.'];
  var en = function () { return document.documentElement.lang === 'en' || document.body.classList.contains('lang-en'); };
  function span(c, t) { var e = document.createElement('span'); e.className = c; if (t != null) e.textContent = t; return e; }
  function bi(de, enT) { var w = document.createElement('span'); var a = span('de-only', de), b = span('en-only', enT); w.appendChild(a); w.appendChild(b); return w; }
  function card(p) {
    var a = document.createElement('a'); a.className = 'art'; a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
    var im = span('art__img'), img = document.createElement('img'); img.src = /^https?:/.test(p.image) ? p.image : SPK + '/' + p.image.replace(/^\//, ''); img.alt = ''; img.loading = 'lazy'; img.width = 480; img.height = 320; im.appendChild(img);
    if (p.paid) { var bd = span('art__badge'); bd.appendChild(bi('Premium · für Sie gratis', 'Premium · free for you')); im.appendChild(bd); }
    var body = span('art__body'), d = p.date.split('-'), t = document.createElement('time'); t.className = 'art__date'; t.dateTime = p.date; t.textContent = (+d[2]) + '. ' + MON[+d[1] - 1] + ' ' + d[0];
    body.appendChild(t); body.appendChild(span('art__title', p.title)); body.appendChild(span('art__sub', p.subtitle || ''));
    var more = span('art__more'); more.appendChild(bi('Weiterlesen ↗', 'Read more ↗')); body.appendChild(more);
    a.appendChild(im); a.appendChild(body); return a;
  }
  fetch(first.getAttribute('data-src'), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
    ['latest', 'top'].forEach(function (k) {
      var panel = document.querySelector('[data-arts-panel="' + k + '"]'); if (!panel || !d[k] || !d[k].length) return;
      panel.textContent = ''; d[k].forEach(function (p) { panel.appendChild(card(p)); });
    });
  }).catch(function () {});
})();
