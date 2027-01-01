/* Oussema Gassara — portfolio behaviour (plain JavaScript, no dependencies) */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Contact details. The same e-mail, WhatsApp, LinkedIn and GitHub links are
     written in index.html so they work without JavaScript; keep both in sync.
     Leave email or whatsapp empty to take that card off the page (the footer
     then shows the LinkedIn address instead of the e-mail).
     whatsapp: international number, digits only.
     ------------------------------------------------------------------------ */
  var CONTACT = {
    github: 'https://github.com/oussema-gassara',
    linkedin: 'https://www.linkedin.com/in/oussema-gassara-931952407/',
    email: 'ogassara1952@gmail.com',
    whatsapp: '21692058885'
  };

  /* ------------------------------------------------------------------------
     English copy. French lives in index.html and is read from the page.
     ------------------------------------------------------------------------ */
  var EN = {
    'skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.home': 'Oussema Gassara, back to top',
    'lang.label': 'Site language',
    'nav.work': 'Projects',
    'nav.skills': 'Skills',
    'nav.process': 'Process',
    'nav.about': 'About',
    'nav.cta': 'Contact me',
    'nav.status': 'Open to internships',

    'hero.eyebrow': 'Full-stack, cloud and AI · Seeking a final-year internship',
    'hero.title': 'I build, secure and deploy web applications.',
    'hero.cta1': 'View my GitHub',
    'hero.cta2': 'See the projects',
    'hero.md': 'AI agent or recruiter in a hurry? Read portfolio.md',

    'marquee.label': 'Areas of work',
    'marquee.1': 'Full-stack web applications',
    'marquee.2': 'Docker deployment',
    'marquee.3': 'Secure authentication',
    'marquee.4': 'IoT dashboards',
    'marquee.5': 'Anomaly detection',
    'marquee.6': 'REST APIs',

    'statement.label': 'What I believe',
    'statement.text': 'An application is only finished once it is secure, <em>deployed</em> and simple to run.',

    'work.title': 'Recent projects',
    'work.intro': 'Three projects with public code on GitHub: an IoT monitoring internship, a transport platform deployed with Docker, and a front-end app.',
    'work.iot.label': 'Internship · IoT monitoring',
    'work.iot.title': 'IoT node dashboard',
    'work.iot.alt': 'ESP32 monitoring screen: system, sensor and network checks',
    'work.wassel.label': 'Academic project · Cloud',
    'work.wassel.title': 'Wassel, transport platform',
    'work.wassel.alt': 'Wassel sign-in page with the tagline “Votre trajet, en toute simplicité”',
    'work.movie.label': 'Personal project · Front end',
    'work.movie.title': 'Movie Night',
    'work.movie.alt': 'Movie Night home page: pick a genre and the time available',
    'work.gh.title': 'All my repositories',
    'work.gh.text': 'Browse the source code of these projects and my other public repositories.',

    'others.title': 'Other projects',
    'others.nparki.text': 'Interactive map of car parks, wheel-clamp zones and impound lots.',
    'others.nparki.api': 'Map API',
    'others.ecom.title': 'E-commerce site',
    'others.ecom.text': 'Responsive catalogue of computer components and gaming accessories, built from reusable components.',
    'others.healthy.text': 'Tracks calories eaten and burned, with meal and exercise recommendations.',
    'others.iris.tag': 'In progress',
    'others.iris.text': 'French-language online shop with a customer area and a secure admin area.',
    'tech.label': 'Technologies',

    'skills.title': 'Skills',
    'skills.intro': 'Four areas I practise in my projects, from code to deployment.',
    'skills.1.title': 'Full-stack web development',
    'skills.1.text': 'React interfaces connected to Node.js and Express REST APIs and a MySQL database, all in JavaScript.',
    'skills.2.title': 'Cloud and DevOps',
    'skills.2.text': 'Applications containerised with Docker Compose and served by Nginx on Ubuntu for reproducible deployment, plus the fundamentals of Azure cloud services.',
    'skills.3.title': 'Application security',
    'skills.3.text': 'JWT authentication, bcrypt-hashed passwords, role-based access control and secrets kept out of the repository.',
    'skills.4.title': 'Data, AI and IoT',
    'skills.4.text': 'Real-time dashboards for ESP32 and Raspberry Pi nodes, with forecasting and anomaly detection in Python.',

    'process.title': 'How I work',
    'process.intro': 'Three steps, from the need to the deployed application.',
    'process.hint': 'Swipe',
    'process.1.title': 'Understand the need',
    'process.1.text': 'I clarify who uses the application and what it must do before writing any code.',
    'process.1.a': 'UML diagrams',
    'process.1.b': 'Prioritised backlog',
    'process.1.c': 'Data model',
    'process.2.title': 'Build in iterations',
    'process.2.text': 'I move in small steps and build security in from the start.',
    'process.2.a': 'Scrum sprints',
    'process.2.b': 'Version control with Git',
    'process.2.c': 'Authentication and roles',
    'process.3.title': 'Deploy and verify',
    'process.3.text': 'I containerise the application and check that it starts somewhere other than my own machine.',
    'process.3.b': 'Role-based access tests',
    'process.3.c': 'Secrets kept out of the repository',

    'stack.title': 'Technologies',
    'stack.intro': 'The tools I use in my projects.',
    'stack.notions': 'Working knowledge',
    'stack.cisco': 'Cisco networking',

    'about.title': '<span class="muted">Software-engineering student,</span> looking for a final-year internship.',
    'about.chip.city': 'Tunis, Tunisia',
    'about.role': 'Third-year bachelor’s student, ISSAT Mateur',
    'about.path': 'My path',
    'about.path.1.title': 'Web, IoT and AI development intern',
    'about.path.1.place': 'Digital Research Center of Sfax (CRNS)',
    'about.path.1.tag': 'Internship',
    'about.path.2.title': 'Bachelor’s degree in computer science, software engineering and information systems',
    'about.path.2.tag': 'Ongoing',
    'about.path.3.title': 'Baccalaureate in experimental sciences',
    'about.path.3.tag': 'Diploma',
    'about.p1': 'I am in the third year of a bachelor’s degree in computer science, on the software engineering and information systems track, at ISSAT Mateur. I live in Tunis, Tunisia.',
    'about.p2': 'I like taking a project all the way: understanding the need, building the interface and the API, securing access, then containerising everything so that it starts with one command.',
    'about.p3': 'I am looking for a final-year (PFE) internship in full-stack development, cloud and DevOps, or data and AI.',
    'about.langs': 'Languages',
    'about.lang.ar': 'Arabic',
    'about.lang.ar.lvl': 'native',
    'about.lang.fr': 'French',
    'about.lang.fr.lvl': 'fluent',
    'about.lang.en': 'English',
    'about.lang.en.lvl': 'bilingual',

    'certs.title': 'Certifications and courses',
    'certs.link': 'View on LinkedIn',
    'certs.az.issuer': 'DataCamp · exam preparation',

    'contact.title': 'Have an internship to offer?',
    'contact.text': 'I am available for a final-year internship from January to May 2027. Reach me by email, on WhatsApp or on LinkedIn.',
    'contact.place': 'Tunis, Tunisia',
    'contact.li.text': 'To talk about an internship offer or a project.',
    'contact.li.btn': 'Message me on LinkedIn',
    'contact.gh.text': 'To browse the code behind my projects.',
    'contact.gh.btn': 'Open GitHub',
    'contact.mail.title': 'Email',
    'contact.mail.text': 'To send me an offer or a question.',
    'contact.mail.btn': 'Send an email',
    'contact.wa.text': 'For a quick chat.',
    'contact.wa.btn': 'Message me on WhatsApp',

    'footer.tagline': 'Full-stack web applications, secured and deployed.',
    'footer.social': 'Social',
    'footer.menu.label': 'Footer menu',
    'footer.certs': 'Certifications',
    'footer.avail': 'Availability',
    'footer.avail.1': 'Available for a final-year internship',
    'footer.avail.2': 'January – May 2027',
    'footer.loc': 'Based in Tunis, Tunisia',
    'footer.copy': '© 2027 Oussema Gassara. Built with HTML, CSS and JavaScript.',

    'dlg.iot.text': 'Web application built during an internship at the Digital Research Center of Sfax (CRNS) to monitor ESP32 and Raspberry Pi nodes remotely.',
    'dlg.iot.a': 'Node status visible in real time from a dashboard, with no site visit needed.',
    'dlg.iot.b': 'Forecasting of readings and detection of abnormal behaviour to anticipate failures.',
    'dlg.iot.c': 'Remote diagnostics behind routes protected by JWT and bcrypt.',
    'dlg.wassel.text': 'Multi-tier transport application built in a pair for the cloud virtualisation module at ISSAT Mateur.',
    'dlg.wassel.a': 'Seat booking with a QR-code ticket.',
    'dlg.wassel.b': 'API secured for the administrator, customer and driver roles with JWT, bcrypt and role-based access control.',
    'dlg.wassel.c': 'Containerised deployment with Docker Compose on Ubuntu: one-command start-up, and data kept after a restart.',
    'dlg.wassel.d': 'Project framed with Scrum and UML.',
    'dlg.movie.text': 'Front-end app that suggests a random film based on the chosen genre and running time.',
    'dlg.movie.a': 'Filters by genre and running time.',
    'dlg.movie.b': 'Detail sheet in a modal window.',
    'dlg.movie.c': 'Simulated invitation form.',
    'dlg.movie.js': 'Vanilla JavaScript',
    'dlg.code': 'View the code',
    'dlg.close': 'Close'
  };

  /* Strings that only exist in scripts (button states, document metadata) */
  var UI = {
    fr: {
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      copy: 'Copier',
      copied: 'Copié',
      copyFail: 'Copie impossible',
      showAll: 'Tout afficher',
      showLess: 'Réduire',
      steps: 'Étapes de la méthode',
      email: 'E-mail'
    },
    en: {
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'Copy failed',
      showAll: 'Show all',
      showLess: 'Collapse',
      steps: 'Process steps',
      email: 'Email',
      title: 'Oussema Gassara — Full-stack, cloud and AI developer',
      description: 'Portfolio of Oussema Gassara, software-engineering student at ISSAT Mateur: full-stack JavaScript web applications, Docker deployment, application security, IoT and AI. Looking for a final-year internship in Tunis.'
    }
  };

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { lang: 'fr', menuOpen: false, deckOpen: false };

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function debounce(fn, wait) {
    var t;
    return function () { clearTimeout(t); t = setTimeout(fn, wait); };
  }

  /* ------------------------------------------------------------------------
     Language: French by default, English on demand (kept in memory only)
     ------------------------------------------------------------------------ */
  var FR = {};
  var textNodes = $$('[data-i18n]');
  var attrNodes = $$('[data-i18n-attr]').map(function (el) {
    var pairs = el.getAttribute('data-i18n-attr').split(';').map(function (part) {
      var i = part.indexOf(':');
      return i < 0 ? null : { attr: part.slice(0, i).trim(), key: part.slice(i + 1).trim() };
    }).filter(Boolean);
    return { el: el, pairs: pairs };
  });

  textNodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (!(key in FR)) FR[key] = el.innerHTML;
  });
  attrNodes.forEach(function (item) {
    item.pairs.forEach(function (p) {
      if (!(p.key in FR)) FR[p.key] = item.el.getAttribute(p.attr);
    });
  });

  var metaDesc = $('meta[name="description"]');
  UI.fr.title = doc.title;
  UI.fr.description = metaDesc ? metaDesc.getAttribute('content') : '';

  var langButtons = $$('.lang__btn');

  function applyLang(lang, updateUrl) {
    state.lang = lang === 'en' ? 'en' : 'fr';
    var dict = state.lang === 'en' ? EN : FR;

    textNodes.forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (value != null) el.innerHTML = value;
    });
    attrNodes.forEach(function (item) {
      item.pairs.forEach(function (p) {
        if (dict[p.key] != null) item.el.setAttribute(p.attr, dict[p.key]);
      });
    });

    root.lang = state.lang;
    doc.title = UI[state.lang].title;
    if (metaDesc) metaDesc.setAttribute('content', UI[state.lang].description);
    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
    });

    refreshLabels();
    splitStatement();
    buildMarquee();
    markScroller();

    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        if (state.lang === 'fr') url.searchParams.delete('lang');
        else url.searchParams.set('lang', state.lang);
        window.history.replaceState(null, '', url.toString());
      } catch (err) { /* sandboxed previews may block the History API */ }
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.getAttribute('data-lang');
      if (next !== state.lang) applyLang(next, true);
    });
  });

  /* ------------------------------------------------------------------------
     Navigation: scrolled state, mobile menu, active section
     ------------------------------------------------------------------------ */
  var header = $('.site-header');
  var nav = $('#nav');
  var navToggle = $('.nav__toggle');
  var spyLinks = $$('.nav__links a[data-spy]');
  var spySections = spyLinks.map(function (a) { return doc.getElementById(a.getAttribute('data-spy')); });

  function setMenu(open, focusToggle) {
    state.menuOpen = open;
    header.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? UI[state.lang].menuClose : UI[state.lang].menuOpen);
    if (!open && focusToggle) navToggle.focus();
  }

  navToggle.addEventListener('click', function () { setMenu(!state.menuOpen); });
  $$('.nav__menu a').forEach(function (a) {
    a.addEventListener('click', function () { if (state.menuOpen) setMenu(false); });
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.menuOpen) setMenu(false, true);
  });
  doc.addEventListener('click', function (e) {
    if (state.menuOpen && !header.contains(e.target)) setMenu(false);
  });

  function updateNav() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    var scrollable = root.scrollHeight - window.innerHeight;
    header.style.setProperty('--progress', scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1).toFixed(4) : '0');
    var line = window.innerHeight * 0.4;
    var current = -1;
    spySections.forEach(function (section, i) {
      if (!section) return;
      var r = section.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) current = i;
    });
    spyLinks.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  /* ------------------------------------------------------------------------
     Marquee: duplicate the list so the loop has no seam
     ------------------------------------------------------------------------ */
  var marqueeTrack = $('.marquee__track');

  function buildMarquee() {
    if (!marqueeTrack) return;
    $$('.marquee__group[aria-hidden="true"]', marqueeTrack).forEach(function (n) { n.remove(); });
    marqueeTrack.classList.remove('is-running');
    if (reduceMotion) return;

    var first = $('.marquee__group', marqueeTrack);
    marqueeTrack.classList.add('is-running');
    var width = first.getBoundingClientRect().width;
    if (!width) { marqueeTrack.classList.remove('is-running'); return; }

    var copies = Math.max(1, Math.ceil(window.innerWidth / width));
    for (var i = 0; i < copies; i++) {
      var clone = first.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      $$('[data-i18n]', clone).forEach(function (n) { n.removeAttribute('data-i18n'); });
      marqueeTrack.appendChild(clone);
    }
    marqueeTrack.style.setProperty('--mw', width + 'px');
    marqueeTrack.style.setProperty('--md', Math.round(width / 50) + 's');
  }

  /* ------------------------------------------------------------------------
     Statement: words brighten as the sentence scrolls into view
     ------------------------------------------------------------------------ */
  var statement = $('.statement__text');
  var words = [];

  function splitStatement() {
    if (!statement) return;
    var frag = doc.createDocumentFragment();
    Array.prototype.slice.call(statement.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/([ \n\t]+)/).forEach(function (part) {
          if (!part) return;
          if (/^[ \n\t]+$/.test(part)) {
            frag.appendChild(doc.createTextNode(' '));
          } else {
            var span = doc.createElement('span');
            span.className = 'w';
            span.textContent = part;
            frag.appendChild(span);
          }
        });
      } else if (node.nodeType === 1) {
        node.classList.add('w');
        frag.appendChild(node);
      }
    });
    statement.textContent = '';
    statement.appendChild(frag);
    words = $$('.w', statement);
    updateStatement();
  }

  function updateStatement() {
    if (!words.length || reduceMotion) return;
    var r = statement.getBoundingClientRect();
    var vh = window.innerHeight;
    var from = vh * 0.92;
    var to = vh * 0.46 - r.height / 2;
    var p = clamp((from - r.top) / Math.max(1, from - to), 0, 1);
    var n = words.length;
    words.forEach(function (w, i) {
      var local = clamp((p * (n + 2) - i) / 2, 0, 1);
      w.style.opacity = (0.18 + 0.82 * local).toFixed(3);
    });
  }

  /* ------------------------------------------------------------------------
     Skills: earlier cards shrink slightly as later cards slide over them
     ------------------------------------------------------------------------ */
  var stackWraps = $$('.stack-wrap');
  var stackCards = stackWraps.map(function (w) { return $('.stack-card', w); });
  var desktop = window.matchMedia ? window.matchMedia('(min-width: 768px)') : { matches: true };

  function updateStack() {
    if (!stackWraps.length) return;
    if (reduceMotion || !desktop.matches) {
      stackCards.forEach(function (card) { card.style.removeProperty('--s'); });
      return;
    }
    var stickTop = parseFloat(window.getComputedStyle(stackWraps[0]).top) || 112;
    var progress = stackWraps.map(function (wrap) {
      var r = wrap.getBoundingClientRect();
      return clamp(1 - (r.top - stickTop) / Math.max(1, r.height), 0, 1);
    });
    stackCards.forEach(function (card, i) {
      var covered = 0;
      for (var j = i + 1; j < progress.length; j++) covered += progress[j];
      card.style.setProperty('--s', (1 - 0.035 * covered).toFixed(4));
    });
  }

  /* ------------------------------------------------------------------------
     Process: the step list scrolls sideways on small screens
     ------------------------------------------------------------------------ */
  var scroller = $('#steps-scroller');

  function markScroller() {
    if (!scroller) return;
    if (scroller.scrollWidth > scroller.clientWidth + 4) {
      scroller.setAttribute('tabindex', '0');
      scroller.setAttribute('role', 'region');
      scroller.setAttribute('aria-label', UI[state.lang].steps);
    } else {
      scroller.removeAttribute('tabindex');
      scroller.removeAttribute('role');
      scroller.removeAttribute('aria-label');
    }
  }

  /* ------------------------------------------------------------------------
     About: the path cards start as a deck and can be spread out
     ------------------------------------------------------------------------ */
  var deck = $('#path-deck');
  var deckToggle = $('.path__toggle');
  var deckLabel = $('.path__toggle-label');

  function setDeck(open) {
    state.deckOpen = open;
    deck.classList.toggle('is-collapsed', !open);
    deck.classList.toggle('is-open', open);
    deckToggle.setAttribute('aria-expanded', String(open));
    deckLabel.textContent = open ? UI[state.lang].showLess : UI[state.lang].showAll;
  }

  if (deck && deckToggle) {
    deckToggle.hidden = false;
    deck.classList.add('is-collapsed');
    deckToggle.setAttribute('aria-expanded', 'false');
    deckToggle.addEventListener('click', function () { setDeck(!state.deckOpen); });
  }

  /* ------------------------------------------------------------------------
     Project dialogs
     ------------------------------------------------------------------------ */
  $$('[data-dialog]').forEach(function (link) {
    var dialog = doc.getElementById(link.getAttribute('data-dialog'));
    if (!dialog || typeof dialog.showModal !== 'function') return;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      dialog.showModal();
      var body = $('.dialog__body', dialog);
      if (body) body.scrollTop = 0;
    });
  });

  $$('dialog.dialog').forEach(function (dialog) {
    $$('[data-close]', dialog).forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.close(); });
    });
    dialog.addEventListener('click', function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
  });

  /* ------------------------------------------------------------------------
     Contact slots and copy button
     ------------------------------------------------------------------------ */
  var copyBtn = $('#copy-btn');
  var copyLabel = $('.copy__label');
  var copyValue = $('#copy-value');
  var copyHeading = $('#copy-label');
  var copyTimer;

  /* The footer label and the copy button always follow the address that is
     actually shown on the page, so they can never disagree with it. */
  function copyHref() {
    return copyValue ? (copyValue.getAttribute('href') || '') : '';
  }

  function copyIsMail() {
    return /^mailto:/i.test(copyHref());
  }

  function copyTarget() {
    var href = copyHref();
    if (copyIsMail()) return href.replace(/^mailto:/i, '').split('?')[0];
    return href || (copyValue ? copyValue.textContent : '');
  }

  function setupContact() {
    var digits = String(CONTACT.whatsapp || '').replace(/\D/g, '');
    var mailCard = $('[data-contact="email"]');
    if (mailCard) {
      mailCard.hidden = !CONTACT.email;
      if (CONTACT.email) {
        $('[data-contact-link]', mailCard).setAttribute('href', 'mailto:' + CONTACT.email);
        var mailValue = $('[data-contact-value]', mailCard);
        if (mailValue) mailValue.textContent = CONTACT.email;
      }
    }
    if (copyValue) {
      if (CONTACT.email) {
        copyValue.textContent = CONTACT.email;
        copyValue.setAttribute('href', 'mailto:' + CONTACT.email);
        copyValue.removeAttribute('target');
        copyValue.removeAttribute('rel');
      } else {
        copyValue.textContent = CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
        copyValue.setAttribute('href', CONTACT.linkedin);
        copyValue.setAttribute('target', '_blank');
        copyValue.setAttribute('rel', 'noopener noreferrer');
      }
    }
    var waCard = $('[data-contact="whatsapp"]');
    if (waCard) {
      waCard.hidden = !digits;
      if (digits) $('[data-contact-link]', waCard).setAttribute('href', 'https://wa.me/' + digits);
    }
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var area = doc.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '0';
        area.style.opacity = '0';
        doc.body.appendChild(area);
        area.select();
        var ok = doc.execCommand('copy');
        area.remove();
        if (ok) resolve(); else reject(new Error('copy refused'));
      } catch (err) { reject(err); }
    });
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  if (copyBtn) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      copyToClipboard(copyTarget()).then(function () {
        copyBtn.classList.add('is-done');
        copyLabel.textContent = UI[state.lang].copied;
      }, function () {
        copyLabel.textContent = UI[state.lang].copyFail;
      }).then(function () {
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.classList.remove('is-done');
          copyLabel.textContent = UI[state.lang].copy;
        }, 2200);
      });
    });
  }

  /* Labels that depend on both the language and the current UI state */
  function refreshLabels() {
    if (navToggle) navToggle.setAttribute('aria-label', state.menuOpen ? UI[state.lang].menuClose : UI[state.lang].menuOpen);
    if (deckLabel) deckLabel.textContent = state.deckOpen ? UI[state.lang].showLess : UI[state.lang].showAll;
    if (copyLabel && copyBtn && !copyBtn.classList.contains('is-done')) copyLabel.textContent = UI[state.lang].copy;
    if (copyHeading) copyHeading.textContent = copyIsMail() ? UI[state.lang].email : 'LinkedIn';
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------------------------------
     Scroll and resize
     ------------------------------------------------------------------------ */
  var ticking = false;
  function update() {
    ticking = false;
    updateNav();
    updateStatement();
    updateStack();
  }
  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', debounce(function () {
    if (state.menuOpen && window.innerWidth >= 1280) setMenu(false);
    buildMarquee();
    markScroller();
    update();
  }, 150));

  /* ------------------------------------------------------------------------
     Start
     ------------------------------------------------------------------------ */
  setupContact();

  var initialLang = 'fr';
  try {
    if (new URLSearchParams(window.location.search).get('lang') === 'en') initialLang = 'en';
  } catch (err) { /* keep French */ }

  applyLang(initialLang, false);
  update();

  if (doc.fonts && doc.fonts.ready) {
    doc.fonts.ready.then(function () { buildMarquee(); update(); });
  }
})();
