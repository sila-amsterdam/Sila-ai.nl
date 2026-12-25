/* Gedeeld taalbestand (NL/EN).
   1. Onthoudt de gekozen taal, zodat Engels Engels blijft op de volgende pagina.
   2. Vertaalt de losse stukken die niet in het vertaalobject van een pagina zitten:
      paginatitel, alt-teksten, schermlezerlabels, voorbeeldteksten en het mobiele menu.
   Zichtbare paginatekst hoort in het vertaalobject van de pagina zelf. */
(function () {
  var EN = {
    'Getekende illustratie van twee collega\'s die samen formulieren sorteren naast een laptop': 'Drawn illustration of two colleagues sorting forms together next to a laptop',
    'Welke processen lenen zich voor automatisering met AI? | Sila': 'Which processes are suitable for automation with AI? | Sila',
    /* menu en losse tekst */
    'Terug': 'Back',
    'Diensten': 'Services',
    'Over ons': 'About',
    'Referenties': 'References',
    'Artikelen': 'Articles',
    'Nieuwsbrief': 'Newsletter',
    'Sila: AI Transformatiepartner Nederland voor MKB': 'Sila: AI transformation partner for Dutch SMEs',
    'AVG Compliant': 'GDPR Compliant',
    'RAG Systemen': 'RAG Systems',

    /* labels, alt-teksten en voorbeeldteksten */
    'Taalwissel': 'Language switch',
    'Hoofdnavigatie': 'Main navigation',
    'Paginavoettekst': 'Page footer',
    'Kruimelpad': 'Breadcrumb',
    'Menu openen': 'Open menu',
    'Mobiel menu': 'Mobile menu',
    'Sluiten': 'Close',
    'Vorige': 'Previous',
    'Volgende': 'Next',
    'Verder lezen': 'Read more',
    'Terug naar hoofdpagina': 'Back to home page',
    'AI Reis Fases': 'AI journey phases',
    'Uitgelichte diensten': 'Featured services',
    'Privacy en veiligheid': 'Privacy and security',
    'AI-effectiviteitsindicator': 'AI effectiveness indicator',
    'Teamgrootte': 'Team size',
    'Uren verloren per persoon per dag': 'Hours lost per person per day',
    'Bruto uurkosten': 'Gross hourly cost',
    'Voornaam': 'First name',
    'Achternaam': 'Last name',
    'E-mailadres': 'Email address',
    'jouw@email.com': 'you@email.com',
    'naam@bedrijf.nl': 'name@company.com',
    'Jouw bedrijf': 'Your company',
    'Vertel ons kort waarmee we je kunnen helpen...': 'Briefly tell us how we can help you...',
    'Over Sila': 'About Sila',
    'Over Sila, hero': 'About Sila, introduction',
    'Over Jamal Allam': 'About Jamal Allam',
    'Andere diensten van Sila': 'Other Sila services',
    'Jamal Allam presenteert op het podium': 'Jamal Allam presenting on stage',
    'Jamal Allam in gesprek met het publiek': 'Jamal Allam talking with the audience',
    'Cijfers': 'Figures',
    'Certificeringen': 'Certifications',
    'Samenwerken': 'Work together',
    'Advies, hero': 'Advisory, introduction',
    'Educatie, hero': 'Education, introduction',
    'Implementatie, hero': 'Implementation, introduction',
    'Beheer, hero': 'Management, introduction',
    'Veelgestelde vragen': 'Frequently asked questions',
    'Onze workshops en cursussen': 'Our workshops and courses',
    'Wat je krijgt': 'What you get',
    'Op maat': 'Tailor-made',
    'Projecten': 'Projects',
    'Jouw AI-systeem': 'Your AI system',
    'Sila AI-systeem verbindt je tools met elkaar': 'Sila AI system connects your tools',
    'Beheer na oplevering': 'Management after delivery',
    'Centraal AI-systeem voor een organisatie': 'Central AI system for an organisation',
    'API-integraties': 'API integrations',
    'Websites en Landingspagina\'s': 'Websites and landing pages',
    'Dashboard Automatiseringen': 'Dashboard automations',
    'Case study navigatie': 'Case study navigation',

    /* illustraties kennisbank */
    'Getekende illustratie van mensen die samen een AI-plan bespreken': 'Drawing of people discussing an AI plan together',
    'Getekende illustratie van drie collega\'s die samen naar een laptop kijken': 'Drawing of three colleagues looking at a laptop together',
    'Getekende illustratie van drie mensen die samen een plan doornemen aan tafel': 'Drawing of three people going through a plan at a table',
    'Getekende illustratie van drie mensen die samen naar een laptop kijken': 'Drawing of three people looking at a laptop together',
    'Getekende illustratie van drie collega\'s die samen een verslag controleren naast een laptop': 'Drawing of three colleagues checking a report next to a laptop',
    'Getekende illustratie van iemand die aan een bureau een automatisering op een scherm bekijkt': 'Drawing of someone at a desk looking at an automation on a screen',
    'Getekende illustratie van een team dat een AI-proef in het dagelijkse werk bespreekt': 'Drawing of a team discussing an AI pilot in their daily work',

    /* paginatitels */
    'Sila | AI Transformatiepartner Nederland | AI-advies voor MKB': 'Sila | AI Transformation Partner Netherlands | AI advice for SMEs',
    'Over Sila | Jamal Allam | AI Specialist Amsterdam | AI-transformatiepartner Nederland': 'About Sila | Jamal Allam | AI Specialist Amsterdam | AI transformation partner',
    'AI Consultancy Nederland | Strategisch AI-advies voor MKB | Sila': 'AI Consultancy Netherlands | Strategic AI advice for SMEs | Sila',
    'AI Workshops Nederland | AI Leren voor MKB en Zelfstandigen | Sila': 'AI Workshops Netherlands | Learning AI for SMEs and freelancers | Sila',
    'AI Implementatie Nederland | Chatbots en AI-automatisering voor MKB | Sila': 'AI Implementation Netherlands | Chatbots and AI automation for SMEs | Sila',
    'Contact | AI Consultant inschakelen | Sila AI-transformatiepartner Nederland': 'Contact | Hire an AI consultant | Sila AI transformation partner',
    'AI Beheer & Onderhoud MKB | Blijft draaien, blijft kloppen | Sila': 'AI Management & Maintenance for SMEs | Keeps running, stays accurate | Sila',
    'Artikelen over AI | Sila': 'Articles about AI | Sila',
    'AI-strategie consultant: wanneer helpt die jouw bedrijf? | Sila': 'AI strategy consultant: when can one help your business? | Sila',
    'AI Consultancy of AI Workshop? Kies Slim | Sila': 'AI consultancy or AI workshop? Choose wisely | Sila',
    'AI-transformatiepartner: wat is het en wanneer nodig? | Sila': 'AI transformation partner: what is it and when do you need one? | Sila',
    'AI-bureau kiezen: waar let je op? | Sila': 'Choosing an AI agency: what to look for | Sila',
    'Een AI-vaardig team bouwen zonder dat iedereen developer wordt | Sila': 'Building an AI-capable team without turning everyone into a developer | Sila',
    'AI-automatisering MKB: wat kun je automatiseren? | Sila': 'AI automation for SMEs: what can you automate? | Sila',
    'Van pilot naar productie: zo voorkom je AI-stilstand | Sila': 'From pilot to production: how to avoid AI stalling | Sila'
  };

  var ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  var KEY = 'sila-lang';
  var html = document.documentElement;
  var originals = [];              /* wat we vervangen hebben, om terug te kunnen naar NL */

  function swap(read, write) {
    var value = read();
    var trimmed = value && value.trim();
    if (!trimmed || !EN.hasOwnProperty(trimmed)) return;
    var next = value.replace(trimmed, EN[trimmed]);
    originals.push({ read: read, write: write, nl: value, en: next });
    write(next);
  }

  function toEnglish() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [], node;
    while ((node = walker.nextNode())) {
      if (!/^(SCRIPT|STYLE)$/.test(node.parentNode.nodeName)) nodes.push(node);
    }
    nodes.forEach(function (n) {
      swap(function () { return n.nodeValue; }, function (v) { n.nodeValue = v; });
    });
    document.querySelectorAll('[aria-label],[alt],[title],[placeholder]').forEach(function (el) {
      ATTRS.forEach(function (a) {
        swap(function () { return el.getAttribute(a); }, function (v) { el.setAttribute(a, v); });
      });
    });
    swap(function () { return document.title; }, function (v) { document.title = v; });
  }

  function toDutch() {
    originals.forEach(function (o) { if (o.read() === o.en) o.write(o.nl); });
    originals = [];
  }

  function apply() { if (html.lang === 'en') toEnglish(); else toDutch(); }

  new MutationObserver(apply).observe(html, { attributes: true, attributeFilter: ['lang'] });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.lang-btn[data-lang]');
    if (!btn) return;
    try { localStorage.setItem(KEY, btn.getAttribute('data-lang')); } catch (err) {}
  });

  var wanted = new URLSearchParams(location.search).get('lang');
  if (wanted !== 'nl' && wanted !== 'en') {
    try { wanted = localStorage.getItem(KEY); } catch (err) { wanted = null; }
  }
  var button = wanted && document.querySelector('.lang-btn[data-lang="' + wanted + '"]');
  /* Engels altijd opnieuw toepassen: sommige pagina's vertalen voordat alles geladen is. */
  if (button && (wanted === 'en' || html.lang !== wanted)) button.click();
  else apply();
})();
