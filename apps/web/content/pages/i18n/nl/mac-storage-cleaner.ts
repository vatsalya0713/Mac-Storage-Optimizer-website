import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Mac-opslag opschonen: ruimte vrijmaken op elke MacBook | MacDiskCleaner',
  metaDescription: 'Gratis opslagcleaner voor MacBook Air, MacBook Pro en iMac: vind caches, dubbele en grote bestanden en oude back-ups, en schoon veilig op.',
  keywords: [
    'mac opslag opschonen',
    'macbook opslag opschonen',
    'mac opslag opschonen gratis',
    'macbook opschonen gratis',
    'app om mac op te schonen',
    'mac opschonen programma',
    'opslag opschonen mac',
    'opslag vrijmaken macbook',
    'macbook air opslag opschonen',
    'macbook pro opslag opschonen',
  ],
  breadcrumb: 'Mac-opslag opschonen',
  h1: 'De opslagcleaner voor Mac',
  h1Accent: 'die alles toont voordat hij opschoont.',
  lead: 'MacDiskCleaner scant je MacBook, iMac of Mac mini en laat precies zien wat de schijf vult: appcaches, oude downloads, dubbele bestanden, vergeten iPhone-reservekopieën, Mail-bijlagen en bestanden groter dan 1 GB. Jij kiest wat weg mag, en elk onderdeel gaat naar de prullenmand zodat je het kunt terugzetten.',
  heroPoints: ['Gratis download', 'Onbeperkt scannen', 'Eerst prullenmand, dus omkeerbaar', 'Geen abonnement'],
  imageAlt: 'MacDiskCleaner met caches, dubbele en grote bestanden die op een MacBook opgeschoond kunnen worden',
  stats: [
    { value: '2 GB', label: 'gratis opschonen, zonder tijdslimiet' },
    { value: '$12.99', label: 'eenmalig Pro, geen abonnement' },
    { value: 'macOS 12+', label: 'Van Monterey tot de nieuwste macOS' },
    { value: 'M1+ en Intel', label: 'één universele app' },
  ],
  whatIsTitle: 'Wat is een opslagcleaner voor Mac?',
  whatIsText: 'Dat is een app die op de schijf van je Mac bestanden vindt die je niet meer nodig hebt (caches, logs, oude downloads, dubbele bestanden, vergeten grote bestanden en oude reservekopieën van apparaten) en ze verwijdert om ruimte vrij te maken. Een veilige toont eerst elk onderdeel, raakt nooit systeembestanden van macOS aan en verplaatst wat je kiest naar de prullenmand in plaats van het direct te wissen. MacDiskCleaner doet dit allemaal, en de scan is altijd gratis.',
  featuresTitle: 'Alles wat een opslagcleaner voor MacBook hoort te doen',
  featuresLead: 'Eén scan, elke plek waar ruimte zich verstopt, en niets verwijderd zonder jouw akkoord.',
  features: [
    {
      title: 'Rommel en cache opschonen',
      text: 'Appcaches, logs en tijdelijke bestanden die zich vanzelf weer opbouwen als dat nodig is, gegroepeerd zodat je ziet wat elke app bewaart.',
    },
    {
      title: 'Dubbele bestanden vinden',
      text: 'Vergelijkt de inhoud van bestanden, niet alleen de naam, en bewaart altijd één kopie van elk bestand.',
    },
    {
      title: 'Grote en oude bestanden',
      text: 'Bestanden groter dan 100 MB, 500 MB, 1 GB of 5 GB, en bestanden die je al maanden niet hebt geopend. Grote bestanden verwijderen hoort bij Pro.',
      pro: true,
    },
    {
      title: 'Space Lens-kaart',
      text: 'Een kleurenkaart van je mappen, zodat je in één oogopslag ziet wat de meeste ruimte inneemt.',
    },
    {
      title: 'iPhone-reservekopieën en Mail-bijlagen',
      text: 'Vindt oude reservekopieën van iPhone en iPad en bijlagen die Mail heeft bewaard, twee van de grootste verborgen ruimtevreters op een MacBook.',
    },
    {
      title: 'Auto-Clean (automatisch opschonen)',
      text: 'Verplaatst caches, logs en oude tijdelijke bestanden elke 7 dagen of elke maand naar de prullenmand. In de gratis versie blijft dat binnen de 2 GB.',
    },
    {
      title: 'Opschonen voor developers',
      text: 'DerivedData van Xcode, node_modules en buildmappen, met het label “Safe to rebuild” (veilig opnieuw te maken) of “Review first” (eerst bekijken).',
      pro: true,
    },
    {
      title: 'Opslagmelding',
      text: 'Een melding als je opstartschijf bijna vol is, voordat macOS begint te klagen.',
    },
    {
      title: 'Vind elk bestand in gewone taal',
      text: 'Typ “video’s groter dan 1 GB, ouder dan 6 maanden” en zie de lijst. Gratis.',
    },
  ],
  highlights: {
    title: 'Waar ruimte zich verstopt op een gemiddelde MacBook',
    lead: 'Groottes verschillen sterk per Mac. Dit zijn waarden die we vaak zien; de scan toont jouw echte cijfers.',
    items: [
      {
        title: 'Caches van apps',
        size: 'Vaak 2–10 GB',
        text: 'Browsers, Spotify, Slack, Adobe-apps en games bewaren caches die maandenlang groeien. Je kunt ze veilig wissen; apps bouwen op wat ze nodig hebben.',
      },
      {
        title: 'Map Downloads',
        size: 'Vaak 5–30 GB',
        text: "Installatiebestanden, zipbestanden, video's en pdf's die je één keer opende en nooit verplaatste.",
      },
      {
        title: 'Reservekopieën van iPhone en iPad',
        size: 'Kan tientallen GB zijn',
        text: 'Elke lokale reservekopie van een oude telefoon blijft op de Mac tot je hem verwijdert.',
      },
      {
        title: 'Dubbele bestanden',
        size: 'Vaak 1–15 GB',
        text: "Dezelfde foto's, video's en documenten, twee keer bewaard in verschillende mappen.",
      },
      {
        title: 'Grote en vergeten bestanden',
        size: 'Bestanden groter dan 1 GB',
        text: 'Oude schermopnamen, schijfkopieën en projectexports die je niet meer nodig hebt.',
      },
      {
        title: 'Developer- en AI-data',
        size: 'Kan oplopen tot 20–100 GB',
        text: 'Xcode-data, node_modules, simulators en gedownloade AI-modellen op Macs waarop wordt geprogrammeerd.',
      },
    ],
  },
  stepsTitle: 'Schoon de opslag van je Mac op in drie stappen',
  steps: [
    {
      title: 'Scannen',
      text: 'Open MacDiskCleaner en druk op “Scan” (scannen). De app leest je schijf op je eigen Mac en uploadt niets.',
    },
    {
      title: 'Bekijken',
      text: 'Elk onderdeel staat er met grootte, locatie en waarom het is gevonden. Vink aan wat weg mag.',
    },
    {
      title: 'Opschonen',
      text: 'Geselecteerde bestanden gaan naar de prullenmand. Toch niet? Zet ze terug vanuit de prullenmand.',
    },
  ],
  guide: {
    title: 'Gids: veilig ruimte vrijmaken op een MacBook met een opslagcleaner',
    lead: 'De meeste opslagproblemen op een Mac komen door een handvol mappen. Dit gebruikt echt de ruimte, dit kan veilig weg en zo kies je een cleaner die je kunt vertrouwen.',
    sections: [
      {
        h: 'Waarom de opslag van een MacBook zo snel vol raakt',
        p: [
          "Veel modellen van MacBook Air en MacBook Pro hebben 256 GB of 512 GB, en macOS zelf en de updates nemen daar een flink deel van. De rest loopt ongemerkt vol: apps bewaren caches, Berichten en Mail slaan elke bijlage op, Foto's bewaart originelen, en elke lokale iPhone-reservekopie kan zo groot zijn als de telefoon zelf.",
          'macOS heeft vrije ruimte nodig om te werken. Het gebruikt de schijf voor swap, updates en tijdelijke bestanden, dus een bijna volle schijf maakt een Mac traag, niet alleen krap.',
        ],
      },
      {
        h: 'Wat een opslagcleaner moet verwijderen en waar hij af moet blijven',
        p: ['Een goede cleaner richt zich op bestanden die veilig weg kunnen of die je duidelijk niet meer nodig hebt:'],
        list: [
          'Caches en logs die apps zelf weer opbouwen',
          'Dubbele kopieën van hetzelfde bestand, waarbij er altijd één blijft',
          'Oude downloads, installatiebestanden en schijfkopieën',
          'Oude reservekopieën van iPhone en iPad die je niet meer nodig hebt',
          'Grote bestanden die je al maanden niet hebt geopend, nadat je ze hebt bekeken',
        ],
        after: [
          "Hij mag nooit systeembestanden van macOS, je documenten zonder te vragen of iets in je Foto's-bibliotheek verwijderen. MacDiskCleaner slaat beschermde systeemmappen over en verplaatst alles wat je opschoont eerst naar de prullenmand.",
        ],
      },
      {
        h: 'Opslagcleaner of de ingebouwde opslaginstellingen',
        p: [
          'macOS heeft in Systeeminstellingen een pagina Opslag (Algemeen → Opslag) met tips zoals bewaren in iCloud en de prullenmand automatisch legen. Dat is een goed begin, maar je vindt er geen dubbele bestanden, geen caches per app en geen lijst van vergeten grote bestanden in al je mappen. Een opslagcleaner voegt die details toe, en MacDiskCleaner legt ook elk onderdeel uit voordat je het verwijdert.',
        ],
      },
      {
        h: 'Opslagcleaner of geheugencleaner?',
        p: [
          'Opslag is de schijf waar je bestanden staan. Geheugen (RAM) is wat open apps op dit moment gebruiken. Een opslagcleaner maakt schijfruimte vrij; een geheugencleaner toont welke apps RAM gebruiken en helpt je de zware te stoppen. MacDiskCleaner doet beide: de opslagcleaner die je hier leest en een gratis geheugencleaner in de menubalk.',
        ],
      },
      {
        h: 'Zo kies je een veilige opslagcleaner voor je MacBook',
        p: ['Controleer dit voordat je een cleaner installeert:'],
        list: [
          'Ondertekend en genotariseerd door Apple, zodat macOS hem zonder waarschuwing opent',
          'Toont elk bestand vóór verwijdering, zonder iets achter een betaling te verstoppen',
          'Verplaatst bestanden naar de prullenmand in plaats van ze meteen te wissen',
          'Scant op je Mac en uploadt geen bestanden of bestandsnamen',
          'Een duidelijke prijs: een gratis versie of een eenmalige prijs die je vooraf ziet',
        ],
      },
      {
        h: 'Hoeveel vrije ruimte moet een MacBook houden?',
        p: [
          'Houd minstens 10–15% van de schijf vrij, ongeveer 20 GB op een MacBook met 256 GB. Daaronder kunnen macOS-updates mislukken en maakt swappen alles traag. MacDiskCleaner kan je waarschuwen als de schijf bijna vol is, en Auto-Clean voorkomt dat caches zich weer opstapelen.',
        ],
      },
    ],
    ctaTitle: 'Ontdek wat je Mac vult',
    ctaText: 'De scan is gratis en toont elk bestand voordat er iets wordt verwijderd.',
  },
  compareTitle: 'MacDiskCleaner en andere opslagcleaners voor Mac',
  compareLead: 'De meest vergeleken opslagcleaners naast elkaar.',
  rows: [
    {
      label: 'Prijs',
      values: [
        'Gratis versie + Pro voor eenmalig $12.99',
        'Abonnement (vanaf ongeveer $39.95 per jaar)',
        'Gratis',
        'Eenmalig $9.99',
      ],
    },
    { label: 'Rommel en cache opruimen', values: [true, true, true, false] },
    { label: 'Dubbele bestanden vinden', values: [true, true, false, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, true, false, 'Handmatig via de kaart'] },
    { label: 'Visuele kaart van mappen', values: [true, true, false, true] },
    { label: 'Geen abonnement', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Wat is de beste opslagcleaner voor Mac?',
      a: 'De beste toont elk bestand voordat hij het verwijdert, verplaatst bestanden naar de prullenmand, slaat systeembestanden over en heeft een duidelijke prijs. MacDiskCleaner doet dat allemaal, met een gratis versie en Pro voor eenmalig $12.99. CleanMyMac is een breder betaald pakket, DaisyDisk is een visuele schijfkaart en OnyX is een gratis onderhoudsprogramma.',
    },
    {
      q: 'Is er een gratis opslagcleaner voor MacBook?',
      a: 'Ja. MacDiskCleaner is gratis te downloaden: scannen is onbeperkt en je kunt in totaal tot 2 GB gratis opschonen, zonder account of proefperiode. Pro, eenmalig $12.99, maakt opschonen onbeperkt en voegt het verwijderen van grote bestanden, opschonen voor developers en het verwijderen van apps toe.',
    },
    {
      q: 'Is het veilig om een opslagcleaner op een Mac te gebruiken?',
      a: 'Ja, als de app elk onderdeel toont en bestanden naar de prullenmand verplaatst. MacDiskCleaner raakt nooit systeemmappen van macOS aan, legt uit waarom elk bestand is gevonden, en alles wat je opschoont kun je terugzetten uit de prullenmand.',
    },
    {
      q: 'Hoeveel ruimte kan ik vrijmaken op mijn MacBook?',
      a: 'Dat hangt af van je gebruik. Op veel MacBooks komt 10–30 GB vrij uit caches, downloads, dubbele bestanden en oude iPhone-reservekopieën, en op Macs voor programmeren of video vaak veel meer. De scan toont je exacte cijfers voordat je opschoont.',
    },
    {
      q: 'Werkt het op MacBook Air en MacBook Pro met M1 of nieuwer?',
      a: 'Ja. MacDiskCleaner is één universele app met native code voor Apple Silicon en Intel, en werkt met macOS 12 Monterey of nieuwer op MacBook Air, MacBook Pro, iMac, Mac mini en Mac Studio.',
    },
    {
      q: 'Wat is het verschil tussen een opslagcleaner en een geheugencleaner?',
      a: 'Een opslagcleaner maakt ruimte vrij op de schijf waar bestanden staan. Een geheugencleaner gaat over RAM, het geheugen dat open apps gebruiken. MacDiskCleaner heeft beide: opslag opschonen en een gratis geheugenmonitor in de menubalk.',
    },
    {
      q: 'Waarom is Systeemgegevens zo groot op mijn Mac?',
      a: 'Systeemgegevens omvat caches, logs, snapshots van Time Machine, iPhone-reservekopieën en appdata. Een opslagcleaner kan de caches, logs en reservekopieën daarin wissen; snapshots krimpen vanzelf als macOS ruimte nodig heeft. Onze gids over Systeemgegevens legt elk deel uit.',
    },
    {
      q: 'Heb ik een opslagcleaner nodig als ik iCloud gebruik?',
      a: 'Vaak wel. iCloud kan bestanden alleen online bewaren, maar caches, downloads, dubbele bestanden, iPhone-reservekopieën en appdata blijven op de Mac staan. Een cleaner vindt die; iCloud niet.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Ruimte vrijmaken op je MacBook: stap voor stap' },
    { href: '/mac-memory-cleaner', label: 'Geheugencleaner voor Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Schijfruimte analyseren op Mac' },
    { href: '/clear-system-data-mac', label: 'Systeemgegevens wissen op een Mac' },
    { href: '/large-file-finder-mac', label: 'Grote bestanden vinden op Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Dubbele bestanden vinden op Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De beste Mac-cleaners van 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: 'Is 256 GB genoeg voor een MacBook?' },
  ],
  ctaTitle: 'Maak vandaag nog ruimte vrij op je Mac',
  ctaText: 'Download de gratis opslagcleaner voor Mac, scan in een paar minuten en zie elk bestand voordat er iets wordt verwijderd.',
}
