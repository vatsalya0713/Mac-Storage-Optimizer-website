import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Apps verwijderen op Mac, met alle resten | MacDiskCleaner',
  metaDescription: 'Verwijder Mac-apps volledig: MacDiskCleaner vindt de caches, voorkeuren, containers en ondersteunende bestanden die een app achterlaat en verwijdert ze mee.',
  keywords: [
    'apps verwijderen mac',
    'app volledig verwijderen mac',
    'programma verwijderen mac',
    'resten van apps verwijderen mac',
    'hoe verwijder je een app volledig op mac',
    'application support verwijderen mac',
    'mac uninstaller',
  ],
  breadcrumb: 'Apps verwijderen op Mac',
  h1: 'Verwijder Mac-apps',
  h1Accent: 'en alles wat ze achterlaten.',
  lead: 'Sleep je een app naar de prullenmand, dan blijven caches, voorkeuren en ondersteunende bestanden op je Mac staan. MacDiskCleaner vindt die resten, toont elk met de grootte en verwijdert ze samen met de app.',
  heroPoints: [
    'Vindt achtergebleven bestanden',
    'Toont eerst elk bestand',
    'Eerst naar de prullenmand',
    'Apple Silicon en Intel',
  ],
  imageAlt: 'MacDiskCleaner met een app, de versie, wanneer die voor het laatst is geopend en resten gegroepeerd in Application Support, Caches, Preferences en Logs',
  whatIsTitle: 'Wat is een uninstaller voor Mac?',
  whatIsText: 'Een uninstaller verwijdert een app samen met de bestanden die hij buiten het app-pakket heeft gemaakt: in Application Support, Caches, Preferences, Containers, Group Containers en Logs. Sleep je een app naar de prullenmand, dan gaat alleen de app zelf weg, dus die resten kunnen na verloop van tijd oplopen tot gigabytes.',
  featuresTitle: 'Schoon verwijderen, bestand voor bestand',
  featuresLead: 'Zie wat een app echt inneemt voordat je hem verwijdert.',
  features: [
    {
      title: 'Volledige grootte van de app',
      text: 'Elke app toont het totaal van ‘app + data’, zodat je weet wat je echt terugkrijgt.',
    },
    {
      title: 'Resten vinden',
      text: 'Bestanden in Application Support, Caches, Preferences, Containers, Group Containers en Logs, gekoppeld via de naam en de bundle-identifier van de app.',
    },
    {
      title: 'Kies wat weg mag',
      text: 'Resten zijn gegroepeerd op soort, met locatie en grootte. Vink uit wat je wilt houden, of verwijder alleen de resten om een app opnieuw in te stellen.',
    },
    {
      title: 'Vind apps die je niet gebruikt',
      text: 'Filter op “Unused” (90 dagen niet geopend) of “Large” (1 GB of meer), sorteer op naam of grootte en zie wanneer elke app voor het laatst is geopend.',
    },
    {
      title: 'Eerst de prullenmand',
      text: 'De app en de bestanden gaan naar de prullenmand, dus je kunt ze terugzetten tot je die leegt.',
    },
    {
      title: 'Apps van Apple beschermd',
      text: 'De ingebouwde apps van Apple staan niet in de lijst en kunnen dus niet per ongeluk weg. Elk bestand doorloopt bovendien dezelfde veiligheidscontrole als in de rest van de app.',
    },
  ],
  stepsTitle: 'Een app volledig verwijderen in drie stappen',
  steps: [
    {
      title: 'Kies de app',
      text: 'Open “Uninstaller” (apps verwijderen) en kies een app. Gebruik “Unused”, “Large” of het zoekveld om te vinden wat weg kan.',
    },
    {
      title: 'Resten bekijken',
      text: 'Zie de versie, de locatie, wanneer de app voor het laatst is geopend en elk ondersteunend bestand, elke cache en voorkeur, gegroepeerd op soort.',
    },
    {
      title: 'Verwijderen',
      text: 'Klik op “Uninstall…” (verwijderen) en bevestig. De app en de geselecteerde bestanden gaan samen naar de prullenmand.',
    },
  ],
  compareTitle: 'MacDiskCleaner en andere manieren om apps te verwijderen',
  compareLead: 'Hoe de meest vergeleken apps het verwijderen aanpakken.',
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
    { label: 'Apps verwijderen (inclusief resten)', values: ['Pro', true, false, false] },
    { label: 'Toont elk restbestand vóór verwijdering', values: [true, true, false, false] },
    { label: 'Rommel en cache opruimen', values: [true, true, true, false] },
    { label: 'Dubbele bestanden vinden', values: [true, true, false, false] },
    { label: 'Scannen op malware', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Hoe verwijder ik een app volledig van een Mac?',
      a: 'Stop de app, sleep hem uit Apps naar de prullenmand en verwijder daarna de resten uit ~/Library: Application Support, Caches, Preferences, Containers, Group Containers en Logs. MacDiskCleaner vindt die bestanden voor je en verwijdert ze in één stap samen met de app.',
    },
    {
      q: 'Is een app verwijderd als ik hem naar de prullenmand sleep?',
      a: 'De app wel, maar niet de bestanden die hij in je map Bibliotheek heeft gemaakt. Die caches, voorkeuren en ondersteunende bestanden blijven op je Mac tot je ze verwijdert.',
    },
    {
      q: 'Is apps verwijderen gratis?',
      a: 'Het verwijderen van apps hoort bij Pro (eenmalig $12.99). In de gratis versie toont het dashboard wel hoeveel apps je hebt en hoeveel ruimte ze samen met hun data innemen.',
    },
    {
      q: 'Kan ik de ingebouwde apps van Apple verwijderen?',
      a: 'Nee. Apps die bij macOS horen, zoals Safari, worden door het systeem beschermd en MacDiskCleaner verwijdert ze niet.',
    },
    {
      q: 'Welke apps worden gevonden?',
      a: 'Apps in de map Apps en in je persoonlijke map Apps, ook die één map dieper staan. Apples eigen apps worden overgeslagen, en MacDiskCleaner kan zichzelf niet verwijderen terwijl het open is.',
    },
    {
      q: 'Kan ik een app opnieuw instellen zonder hem te verwijderen?',
      a: 'Ja. Vink de app zelf uit, laat de resten geselecteerd en klik op “Remove Selected…” (selectie verwijderen). De app blijft geïnstalleerd en begint opnieuw, alsof je hem voor het eerst opent.',
    },
    {
      q: 'Wat als ik per ongeluk iets verwijder?',
      a: 'Alles gaat eerst naar de prullenmand. Open de prullenmand in de Finder, selecteer de onderdelen en kies Zet terug.',
    },
    {
      q: 'Kunnen achtergebleven bestanden veilig weg?',
      a: 'Van een app die je hebt verwijderd wel: het zijn de caches, instellingen en data ervan. Wil je de app misschien opnieuw installeren met je instellingen, vink dan de mappen Preferences en Application Support uit voordat je hem verwijdert.',
    },
  ],
  related: [
    {
      href: '/blog/how-to-delete-files-mac-wont-delete',
      label: 'Bestanden die je niet kunt verwijderen op een Mac',
    },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Apps verwijderen op een Mac' },
    { href: '/mac-cleaner', label: 'Mac-cleaner' },
    { href: '/mac-optimizer', label: 'Mac-opslag optimaliseren' },
  ],
  ctaTitle: 'Verwijder apps helemaal',
  ctaText: 'Download gratis en zie hoeveel ruimte elke app met zijn resten echt inneemt.',
}
