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
  location.href = 'mailto:andreas.fuchs@thws.de?subject=' + encodeURIComponent('Zugang eLearning: ' + v('kurs')) + '&body=' + encodeURIComponent(body);
});
