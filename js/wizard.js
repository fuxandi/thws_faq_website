// Klick-Assistent auf der Startseite: Anliegen -> Folgefrage -> Antwort mit Aktionen
{
  const CAL = 'https://calendly.com/prof_fuchs/sprechstunde';
  const FORM = 'https://calendly.com/d/g7p-6k5-4mf';
  const APPLY = 'https://app.notion.com/p/1471472810d48357a38381fd93acc443';
  const VP = 'https://business.thws.de/fileadmin/share/vlplan_planungsphase_dozenten/fuchsa.html';
  const t = (de, en) => ({ de, en });
  const book = t('Sprechstunde buchen', 'Book office hours');

  // Knoten: q = Frage, opts = Auswahl; Endknoten: a = Antwort, acts = [label, href, extern?]
  const TREE = {
    q: t('Wie kann ich Ihnen helfen?', 'What can I help you with?'),
    opts: [
      { l: t('Sprechstunde', 'Office hours'), s: t('Termin für ein Gespräch', 'Book a conversation'),
        q: t('Worum geht es?', 'What is it about?'),
        opts: [
          { l: t('Frage zu einer Vorlesung', 'Question about a course'), a: t('Gern! Buchen Sie einen Termin und notieren Sie Ihre Frage kurz. Organisatorisches steht oft schon im Moodle-Kurs.', 'Sure! Book a slot and note your question briefly. Organisational details are often already in the Moodle course.'), acts: [[book, 'sprechstunde/index.html']] },
          { l: t('Wahl des Schwerpunkts', 'Choosing a major'), a: t('Lesen Sie zuerst kurz, wie sich der deutsche und der englische Schwerpunkt unterscheiden. Offene Fragen klären wir dann in der Sprechstunde.', 'First have a quick look at how the German and English majors differ. We can then clear up open questions in office hours.'), acts: [[t('Zum Schwerpunkt Marketing', 'Marketing major'), 'schwerpunkt/index.html'], [book, 'sprechstunde/index.html']] },
          { l: t('Abschlussarbeit', 'Thesis'), next: 'thesis' },
          { l: t('Etwas anderes', 'Something else'), a: t('Buchen Sie einfach einen Termin und schreiben Sie kurz dazu, worum es geht.', 'Just book a slot and add a short note on what it is about.'), acts: [[book, 'sprechstunde/index.html']] }
        ] },
      { l: t('Abschlussarbeiten', 'Thesis'), s: t('Bewerbung und Betreuung', 'Application and supervision'), id: 'thesis',
        q: t('Wo stehen Sie gerade?', 'Where are you right now?'),
        opts: [
          { l: t('Ich möchte mich bewerben', 'I want to apply'), a: t('Bewerbungen laufen einmal pro Semester über ein Formular, mit einer ersten Themenidee. Die Runde für das Sommersemester 2027 ist abgeschlossen; die nächste startet vor dem Wintersemester 2027/28.', 'Applications run once per semester via a form, with a first topic idea. The round for summer semester 2027 is closed; the next opens ahead of winter semester 2027/28.'), acts: [[t('Ablauf und Themen ansehen', 'Process and topics'), 'abschlussarbeiten/index.html'], [t('Bewerbungsformular', 'Application form'), APPLY, 1]] },
          { l: t('Ich bin schon angenommen', 'I have been accepted'), a: t('Glückwunsch! Nächster Schritt: Buchen Sie einen Sprechstundentermin und bringen Sie Ihre grobe Zielstellung und erste Literatur mit. Das Bachelor-Seminar begleitet Sie online bis zur Abgabe.', 'Congratulations! Next step: book an office-hour slot and bring your rough objective and first literature. The bachelor seminar guides you online until submission.'), acts: [[book, 'sprechstunde/index.html']] },
          { l: t('Ich schreibe gerade', 'I am writing'), a: t('Für Feedback zu Exposé, Gliederung oder Methode buchen Sie einfach einen Termin. Ab Anmeldung haben Sie fünf Monate, am Ende steht eine kurze Defense.', 'For feedback on your proposal, outline or method, just book a slot. From registration you have five months, followed by a short defense.'), acts: [[book, 'sprechstunde/index.html'], [t('Alles zum Ablauf', 'Full process'), 'abschlussarbeiten/index.html']] }
        ] },
      { l: t('Klausureinsicht', 'Post-exam review'), s: t('Ihre Klausur ansehen', 'Review your exam'),
        a: t('Die Einsicht findet in meinem Büro statt: Raum S.3.11, Sanderring 8a, Würzburg. Buchen Sie dafür einen Termin und wählen Sie „Klausureinsicht“.', 'Reviews take place in my office: room S.3.11, Sanderring 8a, Würzburg. Book a slot and choose “Post-exam review”.'),
        acts: [[t('Termin für Klausureinsicht', 'Book a review'), FORM, 1]] },
      { l: t('Zugang eLearning', 'Access to eLearning'), s: t('Moodle-Kurs fehlt', 'Missing Moodle course'),
        q: t('Um welchen Kurs geht es?', 'Which course is it?'),
        opts: [
          { l: t('Marketing (Grundstudium)', 'Marketing (foundation)'), a: t('Der Kurs ist in den ersten drei Wochen des Semesters offen, Sie können sich selbst einschreiben. Danach ist er geschlossen. Haben Sie die Frist verpasst, fragen Sie den Zugang hier an.', 'The course is open for self-enrolment in the first three weeks of the semester and closed afterwards. If you missed it, request access here.'), acts: [[t('Zugang anfragen', 'Request access'), FORM, 1]] },
          { l: t('Schwerpunkt Marketing', 'Marketing major'), a: t('Im Schwerpunkt trage ich alle Teilnehmenden zu Semesterbeginn selbst ein. Sie müssen nichts tun. Fehlen Sie trotzdem, melden Sie sich hier.', 'In the major I enrol all participants myself at the start of the semester. You do not need to do anything. If you are still missing, let me know here.'), acts: [[t('Zugang anfragen', 'Request access'), FORM, 1]] },
          { l: t('Anderer Kurs', 'Another course'), a: t('Fragen Sie den Zugang einfach hier an und nennen Sie den Kurs.', 'Just request access here and name the course.'), acts: [[t('Zugang anfragen', 'Request access'), FORM, 1]] }
        ] },
      { l: t('Vorlesungen', 'Lectures'), s: t('Was ich lehre', 'What I teach'),
        q: t('Welches Semester?', 'Which semester?'),
        opts: [
          { l: t('Wintersemester', 'Winter semester'), a: t('Digitales Marketing mit Projektgruppe, Sales Management / CRM, Marketing (Grundstudium), Principles of Marketing und das Bachelor-Seminar.', 'Digital Marketing with project group, Sales Management / CRM, Marketing (foundation), Principles of Marketing and the bachelor seminar.'), acts: [[t('Vorlesungen ansehen', 'See courses'), 'lehre/index.html#wintersemester'], [t('Vorlesungsplan', 'Timetable'), VP, 1]] },
          { l: t('Sommersemester', 'Summer semester'), a: t('Marketing (Grundstudium), Marketingkommunikation, Markt- und Konsumforschung und das Bachelor-Seminar.', 'Marketing (foundation), Marketing Communications, Market and Consumer Research and the bachelor seminar.'), acts: [[t('Vorlesungen ansehen', 'See courses'), 'lehre/index.html#sommersemester'], [t('Vorlesungsplan', 'Timetable'), VP, 1]] }
        ] },
      { l: t('Schwerpunkt Marketing', 'Marketing major'), s: t('Auf Deutsch oder Englisch', 'In German or English'),
        q: t('Welche Variante interessiert Sie?', 'Which version interests you?'),
        opts: [
          { l: t('Auf Deutsch', 'In German'), a: t('Der deutsche Schwerpunkt Marketing: modernes Marketing mit KI, MarTech und Agentic Marketing, dazu Praxisprojekte mit Unternehmen aus der Region.', 'The German marketing major: modern marketing with AI, MarTech and agentic marketing, plus hands-on projects with regional companies.'), acts: [[t('Mehr zum Schwerpunkt', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Auf Englisch', 'In English'), a: t('Marketing & Sales Management: Marketing- und Vertriebsmanagement auf Englisch, mit internationalen Dual-Degree-Studierenden.', 'Marketing & Sales Management: marketing and sales management in English, with international dual-degree students.'), acts: [[t('Mehr zum Major', 'More on the major'), 'schwerpunkt/index.html']] },
          { l: t('Ich bin unsicher', 'I am not sure'), a: t('Beide führen ins moderne Marketing; der englische Major bringt zusätzlich Vertrieb und internationale Kommilitonen. Schauen Sie sich den Vergleich an oder sprechen Sie mich an.', 'Both lead into modern marketing; the English major adds sales and international classmates. Look at the comparison or talk to me.'), acts: [[t('Zum Vergleich', 'Comparison'), 'schwerpunkt/index.html'], [book, 'sprechstunde/index.html']] }
        ] },
      { l: t('Über mich', 'About me'), s: t('Wer ich bin', 'Who I am'), go: 'ueber-mich/index.html' }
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
        html += `<p class="wz-answer">${L(node.a)}</p><div class="wz-acts">`
          + node.acts.map((a, i) => `<a class="btn ${i ? 'btn--line' : 'btn--blue'} btn--md" href="${esc(a[1])}"${a[2] ? ' target="_blank" rel="noopener"' : ''}>${L(a[0])} ${a[2] ? '↗' : '→'}</a>`).join('')
          + `</div><button type="button" class="link-change wz-restart">${L(t('Anderes Anliegen', 'Other request'))}</button>`;
      } else {
        html += `<div class="form-card__q">${L(node.q)}</div><div class="opt-list">`
          + node.opts.map((o, i) => `<button type="button" class="opt" data-i="${i}"><span class="opt__body"><span class="opt__title">${L(o.l)}</span>${o.s ? `<span class="opt__text">${L(o.s)}</span>` : ''}</span><span class="opt__arrow" aria-hidden="true">→</span></button>`).join('')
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
