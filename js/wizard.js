// Klick-Assistent auf der Startseite: Anliegen -> Folgefrage -> Antwort mit Aktionen
{
  const CAL = 'https://calendly.com/prof_fuchs/sprechstunde';
  const FORM = 'https://calendly.com/prof_fuchs/klausureinsicht-fur-die-leistungen-des-ws-2026-27';
  const APPLY = 'https://app.notion.com/p/1471472810d48357a38381fd93acc443';
  const VP = 'https://business.thws.de/fileadmin/share/vlplan_planungsphase_dozenten/fuchsa.html';
  const t = (de, en) => ({ de, en });
  const ACCESS_FORM = "<form class=\"access-form\" data-key=\"d715ca7f-8a10-4c17-9da2-1c6feb34a783\" novalidate>\n          <label class=\"field\"><span class=\"de-only\">Kurs</span><span class=\"en-only\">Course</span><select name=\"kurs\" required><option value=\"\">\u2013</option><option value=\"Digitales Marketing (Schwerpunkt, WS 26/27)\">Digitales Marketing (Schwerpunkt, WS 26/27) / Digital Marketing (major, winter 26/27)</option><option value=\"Customer Relationship Management (WS 26/27)\">Customer Relationship Management (WS 26/27) / Customer Relationship Management (winter 26/27)</option><option value=\"Marketing, Wiederholerkurs (WS 26/27)\">Marketing, Wiederholerkurs (WS 26/27) / Marketing, repeat course (winter 26/27)</option><option value=\"Principles of Marketing (WS 26/27)\">Principles of Marketing (WS 26/27) / Principles of Marketing (winter 26/27)</option><option value=\"Bachelor-Seminar (WS 26/27)\">Bachelor-Seminar (WS 26/27) / Bachelor seminar (winter 26/27)</option><option value=\"Marketing, Grundstudium (SoSe 27)\">Marketing, Grundstudium (SoSe 27) / Marketing, foundation (summer 27)</option><option value=\"Marketingkommunikation (SoSe 27)\">Marketingkommunikation (SoSe 27) / Marketing Communications (summer 27)</option><option value=\"Markt- und Konsumforschung (SoSe 27)\">Markt- und Konsumforschung (SoSe 27) / Market and Consumer Research (summer 27)</option><option value=\"Bachelor-Seminar (SoSe 27)\">Bachelor-Seminar (SoSe 27) / Bachelor seminar (summer 27)</option><option value=\"Anderer Kurs\">Anderer Kurs / Other course</option></select></label>\n          <div class=\"field-row\"><label class=\"field field--row\"><span class=\"de-only\">Name</span><span class=\"en-only\">Name</span><input name=\"name\" required autocomplete=\"name\"></label><label class=\"field field--row\"><span class=\"de-only\">Matrikelnummer</span><span class=\"en-only\">Student ID</span><input name=\"matrikel\" required inputmode=\"numeric\"></label></div>\n          <label class=\"field\"><span class=\"de-only\">THWS-E-Mail</span><span class=\"en-only\">THWS email</span><input name=\"mail\" type=\"email\" autocomplete=\"email\" placeholder=\"vorname.nachname@study.thws.de\"></label>\n          <button type=\"submit\" class=\"btn btn--blue btn--md\"><span class=\"de-only\">Anfrage senden</span><span class=\"en-only\">Send request</span> \u2192</button>\n          <p class=\"form-hint\" hidden><span class=\"de-only\">Bitte Kurs, Name und Matrikelnummer ausf\u00fcllen.</span><span class=\"en-only\">Please fill in course, name and student ID.</span></p>\n          <p class=\"form-ok\" hidden><span class=\"de-only\">Danke! Ihre Anfrage ist angekommen. Ich schalte Sie so schnell wie m\u00f6glich frei.</span><span class=\"en-only\">Thank you! Your request has arrived. I will give you access as soon as possible.</span></p>\n        </form>";
  const book = t('Sprechstunde buchen', 'Book office hours');

  // Knoten: q = Frage, opts = Auswahl; Endknoten: a = Antwort, acts = [label, href, extern?]
  const TREE = {
    q: t('Wie kann ich Ihnen helfen?', 'What can I help you with?'),
    opts: [
      { sep: t('Termin vereinbaren', 'Book an appointment') },
      { l: t('Sprechstunde buchen', 'Book office hours'), 
        a: t('Die Sprechstunde ist **für persönliche Anliegen gedacht**, die diese Seite nicht beantwortet. Schauen Sie bei Fragen zu Vorlesungen, Abschlussarbeiten oder Schwerpunkt **bitte zuerst auf den jeweiligen Seiten nach**.', 'Office hours are **for personal matters** this site does not answer. For questions on courses, theses or the major, **please check the relevant pages first**.'),
        acts: [[t('Sprechstunde buchen', 'Book office hours'), 'sprechstunde/index.html'], [t('Doch erst Vorlesungen ansehen', 'See courses first'), 'lehre/index.html']] },
      { l: t('Klausureinsicht buchen', 'Book an exam review'), b: t('Nur einmal', 'Only once'), bs: t('zu Semesterbeginn', 'at semester start'), bt: 'info',
        a: t('Die Klausureinsicht ist **nur einmal zu Beginn des Semesters** möglich. Für die Prüfungen des Wintersemesters 2026/27 findet sie nur am **Mittwoch, 24. März 2027, von 16 bis 17 Uhr** statt. **Seien Sie bitte direkt um 16 Uhr da.** Die Einsicht findet **in meinem Büro** statt (Raum S.3.11, Münzstraße 12, Würzburg) **oder online**; das gebe ich jeweils kurzfristig bekannt. **Die Einsicht ist nur mit vorher gebuchtem Termin möglich.**', 'Exam reviews are **only offered once, at the start of the semester**. For the winter semester 2026/27 exams it only takes place on **Wednesday, 24 March 2027, from 4 to 5 pm**. **Please be there at 4 pm sharp.** Reviews take place **in my office** (room S.3.11, Münzstraße 12, Würzburg) **or online**; I announce this at short notice. **Reviews are only possible with a slot booked in advance.**'),
        acts: [[t('Termin für Klausureinsicht', 'Book a review'), FORM, 1]] },
      { sep: t('Informieren', 'Learn more') },
      { l: t('Abschlussarbeiten (BA/MA)', 'Theses (BA/MA)'), b: t('Plätze frei', 'Places free'), bs: t('für SoSe 2027', 'for summer 2027'), 
        q: t('Was möchten Sie wissen?', 'What would you like to know?'),
        opts: [
          { l: t('Wie melde ich mich an?', 'How do I register?'), a: t('**Keine formelle Bewerbung**: Sie füllen ein Formular aus, **eine erste Themenidee genügt**. Einmal pro Semester gibt es eine Frist, alle bekommen am selben Tag Rückmeldung.', '**No formal application**: you fill in a form; **a first topic idea is enough**. There is one deadline per semester and everyone hears back on the same day.'), acts: [[t('Zur Anmeldung', 'Registration'), 'abschlussarbeiten/index.html#anmeldung']] },
          { l: t('Wie läuft die Betreuung?', 'How does supervision work?'), a: t('Grobe Zielstellung, Anmeldung, Exposé, Schreiben, Abgabe, Begutachtung und Verteidigung, begleitet vom Bachelor-Seminar. **Ab Anmeldung empfehle ich 3 Monate, maximal 5.**', 'Rough objective, registration, proposal, writing, submission, review and defense, accompanied by the bachelor seminar. **From registration I recommend 3 months, max. 5.**'), acts: [[t('Zur Betreuung', 'Supervision'), 'abschlussarbeiten/index.html#betreuung']] },
          { l: t('Welche Themen gehen?', 'Which topics work?'), a: t('Marketing, Vertrieb und Strategie, z. B. KI im Marketing, MarTech, Kundenverhalten oder Social Media. **Gern mit einem Unternehmen als Praxispartner.**', 'Marketing, sales and strategy, e.g. AI in marketing, MarTech, customer behavior or social media. **A company partner is welcome.**'), acts: [[t('Themenfelder ansehen', 'See topic areas'), 'abschlussarbeiten/index.html#anmeldung']] }
        ] },
      { l: t('Vorlesungen & Zugang zu E-Learning', 'Courses & e-learning access'),
        q: t('Was suchen Sie?', 'What are you looking for?'),
        opts: [
          { l: t('Vorlesungsangebot von Prof. Fuchs', 'Courses by Prof. Fuchs'), go: 'lehre/index.html' },
          { l: t('Zugang zu E-Learning-Kursen', 'Access to e-learning courses'), form: 1,
            a: t('Wählen Sie Ihren Kurs und tragen Sie Name und Matrikelnummer ein. Die Anfrage geht direkt an mich, und **ich schalte Sie für den Kurs frei**.', 'Choose your course and enter your name and student ID. The request goes straight to me and **I will give you access to the course**.'),
            acts: [] }
        ] },
      { l: t('Infos zu den Schwerpunkten Marketing', 'About the marketing majors'), 
        q: t('Welcher Schwerpunkt interessiert Sie?', 'Which major interests you?'),
        opts: [
          { l: t('Marketing (deutscher Schwerpunkt)', 'Marketing (German-taught major)'), a: t('Der deutsche Schwerpunkt Marketing: modernes Marketing mit **KI, MarTech und Agentic Marketing**, dazu **Praxisprojekte mit Unternehmen aus der Region**.', 'The German marketing major: modern marketing with **AI, MarTech and agentic marketing**, plus **hands-on projects** with regional companies.'), acts: [[t('Mehr zum Schwerpunkt', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Marketing & Sales Management (englischer Schwerpunkt)', 'Marketing & Sales Management (English-taught major)'), a: t('Marketing & Sales Management: Marketing- und Vertriebsmanagement **auf Englisch**, mit internationalen Dual-Degree-Studierenden.', 'Marketing & Sales Management: marketing and sales management **in English**, with international dual-degree students.'), acts: [[t('Mehr zum Major', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Wie melde ich mich an?', 'How do I sign up?'), a: t('**Spätestens im fünften Semester** wählen Sie zwei von 19 Schwerpunkten, über die offizielle Schwerpunktwahl der Fakultät. **Eine Bewerbung bei mir ist nicht nötig**; Termine und Fristen kündigt der Fakultätsservice an.', '**By your fifth semester** you choose two of 19 majors via the faculty\'s official major selection. **No need to apply** to me; the faculty office announces dates and deadlines.'), acts: [[t('Mehr zu den Schwerpunkten', 'More on the majors'), 'schwerpunkt/index.html']] },
          { l: t('Ich bin unsicher', 'I am not sure'), a: t('**Tief statt breit:** Wer Marketing durch und durch machen will, nimmt den deutschen Schwerpunkt Marketing, eine echte Spezialisierung vor allem auf digitales Marketing. **Breit statt tief:** Wer generalistischer sein will, nimmt Marketing & Sales Management mit vier Fächern Marketing und vier Fächern Sales, auf Englisch.', '**Depth over breadth:** if you want to do marketing through and through, choose the German marketing major, a real specialisation especially in digital marketing. **Breadth over depth:** if you want a broader profile, choose Marketing & Sales Management with four marketing and four sales modules, in English.'), acts: [[t('Zum Vergleich', 'Comparison'), 'schwerpunkt/index.html']] }
        ] },
      { l: t('Newsletter gratis lesen', 'Read the newsletter for free'), go: 'newsletter/index.html' }
    ]
  };

  const card = document.getElementById('wizard');
  if (card) {
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const L = o => `<span class="de-only">${esc(o.de)}</span><span class="en-only">${esc(o.en)}</span>`;
    const md = x => esc(x).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    const LA = o => `<span class="de-only">${md(o.de)}</span><span class="en-only">${md(o.en)}</span>`;
    const byId = {}; TREE.opts.forEach(o => { if (o.id) byId[o.id] = o; });
    let path = [];

    const render = () => {
      const node = path.length ? path[path.length - 1] : TREE;
      const crumbs = path.map(p => `<span class="wz-chip">${L(p.l)}</span>`).join('<span class="wz-sep">›</span>');
      let html = `<div class="wz-top"><span class="form-card__kicker">${path.length ? crumbs : L(t('Ihr Anliegen', 'Your request'))}</span>`
        + (path.length ? `<button type="button" class="link-change wz-back">← ${L(t('Zurück', 'Back'))}</button>` : '') + '</div>';
      if (node.a) {
        html += `<p class="wz-answer">${LA(node.a)}</p>` + (node.form ? ACCESS_FORM : '') + `<div class="wz-acts">`
          + node.acts.map((a, i) => `<a class="btn ${i ? 'btn--line' : 'btn--blue'} btn--md" href="${esc(a[1])}"${a[2] ? ' target="_blank" rel="noopener"' : ''}>${L(a[0])} ${a[2] ? '↗' : '→'}</a>`).join('')
          + `</div><button type="button" class="link-change wz-restart">${L(t('Anderes Anliegen', 'Other request'))}</button>`;
      } else {
        html += `<div class="form-card__q">${L(node.q)}</div><div class="opt-list">`
          + node.opts.map((o, i) => o.sep ? `<div class="wz-sep-row">${L(o.sep)}</div>` : `<button type="button" class="opt" data-i="${i}"><span class="opt__body"><span class="opt__title">${L(o.l)}</span>${o.s ? `<span class="opt__text">${L(o.s)}</span>` : ''}</span>${o.b ? `<span class="opt__tag${o.bt ? ' opt__tag--' + o.bt : ''}"><i></i><b>${L(o.b)}</b><small>${L(o.bs)}</small></span>` : ''}<span class="opt__arrow" aria-hidden="true">→</span></button>`).join('')
          + '</div>';
      }
      card.innerHTML = html;
      card.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        let o = node.opts[+b.dataset.i];
        if (o.go) { location.href = o.go; return; }
        if (o.next) o = Object.assign({}, byId[o.next], { l: o.l });
        path.push(o); render();
        const f = card.querySelector('.opt, .btn'); if (f) f.focus({ preventScroll: true });
      }));
      const back = card.querySelector('.wz-back'); if (back) back.addEventListener('click', () => { path.pop(); render(); });
      const re = card.querySelector('.wz-restart'); if (re) re.addEventListener('click', () => { path = []; render(); });
    };
    render();
  }
}
