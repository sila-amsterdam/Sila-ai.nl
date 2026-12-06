// Vragenlijst nieuwe klant voor de besloten pagina /toposadmin (tab Vragenlijst).
// De vragen staan hier op een plek: de pagina bouwt er het formulier van en Sales/Topos/scripts/vragenlijst_pdf.js de PDF.
// Uitvoer: een intake-object dat n8n (actie intake_indienen) in tab Intake zet en dat nieuwe_klant.py leest.
(function (root) {
'use strict';
// Soort veld: k = veld in de klantenlijst, o = schakelaar (tab Onderdelen), r = regel (tab Regels), p = planning.
const JN=[['ja','Ja'],['nee','Nee']];
const S=[
{id:'bedrijf',t:'1. Over uw bedrijf',s:'Wie bent u en wat doet u? Hiermee leert de schrijver uw bedrijf kennen.',v:[
 {k:'klant',t:'text',q:'Korte naam van uw bedrijf',h:'Zoals u het in een zin zou noemen, bijvoorbeeld Kleidi. Gebruikt voor mappen en bestanden.',req:1},
 {k:'bedrijfsnaam',t:'text',q:'Volledige bedrijfsnaam',req:1},
 {k:'website',t:'url',q:'Website',h:'Beginnend met https://',req:1},
 {k:'vakgebied',t:'text',q:'Vakgebied in één of twee woorden',h:'Bijvoorbeeld WordPress, boekhouding of fysiotherapie.',req:1},
 {k:'omschrijving',t:'text',q:'Wat voor bedrijf bent u?',h:'Eén regel, bijvoorbeeld: een Nederlands webbureau.',req:1},
 {k:'diensten kort',t:'textarea',q:'Uw diensten',h:'Schrijf ze op, gescheiden door komma\'s.',req:1},
 {k:'collega aanbieders',t:'textarea',q:'Wie zijn uw collega\'s of concurrenten (soort bedrijven)?',h:'Bijvoorbeeld: webbureaus, SEO-bureaus. Hiermee kiest de schrijver geen bronnen van directe concurrenten.'},
 {k:'omschrijving Engels',t:'text',q:'Dezelfde omschrijving in het Engels',h:'Alleen nodig als er Engelse bronnen worden gebruikt. Leeg laten mag.',show:a=>a.taal==='Engels'||a.zoektaal&&a.zoektaal!=='nl/nl'}]},
{id:'schrijf',t:'2. Hoe moeten de artikelen klinken?',s:'Taal, toon en lengte.',v:[
 {k:'taal',t:'keuze',o:[['Nederlands','Nederlands'],['Engels','Engels']],def:'Nederlands',q:'In welke taal worden de artikelen geschreven?',req:1},
 {k:'aanspreekvorm',t:'keuze',o:[['jij','Jij (informeel)'],['u','U (formeel)']],def:'jij',q:'Hoe spreken we uw lezers aan?',req:1,show:a=>a.taal!=='Engels'},
 {k:'minimaal aantal woorden',t:'number',def:'900',q:'Minimaal aantal woorden per artikel',h:'Korter wordt afgekeurd.',req:1},
 {k:'maximaal aantal woorden',t:'number',def:'1500',q:'Maximaal aantal woorden per artikel',req:1},
 {o:'Testimonial',t:'keuze',o2:JN,def:'nee',q:'Een plek voor een klantcitaat in het artikel?'},
 {o:'FAQ',t:'keuze',o2:JN,def:'ja',q:'Een vraag-en-antwoordblok onderaan elk artikel?',h:'Goed voor vindbaarheid in Google en AI-zoekmachines.'},
 {o:'Wist je dat',t:'keuze',o2:JN,def:'nee',q:'Een kort kader "Wist je dat?" in elk artikel?',h:'Twee tot drie zinnen met een opvallend feit.'},
 {o:'Redactieronde',t:'keuze',o2:JN,def:'nee',q:'Een extra slag waarin de tekst strakker en leesbaarder wordt gemaakt?',h:'Kost iets meer tijd per artikel.'},
 {o:'Samenhang artikelen zelfde week',t:'keuze',o2:JN,def:'nee',q:'Moeten de artikelen van een week samen een verhaal vertellen?'},
 {o:'Afwisseling met vorige week',t:'keuze',o2:JN,def:'nee',q:'Geen thema herhalen dat vorige week al aan bod kwam?'}]},
{id:'planning',t:'3. Wanneer en hoeveel?',s:'Hoeveel artikelen per week en op welk moment ze geschreven worden.',v:[
 {k:'artikelen per week',t:'number',def:'2',q:'Aantal artikelen per week',h:'Gangbaar zijn 1 tot 3.',req:1},
 {p:'dag',t:'keuze',o:['maandag','dinsdag','woensdag','donderdag','vrijdag'].map(x=>[x,x[0].toUpperCase()+x.slice(1)]),def:'woensdag',q:'Welke dag worden de artikelen klaargezet?',h:'Wij schrijven vroeg in de ochtend, zodat u ze op dezelfde dag kunt bekijken.'},
 {p:'tijd',t:'text',def:'04:00',q:'Eerste starttijd',h:'Elk volgend artikel start een half uur later. Standaard 04:00.'},
 {o:'Extra run via ToposAdmin',t:'keuze',o2:JN,def:'ja',q:'Mag u zelf een extra artikel laten schrijven met een knop?'}]},
{id:'beeld',t:'4. Afbeeldingen',s:'Foto\'s bij de artikelen.',v:[
 {fotos:1,t:'keuze',o:[['geen','Geen'],['een','Eén foto na de inleiding'],['twee','Twee foto\'s']],def:'geen',q:'Hoeveel afbeeldingen per artikel?',h:'Afbeeldingen worden door AI gemaakt. Dit kost extra.'}]},
{id:'meten',t:'5. Meetgegevens',s:'Hiermee bepalen we welke onderwerpen bij u passen op basis van wat bezoekers echt zoeken.',v:[
 {k:'Search Console adres',t:'text',q:'Adres in Google Search Console',h:'Bijvoorbeeld https://www.uwbedrijf.nl/ of sc-domain:uwbedrijf.nl',req:1},
 {k:'Analytics property',t:'text',q:'Google Analytics property-nummer',h:'Alleen cijfers, te vinden bij Beheer, Property-instellingen.',req:1},
 {toegang:1,t:'keuze',o:JN,def:'nee',q:'Hebt u ons toegang gegeven tot Search Console en Analytics?',h:'Wij sturen u het e-mailadres waaraan u toegang moet geven. Zonder toegang kunnen we geen onderwerpen kiezen.'}]},
{id:'bronnen',t:'6. Bronnen en veiligheid',s:'Waar mag de schrijver wel en niet uit putten.',v:[
 {o:'Factcheck',t:'keuze',o2:JN,def:'ja',q:'Een tweede controle van cijfers en namen tegen de bronnen?',h:'Sterk aangeraden.'},
 {o:'Zoektaal en land',t:'keuze',o2:[['nl/nl','Nederlands, Nederland'],['nl/be','Nederlands, België'],['en/gb','Engels, Verenigd Koninkrijk'],['en/us','Engels, Verenigde Staten'],['de/de','Duits, Duitsland']],def:'nl/nl',q:'In welke taal en welk land zoeken we bronnen?'},
 {o:'Bronnen niet ouder dan',t:'number',def:'',q:'Bronnen niet ouder dan (jaren)',h:'Leeg laten voor geen grens.'},
 {o:'Alleen toegestane bronnen',t:'keuze',o2:JN,def:'nee',q:'Alleen bronnen van een lijst die u zelf opgeeft?',h:'Strenger, maar de artikelen kunnen dan minder variatie hebben.'},
 {r:'toegestane bron',t:'list',q:'Websites die als bron toegestaan zijn',h:'Eén per regel, bijvoorbeeld cbs.nl',show:a=>a['o:Alleen toegestane bronnen']==='ja'},
 {o:'Landenregel',t:'keuze',o2:JN,def:'nee',q:'Gaan uw onderwerpen soms over een land met een eigen wetgeving?',h:'Dan linken we naar uw pagina voor dat land.'},
 {r:'concurrent domein',t:'list',q:'Websites van concurrenten (nooit als bron gebruiken)',h:'Eén per regel, bijvoorbeeld kinsta.com'},
 {r:'verboden concurrent',t:'list',q:'Namen van concurrenten die nooit genoemd mogen worden',h:'Eén per regel.'},
 {r:'verboden naam',t:'list',q:'Namen van klanten of personen die nooit genoemd mogen worden',h:'Eén per regel.'},
 {r:'verboden woord',t:'list',q:'Woorden die nooit in een artikel mogen staan',h:'Eén per regel, bijvoorbeeld leverage'},
 {r:'vermijd woord',t:'list',q:'Woorden die we liever niet gebruiken',h:'Zachter dan "nooit". Eén per regel.'},
 {r:'merknaam fout',t:'list',q:'Verkeerde schrijfwijzen van uw merknaam',h:'Bijvoorbeeld Kleidy. Eén per regel; deze worden afgekeurd.'},
 {r:'vaste schrijfwijze',t:'list',q:'Termen die altijd zo geschreven moeten worden',h:'Bijvoorbeeld WordPress of Google Search Console. Eén per regel.'},
 {r:'geblokkeerde site',t:'list',q:'Extra websites die nooit als bron gelden',h:'Social media en vacaturesites blokkeren we al. Eén per regel.'}]},
{id:'extra',t:'7. Extra mogelijkheden',s:'Onderdelen die u kunt aanzetten. Niet nodig? Laat ze op Nee staan.',v:[
 {o:'Commerciele route',t:'keuze',o2:JN,def:'nee',q:'Ook commerciële artikelen die uw dienst verkopen?',h:'Naast de gewone informatieve artikelen. Vraagt extra input van u over producten en prijzen.'},
 {o:'Extra run commercieel',t:'keuze',o2:JN,def:'nee',q:'Mag een extra artikel via de knop ook commercieel zijn?',show:a=>a['o:Commerciele route']==='ja'},
 {o:'Webbouwercode',t:'keuze',o2:JN,def:'nee',q:'Kant-en-klare websitecode bij elk artikel, zodat u het direct kunt plaatsen?',h:'Alleen voor WordPress. Vraagt een voorbeeld van uw paginabouw.'},
 {o:'LinkedIn-bericht',t:'keuze',o2:JN,def:'ja',q:'Een kant-en-klare LinkedIn-aankondiging bij elk artikel?'},
 {o:'LinkedIn-trackinglink',t:'keuze',o2:JN,def:'nee',q:'Een link met meetcode onder het LinkedIn-bericht?',show:a=>a['o:LinkedIn-bericht']!=='nee'},
 {o:'Concurrentie-analyse maandelijks',t:'keuze',o2:JN,def:'nee',q:'Elke maand een korte analyse van uw concurrenten?'}]},
{id:'meldingen',t:'8. Berichten en overzichten',s:'Wie ontvangt wat.',v:[
 {k:'ontvanger meldingen',t:'email',q:'E-mailadres voor meldingen over uw account',req:1,def:''},
 {o:'Weekmail',t:'keuze',o2:JN,def:'ja',q:'Elke week een mail met de nieuwe artikelen?'},
 {o:'Weekmail ontvangers',t:'text',q:'Wie ontvangt de weekmail?',h:'E-mailadressen gescheiden door komma\'s.',show:a=>a['o:Weekmail']!=='nee'},
 {o:'Weekmail dag en tijd',t:'text',def:'woensdag 08:00',q:'Wanneer moet de weekmail komen?',show:a=>a['o:Weekmail']!=='nee'},
 {o:'Publicatieherinnering maandag',t:'keuze',o2:JN,def:'nee',q:'Op maandag een herinnering om de artikelen te publiceren?'},
 {o:'Artikeloverzicht voor klant',t:'keuze',o2:JN,def:'nee',q:'Een gedeeld overzicht met al uw artikelen?'},
 {o:'Rapportage dag en maand',t:'keuze',o2:JN,def:'nee',q:'Cijfers per artikel (bezoek en vindbaarheid), dagelijks bijgewerkt?'}]},
{id:'stijl',t:'9. Uw huisstijl in onze mails',s:'De mails die u van ons krijgt dragen uw logo en kleuren. Leeg laten betekent de standaardstijl van Sila.',v:[
 {o:'Mail logo adres',t:'text',q:'Webadres van uw logo (png of jpg)',h:'Of stuur het logo apart per mail; dan zetten wij het online.'},
 {o:'Mail hoofdkleur',t:'text',q:'Hoofdkleur',h:'Kleurcode, bijvoorbeeld #DC5A14'},
 {o:'Mail vlakkleur',t:'text',q:'Zachte achtergrondkleur',h:'Kleurcode.'},
 {o:'Mail tekstkleur',t:'text',q:'Tekstkleur',h:'Kleurcode.'},
 {o:'Mail lettertype',t:'text',q:'Lettertype',h:'Bijvoorbeeld Arial of Inter.'}]},
{id:'kennis',t:'10. Waar gaan uw artikelen over?',s:'Dit is het belangrijkste deel. Een cluster is een thema waar u over wilt schrijven, met één hoofdpagina op uw website.',repeat:1}
];

const pad = (n) => String(n).padStart(2, '0');
const key = (v) => v.k || (typeof v.o === 'string' && 'o:' + v.o) || (v.r && 'r:' + v.r) || (v.p && 'p:' + v.p) || (v.fotos && 'fotos') || (v.toegang && 'toegang');
const naam = (v) => (typeof v.o === 'string' ? v.o : null);
const opties = (v) => v.o2 || (Array.isArray(v.o) ? v.o : null);

// Zet de antwoorden (object key -> tekst) en de thema's en feiten om naar het intake-object.
function bouwIntake(a, clusters, feiten) {
  const fouten = [];
  for (const sec of S) {
    if (sec.repeat) continue;
    for (const v of sec.v) {
      if (v.show && !v.show(a)) continue;
      if (v.req && !a[key(v)]) fouten.push(v.q);
    }
  }
  if (fouten.length) return { fouten };
  const u = { klant: a.klant }, keuzes = {}, regels = [];
  for (const sec of S) {
    if (sec.repeat) continue;
    for (const v of sec.v) {
      if (v.show && !v.show(a)) continue;
      const w = a[key(v)];
      if (v.k && w !== '') u[v.k] = w;
      else if (naam(v) && w !== '') keuzes[v.o] = w;
      else if (v.r && w) w.split('\n').map((x) => x.trim()).filter(Boolean).forEach((x) => regels.push({ soort: v.r, waarde: x }));
    }
  }
  u['website adres met https'] = a.website.replace(/\/+$/, '') + '/';
  u['afbeelding aan'] = a.fotos === 'geen' ? 'nee' : 'ja';
  keuzes['Afbeelding 1'] = a.fotos === 'geen' ? 'nee' : 'ja';
  keuzes['Afbeelding 2'] = a.fotos === 'twee' ? 'foto' : 'uit';
  keuzes['Kopjes onder het artikel in taal'] = a.taal;
  keuzes['Website in voettekst'] = a.website.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!keuzes['Zoektaal en land'] && a.taal === 'Engels') keuzes['Zoektaal en land'] = 'en/gb';
  const n = parseInt(a['artikelen per week'], 10) || 1;
  const [h, m] = String(a['p:tijd'] || '04:00').split(':').map(Number);
  u.planning = Array.from({ length: n }, (_, i) => { const t = h * 60 + (m || 0) + i * 30; return { dag: a['p:dag'], tijd: pad(Math.floor(t / 60) % 24) + ':' + pad(t % 60), artikel: i + 1 }; });
  u.clusters = clusters.filter((c) => c.Naam);
  u.klantfeiten = feiten.filter((f) => f.Feit);
  if (Object.keys(keuzes).length) u.keuzes = keuzes;
  if (regels.length) u.regels = regels;
  u.toegang_gegeven = a.toegang === 'ja' ? 'ja' : 'nee';
  const waarschuwingen = [];
  if (u.clusters.length < 3) waarschuwingen.push("Minder dan 3 thema's ingevuld.");
  if (!u.klantfeiten.length) waarschuwingen.push('Geen feiten over het bedrijf ingevuld.');
  if (a.toegang !== 'ja') waarschuwingen.push('Toegang tot Search Console en Analytics is nog niet gegeven.');
  return { intake: u, waarschuwingen };
}

const VOORBEELD = {
  klant: 'Voorbeeld', bedrijfsnaam: 'Voorbeeld Tuinen B.V.', website: 'https://www.voorbeeldtuinen.nl', vakgebied: 'tuinaanleg', omschrijving: 'een Nederlands hoveniersbedrijf',
  'diensten kort': 'tuinontwerp, tuinaanleg, tuinonderhoud, vijvers', 'collega aanbieders': 'hoveniers, tuincentra, tuinontwerpbureaus', taal: 'Nederlands', aanspreekvorm: 'jij',
  'minimaal aantal woorden': '900', 'maximaal aantal woorden': '1500', 'artikelen per week': '2', 'p:dag': 'donderdag', 'p:tijd': '04:00', fotos: 'een',
  'Search Console adres': 'https://www.voorbeeldtuinen.nl/', 'Analytics property': '123456789', toegang: 'ja', 'ontvanger meldingen': 'info@voorbeeldtuinen.nl',
  'o:Wist je dat': 'ja', 'o:Weekmail': 'ja', 'o:Weekmail ontvangers': 'info@voorbeeldtuinen.nl', 'o:Commerciele route': 'nee',
  'r:verboden woord': 'goedkoopste\nbeste prijs', 'r:concurrent domein': 'tuincentrum-voorbeeld.nl'
};
const VOORBEELD_THEMAS = [
  { Naam: 'Tuinontwerp', Pillarpagina: 'https://www.voorbeeldtuinen.nl/tuinontwerp/', 'Waar het over gaat': 'Hoe een tuin wordt ontworpen en wat het kost', 'Wat er niet onder valt': '', Kernzoektermen: 'tuin laten ontwerpen, tuinontwerp prijs' },
  { Naam: 'Tuinonderhoud', Pillarpagina: 'https://www.voorbeeldtuinen.nl/onderhoud/', 'Waar het over gaat': 'Terugkerend onderhoud per seizoen', 'Wat er niet onder valt': '', Kernzoektermen: 'tuinonderhoud abonnement' },
  { Naam: 'Vijvers en water', Pillarpagina: 'https://www.voorbeeldtuinen.nl/vijvers/', 'Waar het over gaat': 'Aanleg en onderhoud van vijvers', 'Wat er niet onder valt': '', Kernzoektermen: 'vijver aanleggen' }
];
const VOORBEELD_FEITEN = [
  { Categorie: 'Wie zijn wij', Feit: 'Voorbeeld Tuinen is een familiebedrijf uit Utrecht, opgericht in 2009.', Bron: '' },
  { Categorie: 'Werkgebied', Feit: 'Wij werken in de provincies Utrecht en Gelderland.', Bron: '' }
];

// ===== Formulier in de pagina. doc = document, hoofd = element waar het formulier in komt, verstuur(intake) = async, geeft {ok, tekst}.
function toonFormulier(doc, hoofd, verstuur) {
  const el = (tag, attrs, kinderen) => {
    const e = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) { if (k === 'tekst') e.textContent = v; else e.setAttribute(k, v); }
    for (const c of kinderen || []) e.append(c);
    return e;
  };
  hoofd.textContent = '';
  const velden = [];            // {v, wrap, lees()}
  const waarde = {};
  const lees = () => { for (const f of velden) waarde[key(f.v)] = f.lees(); return waarde; };
  const ververs = () => {
    const a = lees();
    for (const f of velden) f.wrap.hidden = !!(f.v.show && !f.v.show(a));
    const verplicht = velden.filter((f) => f.v.req && !f.wrap.hidden);
    teller.textContent = verplicht.filter((f) => a[key(f.v)]).length + ' van ' + verplicht.length + ' verplichte vragen ingevuld';
  };
  let themaRijen = [], feitRijen = [];   // vóór het opbouwen van de secties, anders bestaan ze nog niet als kennisBlok draait
  const teller = el('p', { class: 'hint', role: 'status' });
  hoofd.append(teller);
  S.forEach((sec) => {
    const vlak = el('section', { class: 'vlak' }, [el('h2', { tekst: sec.t }), el('p', { class: 'vlak-tekst', tekst: sec.s })]);
    if (sec.repeat) { kennisBlok(vlak); hoofd.append(vlak); return; }
    sec.v.forEach((v, i) => {
      const k = key(v), id = 'iv-' + k.replace(/[^a-z0-9]/gi, '-');
      const wrap = el('div', { class: 'veld' });
      const label = el('label', { for: id }, [doc.createTextNode(v.q)]);
      if (v.req) label.append(' ', el('span', { class: 'verplicht', 'aria-hidden': 'true', tekst: '*' }));
      wrap.append(label);
      if (v.h) wrap.append(el('span', { class: 'hint', tekst: v.h }));
      let lezen;
      if (v.t === 'keuze') {
        const o = opties(v), groep = el('div', { class: 'keuzes', role: 'radiogroup', style: 'grid-template-columns: repeat(' + Math.min(o.length, 3) + ', 1fr); margin-top: 8px' });
        o.forEach(([w, l]) => {
          const inp = el('input', { type: 'radio', name: id, value: w }); if (w === v.def) inp.checked = true;
          inp.addEventListener('change', ververs);
          groep.append(el('label', { class: 'keuze' }, [inp, el('span', { tekst: l })]));
        });
        wrap.append(groep);
        lezen = () => { const c = groep.querySelector('input:checked'); return c ? c.value : ''; };
      } else {
        const veld = v.t === 'textarea' || v.t === 'list' ? el('textarea', { id, style: 'min-height: 84px' }) : el('input', { id, type: v.t === 'url' ? 'url' : 'text', inputmode: v.t === 'number' ? 'numeric' : 'text' });
        if (v.def) veld.value = v.def;
        veld.addEventListener('input', ververs);
        wrap.append(veld);
        lezen = () => veld.value.trim();
        wrap._veld = veld;
      }
      velden.push({ v, wrap, lees: lezen });
      vlak.append(wrap);
    });
    hoofd.append(vlak);
  });
  // Thema's en feiten
  function kennisBlok(vlak) {
    const mk = (labelTekst, naamAttr, soort, ph) => {
      const id = 'iv-' + Math.random().toString(36).slice(2, 8);
      const inp = soort === 'area' ? el('textarea', { id, style: 'min-height: 70px' }) : el('input', { id, type: 'text', placeholder: ph || '' });
      return { wrap: el('div', { class: 'veld' }, [el('label', { for: id, tekst: labelTekst }), inp]), inp, naam: naamAttr };
    };
    const themaBox = el('div'), feitBox = el('div');
    const voegThema = () => {
      const f = [mk('Naam van het thema', 'Naam', 'tekst', 'bijv. WordPress-onderhoud'), mk('Hoofdpagina op de website', 'Pillarpagina', 'tekst', 'https://...'), mk('Waar gaat het over?', 'Waar het over gaat', 'area'), mk('Wat valt er niet onder?', 'Wat er niet onder valt', 'tekst'), mk('Zoektermen (met komma\'s)', 'Kernzoektermen', 'tekst')];
      themaRijen.push(f);
      themaBox.append(el('div', { class: 'vlak', style: 'margin-top:14px; box-shadow:none; background:#FBF8F4' }, f.map((x) => x.wrap)));
    };
    const voegFeit = () => {
      const f = [mk('Onderwerp', 'Categorie', 'tekst', 'bijv. Wie zijn wij'), mk('Dit feit mag in een artikel staan', 'Feit', 'area'), mk('Bron (niet verplicht)', 'Bron', 'tekst')];
      feitRijen.push(f);
      feitBox.append(el('div', { class: 'vlak', style: 'margin-top:14px; box-shadow:none; background:#FBF8F4' }, f.map((x) => x.wrap)));
    };
    for (let i = 0; i < 3; i++) voegThema();
    voegFeit(); voegFeit();
    const kn = (t, f) => { const b = el('button', { type: 'button', class: 'tekstknop', tekst: t }); b.addEventListener('click', f); return b; };
    vlak.append(el('p', { class: 'hint', tekst: "Noem minimaal 3 en maximaal 10 thema's. Per thema een hoofdpagina op de website." }), themaBox, kn('+ Thema toevoegen', () => { if (themaRijen.length < 10) voegThema(); }),
      el('h2', { tekst: 'Feiten over het bedrijf', style: 'margin-top:26px; font-size:20px' }),
      el('p', { class: 'vlak-tekst', tekst: 'Alleen wat hier staat, mag een artikel over het bedrijf beweren: oprichtingsjaar, locatie, aantal klanten, certificaten, prijzen om te noemen. Niet bevestigd? Dan niet noemen.' }), feitBox, kn('+ Feit toevoegen', () => { if (feitRijen.length < 40) voegFeit(); }));
  }
  const rijen = (lijst) => lijst.map((f) => Object.fromEntries(f.map((x) => [x.naam, x.inp.value.trim()])));
  // Onderkant
  const melding = el('p', { class: 'melding', hidden: '', role: 'status' });
  const knop = el('button', { type: 'button', class: 'knop breed', tekst: 'Vragenlijst opslaan' });
  const demo = el('button', { type: 'button', class: 'tekstknop', tekst: 'Voorbeeld invullen (demo)' });
  const onder = el('div', { class: 'knop-rij' }, [melding, knop, demo]);
  hoofd.append(onder);
  const zet = (tekst, soort) => { melding.textContent = tekst; melding.className = 'melding ' + soort; melding.hidden = !tekst; };
  knop.addEventListener('click', async () => {
    const a = lees(); const r = bouwIntake(a, rijen(themaRijen), rijen(feitRijen));
    if (r.fouten) { zet('Nog niet compleet: ' + r.fouten.join('; ') + '.', 'fout'); melding.scrollIntoView({ block: 'center' }); return; }
    knop.disabled = true; zet('Bezig met opslaan...', 'goed');
    const uit = await verstuur(r.intake);
    knop.disabled = false;
    zet(uit.ok ? uit.tekst + (r.waarschuwingen.length ? ' Let op: ' + r.waarschuwingen.join(' ') : '') : uit.tekst, uit.ok ? 'goed' : 'fout');
  });
  demo.addEventListener('click', () => {
    for (const f of velden) {
      const k = key(f.v), w = VOORBEELD[k]; if (w === undefined) continue;
      if (f.v.t === 'keuze') { const i = f.wrap.querySelector('input[value="' + w + '"]'); if (i) i.checked = true; } else f.wrap._veld.value = w;
    }
    themaRijen.forEach((f, i) => f.forEach((x) => { x.inp.value = (VOORBEELD_THEMAS[i] || {})[x.naam] || ''; }));
    feitRijen.forEach((f, i) => f.forEach((x) => { x.inp.value = (VOORBEELD_FEITEN[i] || {})[x.naam] || ''; }));
    ververs();
  });
  ververs();
}

const uitvoer = { S, key, opties, bouwIntake, toonFormulier };
if (typeof module !== 'undefined' && module.exports) module.exports = uitvoer;
else root.ToposVragenlijst = uitvoer;
})(typeof window !== 'undefined' ? window : globalThis);
