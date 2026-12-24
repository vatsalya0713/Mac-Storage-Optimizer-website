import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Cum ștergi Date de sistem pe Mac (ghid sigur, 2026)',
  metaDescription: 'Ce conțin de fapt „Date de sistem” pe Mac și cum le reduci în siguranță: instantanee, cache, jurnale, backupuri de iPhone, Xcode, cu comenzi exacte.',
  breadcrumb: 'Șterge Date de sistem',
  h1: 'Curăță „Date de sistem” pe Mac',
  h1Accent: 'în mod sigur.',
  lead: 'Date de sistem este adesea cea mai mare și cea mai puțin explicată bară din stocarea Mac-ului. Iată ce conține de fapt și cum o micșorezi fără să strici nimic.',
  quickTitle: 'Răspuns scurt',
  quick: 'Nu poți șterge „Date de sistem” ca pe un singur element, dar le poți micșora: elimină instantaneele locale Time Machine vechi, curăță cache-ul și jurnalele aplicațiilor din ~/Library, șterge backupurile vechi de iPhone/iPad, curăță Xcode și alte date de dezvoltare și repornește ca să dispară fișierele swap temporare. Verifică rezultatul în Configurări sistem → General → Stocare.',
  insideTitle: 'Ce conțin de obicei Date de sistem',
  inside: [
    { name: 'Instantanee locale Time Machine', where: 'Gestionate de macOS; afișate cu tmutil' },
    { name: 'Cache-ul aplicațiilor', where: '~/Library/Caches' },
    { name: 'Jurnale și rapoarte de diagnostic', where: '~/Library/Logs' },
    { name: 'Backupuri de iPhone și iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulatoare și alte date de dezvoltare', where: '~/Library/Developer' },
    { name: 'Resturi ale aplicațiilor șterse', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Fișiere swap și temporare', where: 'Create de macOS în timp ce rulează; dispar la repornire' },
  ],
  manualTitle: 'Pas cu pas: reduci manual Date de sistem',
  manualLead: 'Mergi de sus în jos; primii pași eliberează de obicei cel mai mult spațiu. Închide aplicațiile înainte să le cureți cache-ul.',
  manual: [
    {
      title: '1. Vezi ce raportează macOS',
      text: 'Deschide Configurări sistem → General → Stocare și așteaptă ca bara să termine calculul. Notează dimensiunea Date de sistem ca să poți măsura rezultatul.',
    },
    {
      title: '2. Elimină instantaneele locale Time Machine vechi',
      text: 'Dacă folosești Time Machine, macOS păstrează instantanee locale pe disc și le numără la Date de sistem. Afișează lista, apoi șterge ce nu îți trebuie folosind data din fiecare nume (macOS le elimină și automat când spațiul e pe terminate).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Curăță cache-ul aplicațiilor',
      text: 'În Finder alege Accesează → Accesare dosar…, scrie ~/Library/Caches și mută la Coș dosarele aplicațiilor pe care le folosești mult (browsere, Spotify, Slack, Adobe…). Aplicațiile refac ce le trebuie.',
    },
    {
      title: '4. Șterge jurnalele vechi',
      text: 'Mergi la ~/Library/Logs și elimină dosarele vechi de jurnale și DiagnosticReports. Sunt utile doar la depanare.',
    },
    {
      title: '5. Șterge backupurile vechi de iPhone și iPad',
      text: 'Conectează iPhone-ul sau iPad-ul, selectează-l în bara laterală Finder, dă clic pe opțiunea de gestionare a backupurilor și șterge-le pe cele inutile. Fără dispozitiv, deschide ~/Library/Application Support/MobileSync/Backup și mută la Coș dosarele vechi. Un backup complet poate avea zeci de gigaocteți.',
    },
    {
      title: '6. Curăță datele Xcode și simulatoarele (dezvoltatori)',
      text: 'DerivedData și simulatoarele vechi pot fi eliminate în siguranță; Xcode recreează ce îi trebuie.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Elimină resturile aplicațiilor șterse',
      text: 'Caută în ~/Library/Application Support și ~/Library/Containers dosare cu numele aplicațiilor pe care nu le mai ai și mută-le la Coș.',
    },
    {
      title: '8. Golește coșul și repornește',
      text: 'Nu se eliberează nimic până nu golești coșul. O repornire curăță apoi fișierele swap și temporare. Verifică din nou Stocarea; cifra pentru Date de sistem se poate actualiza abia după câteva minute.',
    },
  ],
  avoidTitle: 'Nu șterge acestea',
  avoid: [
    'Nimic din /System, /Library/Apple sau /private; macOS le protejează cu un motiv.',
    'Portcheiul (~/Library/Keychains) și preferințele (~/Library/Preferences).',
    'Containerele aplicațiilor pe care încă le folosești; acolo sunt documentele și configurările lor.',
  ],
  fastTitle: 'Calea mai rapidă: lasă MacDiskCleaner să caute',
  fast: [
    {
      title: 'Vezi ce e de fapt înăuntru',
      text: 'O singură scanare afișează cache-ul, jurnalele, datele de dezvoltare și resturile aplicațiilor care formează Date de sistem, cu dimensiuni.',
    },
    {
      title: 'Alege ce dispare',
      text: 'Elementele sigure sunt etichetate; tot ce merită o a doua privire este marcat Review first (Verifică întâi) și rămâne neselectat.',
    },
    {
      title: 'Curăță în siguranță',
      text: 'Totul ajunge mai întâi la Coș, iar căile de sistem protejate sunt blocate, așa că nu se poate pierde nimic important.',
    },
  ],
  guideLink: 'De ce sunt Date de sistem atât de mari (peste 100 GB)? Citește explicația completă',
  faq: [
    {
      q: 'Ce sunt mai exact „Date de sistem” pe un Mac?',
      a: 'Este categoria generală din Stocare pentru tot ce nu intră la Aplicații, Documente, Poze, iCloud Drive sau altă categorie cu nume: cache, jurnale, instantanee locale Time Machine, backupuri de dispozitive, date de dezvoltare, fișiere de suport și fișiere temporare.',
    },
    {
      q: 'Pot șterge Date de sistem pe Mac?',
      a: 'Nu ca un singur element, dar le poți reduce în siguranță eliminând ce le compune: instantanee vechi, cache, jurnale, backupuri de dispozitive, date de dezvoltare și resturi de aplicații. Nu șterge niciodată fișiere din /System sau portcheiul.',
    },
    {
      q: 'De ce depășesc Date de sistem 100 GB?',
      a: 'De obicei sunt unul sau doi vinovați: instantanee Time Machine care nu au fost eliminate, mai multe backupuri vechi de iPhone/iPad sau date Xcode și de simulator. Verifică mai întâi aceste trei lucruri.',
    },
    {
      q: 'Repornirea reduce Date de sistem?',
      a: 'Da, puțin: curăță fișierele swap și unele fișiere temporare și îi dă lui macOS ocazia să elimine instantaneele inutile. Nu elimină cache-ul, backupurile sau datele de dezvoltare.',
    },
    {
      q: 'Este sigur să șterg ~/Library/Caches?',
      a: 'Curățarea dosarelor de cache ale unor aplicații este sigură; se refac automat, deși aplicația poate fi mai lentă prima dată. Închide întâi aplicația și mută dosarele la Coș în loc să le ștergi definitiv.',
    },
    {
      q: 'De ce cresc din nou Date de sistem?',
      a: 'Cache-ul, jurnalele și instantaneele se refac pe măsură ce folosești Mac-ul. E normal; o curățare la o lună sau două le ține sub control, iar MacDiskCleaner Pro poate scana după un program.',
    },
  ],
  ctaTitle: 'Vezi ce se află cu adevărat în Date de sistem',
}
