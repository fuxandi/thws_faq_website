// Klick-Assistent auf der Startseite: Anliegen -> Folgefrage -> Antwort mit Aktionen
{
  const CAL = 'https://calendly.com/prof_fuchs/sprechstunde';
  const FORM = 'https://calendly.com/d/g7p-6k5-4mf';
  const APPLY = 'https://app.notion.com/p/1471472810d48357a38381fd93acc443';
  const VP = 'https://business.thws.de/fileadmin/share/vlplan_planungsphase_dozenten/fuchsa.html';
  const t = (de, en) => ({ de, en });
  const ACCESS_FORM = "<form class=\"access-form\" novalidate>\n          <label class=\"field\"><span class=\"de-only\">Kurs</span><span class=\"en-only\">Course</span><select name=\"kurs\" required><option value=\"\">\u2013</option><option value=\"Marketing (Grundstudium)\">Marketing (Grundstudium) / Marketing (foundation)</option><option value=\"Schwerpunkt Marketing\">Schwerpunkt Marketing / Marketing major</option><option value=\"Digitales Marketing\">Digitales Marketing / Digital Marketing</option><option value=\"Marketingkommunikation\">Marketingkommunikation / Marketing Communications</option><option value=\"Markt- und Konsumforschung\">Markt- und Konsumforschung / Market and Consumer Research</option><option value=\"Principles of Marketing\">Principles of Marketing</option><option value=\"Sales Management / CRM\">Sales Management / CRM</option><option value=\"Anderer Kurs\">Anderer Kurs / Other course</option></select></label>\n          <div class=\"field-row\"><label class=\"field field--row\"><span class=\"de-only\">Name</span><span class=\"en-only\">Name</span><input name=\"name\" required autocomplete=\"name\"></label><label class=\"field field--row\"><span class=\"de-only\">Matrikelnummer</span><span class=\"en-only\">Student ID</span><input name=\"matrikel\" required inputmode=\"numeric\"></label></div>\n          <label class=\"field\"><span class=\"de-only\">THWS-E-Mail</span><span class=\"en-only\">THWS email</span><input name=\"mail\" type=\"email\" autocomplete=\"email\" placeholder=\"vorname.nachname@study.thws.de\"></label>\n          <button type=\"submit\" class=\"btn btn--blue btn--md\"><span class=\"de-only\">Anfrage senden</span><span class=\"en-only\">Send request</span> \u2192</button>\n          <p class=\"form-hint\" hidden><span class=\"de-only\">Bitte Kurs, Name und Matrikelnummer ausf\u00fcllen.</span><span class=\"en-only\">Please fill in course, name and student ID.</span></p>\n          <p class=\"note-small\"><span class=\"de-only\">\u00d6ffnet Ihr E-Mail-Programm mit einer fertigen Nachricht an andreas.fuchs@thws.de. Sie m\u00fcssen nur noch auf Senden dr\u00fccken.</span><span class=\"en-only\">Opens your email app with a ready-made message to andreas.fuchs@thws.de. Just press send.</span></p>\n        </form>";
  const book = t('Sprechstunde buchen', 'Book office hours');

  // Knoten: q = Frage, opts = Auswahl; Endknoten: a = Antwort, acts = [label, href, extern?]
  const TREE = {
    q: t('Wie kann ich Ihnen helfen?', 'What can I help you with?'),
    opts: [
      { sep: t('Termin oder Anfrage', 'Appointment or request') },
      { l: t('Sprechstunde', 'Office hours'), s: t('Persönliches Anliegen', 'Personal matter'),
        a: t('Die Sprechstunde ist für persönliche Anliegen gedacht, die diese Seite nicht beantwortet. Schauen Sie bei Fragen zu Vorlesungen, Abschlussarbeiten oder Schwerpunkt bitte zuerst auf den jeweiligen Seiten nach.', 'Office hours are for personal matters this site does not answer. For questions on courses, theses or the major, please check the relevant pages first.'),
        acts: [[t('Sprechstunde buchen', 'Book office hours'), 'sprechstunde/index.html'], [t('Doch erst Vorlesungen ansehen', 'See courses first'), 'lehre/index.html']] },
      { l: t('Klausureinsicht', 'Post-exam review'), s: t('Ihre Klausur ansehen', 'Review your exam'),
        a: t('Die Einsicht findet in meinem Büro statt: Raum S.3.11, Sanderring 8a, Würzburg. Buchen Sie dafür einen Termin und wählen Sie „Klausureinsicht“.', 'Reviews take place in my office: room S.3.11, Sanderring 8a, Würzburg. Book a slot and choose “Post-exam review”.'),
        acts: [[t('Termin für Klausureinsicht', 'Book a review'), FORM, 1]] },
      { l: t('Zugang eLearning', 'Access to eLearning'), s: t('Kurzes Formular, kein Termin', 'Short form, no appointment'), id: 'moodle',
        a: t('Im Grundstudium können Sie sich in den ersten drei Wochen selbst einschreiben, im Schwerpunkt trage ich Sie zu Semesterbeginn ein. Fehlt Ihnen danach noch der Zugang, schicken Sie mir einfach diese Angaben.', 'In the foundation course you can self-enrol in the first three weeks; in the major I enrol you at the start of the semester. If you still lack access, just send me these details.'),
        form: true, acts: [] },
      { l: t('Ihre Abschlussarbeit bei Prof. Fuchs', 'Your thesis with Prof. Fuchs'), s: t('Formular, keine Bewerbung nötig', 'Form, no formal application'),
        a: t('Sie melden sich über ein kurzes Formular an, eine erste Themenidee genügt. Die Runde für das Sommersemester 2027 ist abgeschlossen; die nächste startet vor dem Wintersemester 2027/28.', 'You register via a short form; a first topic idea is enough. The round for summer semester 2027 is closed; the next opens ahead of winter semester 2027/28.'),
        acts: [[t('Alles zur Anmeldung', 'All about registration'), 'abschlussarbeiten/index.html#anmeldung'], [t('Anmeldeformular', 'Registration form'), APPLY, 1]] },
      { sep: t('Informieren', 'Learn more') },
      { l: t('Vorlesungen von Prof. Fuchs', 'Courses by Prof. Fuchs'), s: t('Inhalte, Semester, Moodle', 'Content, semesters, Moodle'),
        q: t('Welches Semester?', 'Which semester?'),
        opts: [
          { l: t('Wintersemester', 'Winter semester'), a: t('Digitales Marketing mit Projektgruppe, Sales Management / CRM, Marketing (Grundstudium), Principles of Marketing und das Bachelor-Seminar. Auf der Vorlesungsseite lesen Sie, was Sie in jeder Veranstaltung erwartet. Organisatorisches steht im jeweiligen Moodle-Kurs.', 'Digital Marketing with project group, Sales Management / CRM, Marketing (foundation), Principles of Marketing and the bachelor seminar. The courses page shows what to expect in each one. Organisational details are in the Moodle course.'), acts: [[t('Zu den Vorlesungen', 'See courses'), 'lehre/index.html#wintersemester'], [t('Vorlesungsplan', 'Timetable'), VP, 1]] },
          { l: t('Sommersemester', 'Summer semester'), a: t('Marketing (Grundstudium), Marketingkommunikation, Markt- und Konsumforschung und das Bachelor-Seminar. Auf der Vorlesungsseite lesen Sie, was Sie in jeder Veranstaltung erwartet. Organisatorisches steht im jeweiligen Moodle-Kurs.', 'Marketing (foundation), Marketing Communications, Market and Consumer Research and the bachelor seminar. The courses page shows what to expect in each one. Organisational details are in the Moodle course.'), acts: [[t('Zu den Vorlesungen', 'See courses'), 'lehre/index.html#sommersemester'], [t('Vorlesungsplan', 'Timetable'), VP, 1]] },
          { l: t('Ich komme nicht in Moodle', 'I cannot get into Moodle'), next: 'moodle' }
        ] },
      { l: t('Abschlussarbeiten bei Prof. Fuchs', 'Theses with Prof. Fuchs'), s: t('Anmeldung und Betreuung', 'Registration and supervision'),
        q: t('Was möchten Sie wissen?', 'What would you like to know?'),
        opts: [
          { l: t('Wie melde ich mich an?', 'How do I register?'), a: t('Keine formelle Bewerbung: Sie füllen ein Formular aus, eine erste Themenidee genügt. Einmal pro Semester gibt es eine Frist, alle bekommen am selben Tag Rückmeldung.', 'No formal application: you fill in a form; a first topic idea is enough. There is one deadline per semester and everyone hears back on the same day.'), acts: [[t('Zur Anmeldung', 'Registration'), 'abschlussarbeiten/index.html#anmeldung']] },
          { l: t('Wie läuft die Betreuung?', 'How does supervision work?'), a: t('Von der Zusage über das erste Gespräch, Exposé und Anmeldung bis zur Defense, begleitet vom Bachelor-Seminar. Ab Anmeldung haben Sie fünf Monate.', 'From acceptance via the first meeting, proposal and registration to the defense, accompanied by the bachelor seminar. From registration you have five months.'), acts: [[t('Zur Betreuung', 'Supervision'), 'abschlussarbeiten/index.html#betreuung']] },
          { l: t('Welche Themen gehen?', 'Which topics work?'), a: t('Marketing, Vertrieb und Strategie, z. B. KI im Marketing, MarTech, Kundenverhalten oder Social Media. Gern mit einem Unternehmen als Praxispartner.', 'Marketing, sales and strategy, e.g. AI in marketing, MarTech, customer behavior or social media. A company partner is welcome.'), acts: [[t('Themenfelder ansehen', 'See topic areas'), 'abschlussarbeiten/index.html#anmeldung']] }
        ] },
      { l: t('Infos zum Schwerpunkt Marketing', 'About the marketing major'), s: t('Auf Deutsch oder Englisch', 'In German or English'),
        q: t('Welcher Schwerpunkt interessiert Sie?', 'Which major interests you?'),
        opts: [
          { l: t('Marketing (deutscher Schwerpunkt)', 'Marketing (German-taught major)'), a: t('Der deutsche Schwerpunkt Marketing: modernes Marketing mit KI, MarTech und Agentic Marketing, dazu Praxisprojekte mit Unternehmen aus der Region.', 'The German marketing major: modern marketing with AI, MarTech and agentic marketing, plus hands-on projects with regional companies.'), acts: [[t('Mehr zum Schwerpunkt', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Marketing & Sales Management (englischer Schwerpunkt)', 'Marketing & Sales Management (English-taught major)'), a: t('Marketing & Sales Management: Marketing- und Vertriebsmanagement auf Englisch, mit internationalen Dual-Degree-Studierenden.', 'Marketing & Sales Management: marketing and sales management in English, with international dual-degree students.'), acts: [[t('Mehr zum Major', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Ich bin unsicher', 'I am not sure'), a: t('Beide führen ins moderne Marketing; der englische Major bringt zusätzlich Vertrieb und internationale Kommilitonen. Der Vergleich auf der Seite hilft bei der Entscheidung.', 'Both lead into modern marketing; the English major adds sales and international classmates. The comparison on the page helps you decide.'), acts: [[t('Zum Vergleich', 'Comparison'), 'schwerpunkt/index.html']] }
        ] },
      { l: t('Infos zu Prof. Fuchs', 'About Prof. Fuchs'), s: t('Werdegang, Forschung, Bücher', 'Background, research, books'), go: 'ueber-mich/index.html' }
    ]
  };

  const card = document.getElementById('wizard');
  if (card) {
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const L = o => `<span class="de-only">${esc(o.de)}</span><span class="en-only">${esc(o.en)}</span>`;
    const byId = {}; TREE.opts.forEach(o => { if (o.id) byId[o.id] = o; });
    let path = [];

    const render = () => {
      const node = path.length ? path[path.length - 1] : TREE;
      const crumbs = path.map(p => `<span class="wz-chip">${L(p.l)}</span>`).join('<span class="wz-sep">›</span>');
      let html = `<div class="wz-top"><span class="form-card__kicker">${path.length ? crumbs : L(t('Grund Ihrer Anfrage', 'Reason for your request'))}</span>`
        + (path.length ? `<button type="button" class="link-change wz-back">← ${L(t('Zurück', 'Back'))}</button>` : '') + '</div>';
      if (node.a) {
        html += `<p class="wz-answer">${L(node.a)}</p>` + (node.form ? ACCESS_FORM : '') + `<div class="wz-acts">`
          + node.acts.map((a, i) => `<a class="btn ${i ? 'btn--line' : 'btn--blue'} btn--md" href="${esc(a[1])}"${a[2] ? ' target="_blank" rel="noopener"' : ''}>${L(a[0])} ${a[2] ? '↗' : '→'}</a>`).join('')
          + `</div><button type="button" class="link-change wz-restart">${L(t('Anderes Anliegen', 'Other request'))}</button>`;
      } else {
        html += `<div class="form-card__q">${L(node.q)}</div><div class="opt-list">`
          + node.opts.map((o, i) => o.sep ? `<div class="wz-sep-row">${L(o.sep)}</div>` : `<button type="button" class="opt" data-i="${i}"><span class="opt__body"><span class="opt__title">${L(o.l)}</span>${o.s ? `<span class="opt__text">${L(o.s)}</span>` : ''}</span><span class="opt__arrow" aria-hidden="true">→</span></button>`).join('')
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
