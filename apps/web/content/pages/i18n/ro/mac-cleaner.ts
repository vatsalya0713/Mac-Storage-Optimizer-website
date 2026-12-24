import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Aplicație de curățare Mac: eliberează spațiu sigur | MacDiskCleaner',
  metaDescription: 'O aplicație de curățare Mac care arată ce elimină: fișiere inutile, cache, duplicate, fișiere mari, resturi de aplicații. Scanare gratuită, $12.99 o dată, fără abonament.',
  keywords: [
    'curatare mac',
    'aplicatie curatare mac',
    'cea mai buna aplicatie de curatare mac',
    'program curatare mac',
    'mac cleaner',
    'curatare macbook',
    'mac cleaner download',
    'curatare mac sigura',
    'curatare laptop apple',
    'curatare fisiere inutile mac',
  ],
  breadcrumb: 'Curățare Mac',
  h1: 'Aplicația de curățare Mac',
  h1Accent: 'care îți arată ce elimină.',
  lead: 'MacDiskCleaner găsește fișierele inutile, cache-ul, duplicatele, fișierele mari și resturile de aplicații care îți umplu Mac-ul și te lasă să verifici fiecare element înainte să ajungă la Coș.',
  heroPoints: ['Scanare gratuită', 'Fără abonament', 'Întâi la Coș', 'Apple Silicon și Intel'],
  heroImageAlt: 'Aplicația de curățare MacDiskCleaner arată utilizarea stocării și spațiul care poate fi curățat',
  whatIsTitle: 'Ce este o aplicație de curățare Mac?',
  whatIsText: 'O aplicație de curățare Mac găsește fișierele de care nu mai ai nevoie (cache, jurnale, duplicate, fișiere mari uitate, descărcări vechi și resturile aplicațiilor șterse) și le elimină ca să elibereze stocarea. Una bună îți arată exact ce a găsit, mută fișierele la Coș în loc să le șteargă definitiv și nu atinge niciodată fișierele de sistem.',
  cleansTitle: 'Ce curăță MacDiskCleaner',
  cleansLead: 'O scanare acoperă locurile unde se duce cu adevărat stocarea pe un Mac.',
  cleans: [
    {
      title: 'Fișiere inutile și cache',
      text: 'Cache de aplicații, jurnale, rapoarte de blocare și fișiere temporare adunate în luni de folosire normală.',
    },
    {
      title: 'Fișiere duplicate',
      text: 'Copii exacte găsite prin compararea conținutului, nu doar a numelui, cu originalul păstrat pentru tine.',
    },
    {
      title: 'Fișiere mari și vechi',
      text: 'Fișiere de peste 100 MB și fișiere nedeschise de mult timp, sortate după dimensiune, ca să începi cu cele care contează.',
    },
    {
      title: 'Aglomerația din Descărcări',
      text: 'Programe de instalare vechi (.dmg, .pkg), arhive și descărcări uitate pe care le poți verifica și elimina în siguranță.',
    },
    {
      title: 'Fișiere de dezvoltare',
      text: 'Xcode DerivedData, cache de simulator, node_modules, Cargo, Gradle și cache de pachete, etichetate ca sigure sau de verificat întâi.',
    },
    {
      title: 'Resturi de aplicații',
      text: 'Dezinstalează aplicații împreună cu fișierele de suport, cache-ul și preferințele pe care le lasă în urmă.',
      pro: true,
    },
    {
      title: 'Urme de confidențialitate',
      text: 'Istoricul de navigare, cache-ul și cookie-urile, plus cache-ul de miniaturi Privire rapidă.',
      pro: true,
    },
    {
      title: 'Articole de pornire',
      text: 'Vezi și elimină aplicațiile care pornesc la fiecare login.',
      pro: true,
    },
    { title: 'Space Lens', text: 'Răsfoiește dosarele după dimensiune ca să vezi exact unde se duce stocarea.' },
  ],
  bestTitle: 'Cum alegi cea mai bună aplicație de curățare Mac',
  bestLead: 'Cea mai bună aplicație de curățare Mac este cea căreia îi poți încredința fișierele. Verifică aceste cinci lucruri înainte să instalezi una.',
  criteria: [
    {
      title: 'Îți arată totul înainte de ștergere',
      text: 'Ar trebui să vezi fiecare fișier, cu dimensiunea și locația lui, și nimic nu ar trebui eliminat automat.',
    },
    {
      title: 'Folosește Coșul',
      text: 'Fișierele ar trebui să ajungă întâi la Coșul macOS, ca o greșeală să poată fi reparată cu Pune înapoi.',
    },
    {
      title: 'Nu se atinge de fișierele de sistem',
      text: 'Dosarele de sistem, portcheiul și preferințele ar trebui blocate, indiferent pe ce dai clic.',
    },
    {
      title: 'Lucrează local',
      text: 'Numele și conținutul fișierelor tale nu ar trebui încărcate niciodată pentru analiză.',
    },
    {
      title: 'Prețul este clar',
      text: 'Caută o versiune gratuită care face treabă reală și un preț ușor de înțeles, nu o probă care se transformă în abonament anual.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs alte aplicații de curățare Mac',
  compareLead: 'O privire onestă asupra aplicațiilor comparate cel mai des.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
  rows: [
    {
      label: 'Preț',
      values: [
        'Versiune gratuită + Pro la $12.99 o singură dată',
        'Abonament (de la circa $39.95/an)',
        'Gratuit',
        '$9.99 o singură dată',
      ],
    },
    {
      label: 'Opțiune gratuită',
      values: [
        'Scanare completă + 2 GB de curățare, fără limită de timp',
        'Probă de 7 zile',
        'Complet gratuit',
        'Proba scanează, dar nu șterge',
      ],
    },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true, true, false] },
    { label: 'Căutare de fișiere duplicate', values: [true, true, false, false] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, true, false, 'Manual, pe hartă'] },
    { label: 'Dezinstalare de aplicații (elimină resturile)', values: ['Pro', true, false, false] },
    { label: 'Curățare pentru dezvoltatori (Xcode, node_modules…)', values: [true, 'Parțial', false, false] },
    { label: 'Scanare antimalware', values: [false, true, false, false] },
  ],
  tableNote: 'Prețurile concurenților sunt prețuri de listă aproximative și variază după regiune și promoții. Verifică prețul actual pe site-ul fiecărui producător.',
  compareLinks: [
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: 'Cele mai bune aplicații de curățare Mac în 2026',
    },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
  ],
  freeTitle: 'Gratuit, fără limită de timp',
  freeFeatures: [
    'Scanezi tot Mac-ul de câte ori vrei',
    'Vezi fiecare rezultat, nimic ascuns sau estompat',
    'Cureți gratuit până la 2 GB în total',
    'Fără cont, fără probă, fără card de credit',
  ],
  freeLink: 'Curățare Mac gratuită: ce este inclus',
  proTitle: 'Pro — $12.99 o singură dată',
  proFeatures: [
    'Curățare nelimitată',
    'Dezinstalarea aplicațiilor cu eliminarea resturilor',
    'Curățarea confidențialității și managerul de pornire',
    'Scanări programate și actualizări pe viață',
  ],
  proLink: 'Vezi prețurile',
  howTitle: 'Curăță Mac-ul în trei pași',
  steps: [
    { title: 'Scanează', text: 'Alege o scanare rapidă sau amănunțită a dosarului personal ori dosare anume.' },
    {
      title: 'Verifică',
      text: 'Rezultatele sunt grupate pe tipuri, cu dimensiuni și locații. Selectează ce vrei să elimini.',
    },
    { title: 'Curăță', text: 'Fișierele selectate se mută la Coș, deci poți pune orice la loc până îl golești.' },
  ],
  duplicatesImageAlt: 'Căutarea de duplicate din MacDiskCleaner grupează fișierele identice',
  cleanupImageAlt: 'Ecranul de curățare MacDiskCleaner cu fișiere inutile și cache de eliminat',
  safetyTitle: 'Construit ca să îi poți încredința fișierele',
  safetyText: 'Fiecare curățare trece întâi prin Coș. Dosarele de sistem, portcheiul și preferințele sunt pe o listă de blocare strictă, verificată înaintea fiecărei ștergeri. Scanarea rulează în întregime pe Mac-ul tău; numele fișierelor, căile și conținutul nu sunt încărcate niciodată.',
  safetyLink: 'Cum îți protejează MacDiskCleaner fișierele',
  faq: [
    {
      q: 'Care este cea mai bună aplicație de curățare Mac?',
      a: 'Depinde de ce ai nevoie. Ca să eliberezi stocare fără abonament, MacDiskCleaner găsește fișiere inutile, duplicate, fișiere mari și resturi de dezvoltare pentru $12.99 o singură dată, cu versiune gratuită. CleanMyMac este cea mai cuprinzătoare suită, cu scanare antimalware, dar se vinde mai ales ca abonament anual. OnyX este gratuit, dar pentru utilizatori tehnici, iar DaisyDisk ($9.99) e cel mai bun pentru explorarea vizuală a discului.',
    },
    {
      q: 'Am nevoie de o aplicație de curățare Mac?',
      a: 'Nu pentru folosirea de zi cu zi; macOS gestionează singur majoritatea fișierelor temporare. O aplicație de curățare e utilă când stocarea se termină sau când vrei să găsești rapid duplicate, fișiere mari uitate, descărcări vechi și resturi de aplicații, greu de depistat manual.',
    },
    {
      q: 'Este sigur să folosesc o aplicație de curățare Mac?',
      a: 'Da, dacă îți arată ce elimină, mută fișierele la Coș în loc să le șteargă definitiv și blochează fișierele de sistem. MacDiskCleaner le face pe toate trei: aprobi fiecare ștergere, totul ajunge întâi la Coș, iar dosarele de sistem, portcheiul și preferințele nu pot fi eliminate niciodată.',
    },
    {
      q: 'Există o aplicație gratuită de curățare Mac?',
      a: 'Da. MacDiskCleaner se descarcă și scanează gratuit, fără limită de timp, și poți curăța gratuit până la 2 GB în total. Și OnyX este gratuit, dar e o trusă de întreținere, nu o aplicație de curățare ghidată.',
    },
    {
      q: 'macOS are o aplicație de curățare integrată?',
      a: 'Parțial. Configurări sistem → General → Stocare oferă recomandări precum Stochează pe iCloud, Optimizează stocarea și Golește coșul automat și îți permite să verifici fișierele mari din Documente. Nu găsește fișiere duplicate pe tot Mac-ul și nu curăță cache-ul aplicațiilor sau fișierele de dezvoltare.',
    },
    {
      q: 'O aplicație de curățare îmi va face Mac-ul mai rapid?',
      a: 'Ajută cel mai mult când discul de pornire e aproape plin, pentru că macOS are nevoie de spațiu liber pentru memoria virtuală, actualizări și cache. Dacă ai deja mult spațiu liber, curățarea fișierelor nu va accelera vizibil Mac-ul; eliminarea articolelor de login inutile ajută de obicei mai mult.',
    },
    {
      q: 'Cu ce Mac-uri este compatibil MacDiskCleaner?',
      a: 'Cu orice Mac care rulează macOS 12 Monterey sau mai nou, pe Apple Silicon (M1 și mai noi) sau Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio și Mac Pro.',
    },
    {
      q: 'MacDiskCleaner este un abonament?',
      a: 'Nu. Pro este o singură plată de $12.99, cu actualizări pe viață și rambursare în 30 de zile. O licență activează un Mac și o poți muta pe un Mac nou.',
    },
    {
      q: 'MacDiskCleaner elimină viruși sau malware?',
      a: 'Nu. Curăță stocarea și nu are scaner antimalware. macOS include propria protecție antimalware (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Cum cureți fișierele inutile pe Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac-ul rămâne fără stocare? Cum rezolvi' },
    { href: '/clear-system-data-mac', label: 'Cum ștergi Date de sistem pe Mac' },
    {
      href: '/blog/best-free-mac-cleaner-apps-2026',
      label: 'Cele mai bune aplicații gratuite de curățare Mac în 2026',
    },
  ],
  ctaTitle: 'Încearcă gratuit aplicația de curățare Mac',
  ctaText: 'Descarcă, scanează și vezi exact ce se poate curăța. Fără cont.',
}
