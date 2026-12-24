import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Curățare memorie Mac și MacBook, gratuit: ce folosește RAM',
  metaDescription: 'Instrument gratuit pentru memoria MacBook Air și Pro: vezi presiunea memoriei, găsești aplicațiile care consumă RAM și primești alerte. Fără abonament.',
  keywords: [
    'curatare memorie macbook',
    'curatare memorie macbook gratuit',
    'curatare ram macbook',
    'curatare memorie macbook air',
    'curatare memorie macbook pro',
    'curatare memorie mac',
    'curatare memorie mac gratuit',
    'program curatare memorie mac',
    'eliberare ram mac',
    'curatare ram mac',
    'eliberare memorie mac',
    'mac cleaner',
    'program curatare mac gratuit',
  ],
  breadcrumb: 'Curățare memorie Mac',
  h1: 'Curățare de memorie pentru Mac',
  h1Accent: 'care arată ce folosește RAM.',
  lead: 'MacDiskCleaner arată presiunea memoriei așa cum o măsoară macOS, ordonează aplicațiile care folosesc cea mai multă memorie și te avertizează înainte ca Mac-ul să se târască. Închizi aplicația potrivită cu un clic din bara de meniu și păstrezi destul spațiu liber pe disc pentru swap.',
  heroPoints: ['Descărcare gratuită', 'Presiunea memoriei în timp real', 'Alerte de memorie puțină', 'Fără abonament'],
  imageAlt: 'MacDiskCleaner arată memoria folosită, presiunea memoriei și aplicațiile care consumă cel mai mult RAM pe un Mac',
  whatIsTitle: 'Ce face un instrument de curățare a memoriei pe Mac?',
  whatIsText: 'macOS folosește intenționat memoria RAM liberă ca să țină fișiere în cache și aplicațiile rapide, deci un Mac cu puțină memorie „liberă” este normal. Ce încetinește un Mac este presiunea memoriei: când aplicațiile cer mai mult RAM decât există, macOS comprimă memoria și o mută pe disc. Un instrument bun arată această presiune, indică aplicația care o provoacă și te lasă să o închizi. Cele care „golesc” RAM-ul aruncă doar cache pe care macOS îl încarcă din nou imediat.',
  featuresTitle: 'Tot ce îți trebuie ca să ții memoria sub control',
  featuresLead: 'Cifre în timp real, aplicațiile din spatele lor și un avertisment înainte să doară.',
  features: [
    {
      title: 'Presiunea memoriei, în timp real',
      text: 'Memorie folosită, comprimată și mutată pe disc, cu aceleași niveluri verde, galben și roșu ca în Monitor activitate.',
    },
    {
      title: 'Aplicațiile care consumă cel mai mult RAM',
      text: 'Vezi ce aplicații și procese ajutătoare țin cea mai multă memorie acum, gata sortate.',
    },
    {
      title: 'Alertă de memorie puțină',
      text: 'O notificare scurtă când memoria e pe terminate, ca să închizi ceva înainte să se blocheze Mac-ul.',
    },
    {
      title: 'Widget în bara de meniu',
      text: 'Memorie, procesor, baterie și rețea la un clic distanță, iar dacă vrei, procentul de memorie lângă pictogramă.',
    },
    {
      title: 'Închide aplicațiile solicitante cu un clic',
      text: 'Închide aplicația care folosește cea mai multă memorie direct din panoul din bara de meniu.',
      pro: true,
    },
    {
      title: 'Spațiu liber pe disc pentru swap',
      text: 'macOS are nevoie de spațiu liber pe disc pentru memoria swap. Curăță fișierele inutile, duplicatele și fișierele mari ca să aibă mereu loc.',
    },
  ],
  stepsTitle: 'Eliberează memorie pe Mac în trei pași',
  steps: [
    {
      title: 'Privește',
      text: 'Deschide Monitorul sau dă clic pe pictograma din bara de meniu ca să vezi presiunea memoriei și aplicațiile care consumă cel mai mult.',
    },
    {
      title: 'Închide',
      text: 'Închide aplicația sau filele de browser care țin cea mai multă memorie. Dacă ai lucru nesalvat, ești întrebat înainte.',
    },
    {
      title: 'Fă loc',
      text: 'Dacă swap-ul e mare și discul aproape plin, eliberează spațiu ca macOS să poată folosi swap fără să încetinească.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs alte aplicații Mac pentru memorie',
  compareLead: 'O privire onestă asupra aplicațiilor comparate cel mai des.',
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
    { label: 'Presiunea memoriei în timp real', values: [true, true, false, false] },
    { label: 'Aplicațiile care folosesc cea mai multă memorie', values: [true, true, false, false] },
    { label: 'Alerte de memorie puțină', values: [true, true, false, false] },
    { label: 'Eliberează spațiu pe disc pentru swap', values: [true, true, 'Parțial', true] },
    { label: 'Fără abonament', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Există un instrument gratuit de curățare a memoriei pe Mac?',
      a: 'Da. MacDiskCleaner se descarcă gratuit: monitorul de memorie în timp real, widgetul din bara de meniu și alertele de memorie puțină sunt gratuite. Pro, $12.99 o singură dată, adaugă închiderea aplicațiilor solicitante din bara de meniu, istoricul complet și curățare nelimitată.',
    },
    {
      q: 'Cum eliberez memorie RAM pe Mac?',
      a: 'Închide aplicațiile care folosesc cea mai multă memorie (adesea un browser cu multe file), repornește aplicațiile deschise de zile întregi și elimină articolele de login inutile. Dacă presiunea memoriei e mare în fiecare zi, s-ar putea ca Mac-ul să aibă pur și simplu nevoie de mai mult RAM pentru ce faci.',
    },
    {
      q: 'Aplicațiile de curățare RAM pentru Mac chiar funcționează?',
      a: 'Nu așa cum promit. „Golirea” RAM-ului șterge cache pe care macOS îl umple din nou în câteva minute și poate încetini puțin Mac-ul. Ce ajută este să vezi ce aplicație provoacă presiunea memoriei și să o închizi.',
    },
    {
      q: 'De ce îmi spune Mac-ul că are puțină memorie liberă?',
      a: 'macOS ține intenționat memoria RAM plină cu fișiere din cache, pentru că memoria nefolosită e memorie irosită. Uită-te în schimb la presiunea memoriei: verde e bine, galben înseamnă că lucrează din greu, roșu înseamnă că aplicațiile cer mai mult decât există.',
    },
    {
      q: 'Spațiul puțin pe disc îmi poate încetini Mac-ul?',
      a: 'Da. Când memoria nu ajunge, macOS folosește discul de pornire ca swap. Cu puțin spațiu liber, totul încetinește. Păstrează liber cel puțin 10–15% din disc.',
    },
    {
      q: 'Este sigur să descarc MacDiskCleaner?',
      a: 'Da. Este semnat și notarizat de Apple, lucrează doar pe Mac-ul tău și mută la Coș tot ce curăță, ca să poți pune la loc.',
    },
    {
      q: 'Care este cel mai bun instrument de memorie pentru MacBook?',
      a: 'Unul care arată presiunea memoriei și aplicațiile care consumă cel mai mult, în loc să golească RAM-ul. MacDiskCleaner face asta gratuit, într-un widget din bara de meniu, și te avertizează când memoria e pe terminate. Pro, $12.99 o singură dată, adaugă închiderea aplicațiilor solicitante din bara de meniu și un istoric mai lung.',
    },
    {
      q: 'Un MacBook Air cu 8 GB are nevoie de curățarea memoriei?',
      a: 'Îi prinde bine un monitor de memorie. Cu 8 GB, un browser și câteva aplicații de chat pot umple memoria, așa că presiunea memoriei și aplicația cea mai solicitantă te ajută să decizi ce închizi înainte ca Mac-ul să încetinească.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Curățarea memoriei pe MacBook: ghid pas cu pas' },
    { href: '/mac-storage-cleaner', label: 'Curățare stocare Mac' },
    { href: '/mac-system-monitor', label: 'Monitor de sistem Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Cum eliberezi memorie pe Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Presiunea memoriei pe Mac, explicată' },
    {
      href: '/blog/best-mac-memory-cleaner-free',
      label: 'Cele mai bune instrumente gratuite de memorie pentru Mac',
    },
    {
      href: '/blog/run-out-of-application-memory-mac',
      label: '„Sistemul a rămas fără memorie pentru aplicații”',
    },
    { href: '/blog/speed-up-mac', label: 'Cum accelerezi un Mac lent' },
  ],
  ctaTitle: 'Vezi ce folosește de fapt memoria Mac-ului',
  ctaText: 'Descarcă gratuit, dă clic pe pictograma din bara de meniu și găsește aplicația care te încetinește. Fără cont.',
  stats: [
    { value: 'Gratuit', label: 'monitor de memorie și alerte' },
    { value: 'Timp real', label: 'presiunea memoriei, ca în Monitor activitate' },
    { value: '$12.99', label: 'Pro cu plată unică, fără abonament' },
    { value: 'M1+ și Intel', label: 'macOS 12 sau mai nou' },
  ],
  highlights: {
    title: 'Ce folosește memoria pe un MacBook',
    lead: 'Cantități tipice pe care le vedem. Monitorul arată cifrele reale de pe Mac-ul tău, în timp real.',
    items: [
      {
        title: 'File de browser',
        size: 'Adesea 2–8 GB',
        text: 'Fiecare filă rulează ca o mică aplicație. Video, aplicațiile web și zecile de file deschise se adună repede.',
      },
      {
        title: 'Aplicații de chat și ședințe',
        size: 'Adesea 0,5–2 GB fiecare',
        text: 'Slack, Teams, Discord și Zoom stau deschise toată ziua și cresc în timp.',
      },
      {
        title: 'Aplicații foto, video și de design',
        size: 'Adesea 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut și Premiere folosesc câtă memorie pot primi.',
      },
      {
        title: 'Instrumente de dezvoltare',
        size: 'Adesea 4–20 GB',
        text: 'Xcode, simulatoarele, Docker și modelele AI locale sunt printre cei mai mari consumatori de memorie.',
      },
      {
        title: 'Procese ajutătoare din fundal',
        size: 'Adesea 0,5–3 GB',
        text: 'Actualizatoare, instrumente de sincronizare și articole de login care pornesc odată cu Mac-ul și nu se închid niciodată.',
      },
      {
        title: 'O aplicație care tot crește',
        size: 'Variază',
        text: 'O aplicație deschisă de zile întregi, care consumă tot mai multă memorie. Repornirea ei rezolvă de obicei problema.',
      },
    ],
  },
  guide: {
    title: 'Ghid de memorie pentru MacBook: cum eliberezi RAM corect',
    lead: 'Curățarea memoriei pe un MacBook nu înseamnă să crești cifra de „RAM liber”. Înseamnă să găsești aplicația care provoacă presiunea memoriei și să îi dai lui macOS loc de lucru.',
    sections: [
      {
        h: 'De ce rămâne un MacBook fără memorie',
        p: [
          'MacBook-urile cu Apple silicon folosesc memorie unificată: același RAM servește aplicațiile și grafica. Multe modele MacBook Air și MacBook Pro au 8 GB, iar cele mai noi pornesc de la 16 GB. Browserele, aplicațiile de chat și cele creative pot folosi singure cea mai mare parte.',
          'La aceste MacBook-uri nu poți adăuga RAM mai târziu, așa că urmărirea a ceea ce îl folosește este calea practică de a păstra un MacBook rapid.',
        ],
      },
      {
        h: 'Urmărește presiunea memoriei, nu memoria liberă',
        p: [
          'macOS umple intenționat memoria RAM liberă cu cache, deci „aproape nicio memorie liberă” este normal. Presiunea memoriei spune adevărul: verde înseamnă că e bine, galben că macOS comprimă memoria, iar roșu că aplicațiile cer mai mult decât există și Mac-ul folosește discul.',
        ],
      },
      {
        h: 'Ce face un instrument bun de memorie pentru MacBook',
        p: ['Ar trebui să explice memoria, nu să o ascundă:'],
        list: [
          'Arată în timp real presiunea memoriei, swap-ul și memoria comprimată',
          'Afișează aplicațiile care folosesc cea mai multă memorie acum',
          'Te avertizează când memoria e pe terminate',
          'Te lasă să închizi în siguranță o aplicație solicitantă, cerându-ți întâi să salvezi',
          'Nu pretinde niciodată că „accelerează” prin golirea RAM-ului',
        ],
        after: [
          'Aplicațiile care golesc RAM-ul aruncă doar cache pe care macOS îl încarcă din nou imediat. MacDiskCleaner arată cauza și te lasă să decizi ce închizi.',
        ],
      },
      {
        h: 'Eliberează RAM pe un MacBook fără nicio aplicație',
        p: ['Acești pași funcționează pe orice Mac:'],
        list: [
          'Închide aplicațiile pe care nu le folosești, începând cu cea mai mare din Monitor activitate',
          'Închide filele de browser inutile, mai ales video și aplicații web',
          'Repornește aplicațiile deschise de zile întregi',
          'Elimină articolele de login inutile din Configurări sistem → General → Lansare la login',
          'Repornește Mac-ul din când în când, ca să se golească totul',
        ],
      },
      {
        h: 'Memoria și stocarea lucrează împreună',
        p: [
          'Când memoria nu ajunge, macOS folosește discul de pornire ca swap. Dacă discul e aproape plin, acest lucru devine lent și tot Mac-ul se blochează. Păstrează liber cel puțin 10–15% din disc; curățarea stocării din MacDiskCleaner găsește cache-uri, duplicate și fișiere mari ca să facă loc.',
        ],
      },
      {
        h: 'Când un MacBook chiar are nevoie de mai multă memorie',
        p: [
          'Dacă presiunea memoriei e galbenă sau roșie în fiecare zi doar cu aplicațiile obișnuite, Mac-ul nu are destul RAM pentru ce faci. Închiderea aplicațiilor ajută o vreme, dar pentru video, design sau dezvoltare intensă, soluția de durată este un MacBook cu 16 GB sau mai mult.',
        ],
      },
    ],
    ctaTitle: 'Vezi ce aplicație îți încetinește MacBook-ul',
    ctaText: 'Descărcare gratuită. Monitorul de memorie, widgetul din bara de meniu și alerta de memorie puțină sunt gratuite.',
  },
}
