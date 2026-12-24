import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Mac-cleaner — Veilig ruimte vrijmaken op macOS | MacDiskCleaner',
  metaDescription: 'Een Mac-cleaner die laat zien wat hij verwijdert: rommel, caches, dubbele en grote bestanden en appresten. Gratis scannen, eenmalig $12.99, geen abonnement.',
  keywords: [
    'mac cleaner',
    'mac cleaner app',
    'beste mac cleaner',
    'beste schoonmaakprogramma mac',
    'mac opschonen programma',
    'mac opschonen',
    'mac cleaner download',
    'veilige mac cleaner',
    'macbook opschonen',
    'overbodige bestanden verwijderen mac',
  ],
  breadcrumb: 'Mac-cleaner',
  h1: 'De Mac-cleaner die',
  h1Accent: 'laat zien wat hij verwijdert.',
  lead: 'MacDiskCleaner vindt de rommel, caches, dubbele bestanden, grote bestanden en appresten die je Mac vullen en laat je elk onderdeel bekijken voordat het naar de prullenmand gaat.',
  heroPoints: ['Gratis scannen', 'Geen abonnement', 'Eerst naar de prullenmand', 'Apple Silicon en Intel'],
  heroImageAlt: 'MacDiskCleaner met het opslaggebruik en de ruimte die kan worden vrijgemaakt',
  whatIsTitle: 'Wat is een Mac-cleaner?',
  whatIsText: 'Een Mac-cleaner is een app die bestanden vindt die je niet meer nodig hebt – caches, logs, dubbele bestanden, vergeten grote bestanden, oude downloads en resten van verwijderde apps – en ze verwijdert om ruimte vrij te maken. Een goede cleaner laat precies zien wat hij heeft gevonden, verplaatst bestanden naar de prullenmand in plaats van ze te wissen en raakt nooit systeembestanden aan.',
  cleansTitle: 'Wat MacDiskCleaner opruimt',
  cleansLead: 'Eén scan bekijkt alle plekken waar de ruimte op je Mac echt naartoe gaat.',
  cleans: [
    {
      title: 'Rommel en caches',
      text: 'Appcaches, logs, crashrapporten en tijdelijke bestanden die zich in maanden van normaal gebruik ophopen.',
    },
    {
      title: 'Dubbele bestanden',
      text: 'Exacte kopieën, gevonden door de inhoud te vergelijken en niet alleen de namen, met het origineel al gekozen om te bewaren.',
    },
    {
      title: 'Grote en oude bestanden',
      text: 'Bestanden groter dan 100 MB en bestanden die je lang niet hebt geopend, op grootte gesorteerd: de grootste winst eerst.',
    },
    {
      title: 'Rommel in Downloads',
      text: 'Oude installatiebestanden (.dmg, .pkg), archieven en vergeten downloads, veilig om te bekijken en te verwijderen.',
    },
    {
      title: 'Developerbestanden',
      text: 'Xcode DerivedData, simulatorcaches, node_modules, Cargo, Gradle en pakketcaches, gelabeld als veilig of eerst bekijken.',
    },
    {
      title: 'Resten van apps',
      text: 'Verwijder apps samen met de ondersteuningsbestanden, caches en voorkeuren die ze achterlaten.',
      pro: true,
    },
    {
      title: 'Privacysporen',
      text: 'Browsergeschiedenis, cache en cookies, en de miniatuurcache van Snelle weergave.',
      pro: true,
    },
    { title: 'Opstartonderdelen', text: 'Zie en verwijder apps die starten telkens als je inlogt.', pro: true },
    { title: 'Space Lens', text: 'Blader door mappen op grootte en zie precies waar je ruimte blijft.' },
  ],
  bestTitle: 'Zo kies je de beste Mac-cleaner',
  bestLead: 'De beste Mac-cleaner is er een die je met je bestanden kunt vertrouwen. Controleer deze vijf punten voordat je er een installeert.',
  criteria: [
    {
      title: 'Toont alles voordat er iets wordt verwijderd',
      text: 'Je moet elk bestand, de grootte en de locatie kunnen zien, en niets mag automatisch worden verwijderd.',
    },
    {
      title: 'Gebruikt de prullenmand',
      text: 'Bestanden horen eerst naar de prullenmand van macOS te gaan, zodat je een vergissing met Zet terug kunt herstellen.',
    },
    {
      title: 'Blijft van systeembestanden af',
      text: 'Systeemmappen, sleutelhangers en voorkeuren moeten geblokkeerd zijn, waar je ook op klikt.',
    },
    { title: 'Werkt lokaal', text: 'Je bestandsnamen en inhoud mogen nooit worden geüpload voor analyse.' },
    {
      title: 'Is duidelijk over de prijs',
      text: 'Zoek een gratis versie waar je echt iets aan hebt en een prijs die je begrijpt, niet een proefversie die een jaarabonnement wordt.',
    },
  ],
  compareTitle: 'MacDiskCleaner en andere Mac-cleaners',
  compareLead: 'Een eerlijke blik op de cleaners die mensen het vaakst vergelijken.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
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
    {
      label: 'Gratis optie',
      values: [
        'Volledige scan + 2 GB opschonen, geen tijdslimiet',
        'Proefversie van 7 dagen',
        'Volledig gratis',
        'Proefversie scant, maar kan niet verwijderen',
      ],
    },
    { label: 'Rommel en cache opruimen', values: [true, true, true, false] },
    { label: 'Dubbele bestanden vinden', values: [true, true, false, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, true, false, 'Handmatig via de kaart'] },
    { label: 'Apps verwijderen (inclusief resten)', values: ['Pro', true, false, false] },
    { label: 'Opschonen voor developers (Xcode, node_modules…)', values: [true, 'Gedeeltelijk', false, false] },
    { label: 'Scannen op malware', values: [false, true, false, false] },
  ],
  tableNote: 'Prijzen van andere aanbieders zijn globale adviesprijzen en verschillen per regio en actie. Kijk op hun eigen site voor de actuele prijs.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De beste Mac-cleaners van 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vergeleken met CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner vergeleken met OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vergeleken met DaisyDisk' },
  ],
  freeTitle: 'Gratis, zonder tijdslimiet',
  freeFeatures: [
    'Scan je hele Mac zo vaak als je wilt',
    'Zie elk resultaat: niets verborgen of wazig',
    'Ruim in totaal tot 2 GB gratis op',
    'Geen account, geen proefperiode, geen creditcard',
  ],
  freeLink: 'Gratis Mac-cleaner: wat zit erin?',
  proTitle: 'Pro — eenmalig $12.99',
  proFeatures: [
    'Onbeperkt opschonen',
    'Apps verwijderen, inclusief resten',
    'Privacy opschonen en opstartbeheer',
    'Geplande scans en levenslang updates',
  ],
  proLink: 'Bekijk de prijzen',
  howTitle: 'Schoon je Mac op in drie stappen',
  steps: [
    { title: 'Scannen', text: 'Kies een snelle of grondige scan van je thuismap, of selecteer bepaalde mappen.' },
    {
      title: 'Bekijken',
      text: 'Resultaten zijn gegroepeerd op soort, met grootte en locatie. Selecteer wat je wilt verwijderen.',
    },
    {
      title: 'Opschonen',
      text: 'Geselecteerde bestanden gaan naar de prullenmand, dus je kunt alles terugzetten tot je die leegt.',
    },
  ],
  duplicatesImageAlt: 'Dubbele bestanden zoeken in MacDiskCleaner, met identieke bestanden gegroepeerd',
  cleanupImageAlt: 'Opschoonscherm van MacDiskCleaner met rommel en caches om te verwijderen',
  safetyTitle: 'Gemaakt zodat je er je bestanden aan toevertrouwt',
  safetyText: 'Elke opschoning gaat eerst naar de prullenmand. Systeemmappen, sleutelhangers en voorkeuren staan op een vaste blokkeerlijst die vóór elke verwijdering wordt gecontroleerd. Het scannen gebeurt volledig op je Mac: namen, paden en inhoud van bestanden worden nooit geüpload.',
  safetyLink: 'Hoe MacDiskCleaner je bestanden beschermt',
  faq: [
    {
      q: 'Wat is de beste Mac-cleaner?',
      a: 'Dat hangt af van wat je nodig hebt. Wil je ruimte vrijmaken zonder abonnement, dan vindt MacDiskCleaner rommel, dubbele bestanden, grote bestanden en developerdata voor eenmalig $12.99, met een gratis versie. CleanMyMac is het meest complete pakket, inclusief malwarescan, maar is vooral een jaarabonnement. OnyX is gratis maar bedoeld voor technische gebruikers, en DaisyDisk ($9.99) is het best om schijfgebruik visueel te verkennen.',
    },
    {
      q: 'Heb ik een Mac-cleaner nodig?',
      a: 'Niet voor dagelijks gebruik: macOS beheert de meeste tijdelijke bestanden zelf. Een cleaner is handig als je opslag vol raakt of als je snel dubbele bestanden, vergeten grote bestanden, oude downloads en resten van verwijderde apps wilt vinden. Die zijn met de hand lastig op te sporen.',
    },
    {
      q: 'Is het veilig om een Mac-cleaner te gebruiken?',
      a: 'Ja, als hij laat zien wat hij verwijdert, bestanden naar de prullenmand verplaatst in plaats van ze te wissen, en systeembestanden blokkeert. MacDiskCleaner doet alle drie: je keurt elke verwijdering goed, alles gaat eerst naar de prullenmand, en systeemmappen, sleutelhangers en voorkeuren kunnen nooit worden verwijderd.',
    },
    {
      q: 'Bestaat er een gratis Mac-cleaner?',
      a: 'Ja. MacDiskCleaner is gratis te downloaden en scant zonder tijdslimiet, en je kunt in totaal tot 2 GB gratis opschonen. OnyX is ook gratis, maar is eerder een gereedschapskist voor onderhoud dan een cleaner die je begeleidt.',
    },
    {
      q: 'Heeft macOS een ingebouwde Mac-cleaner?',
      a: 'Deels. Systeeminstellingen → Algemeen → Opslag geeft tips zoals bewaren in iCloud, opslag optimaliseren en de prullenmand automatisch legen, en laat je grote bestanden in Documenten bekijken. Het vindt geen dubbele bestanden op je hele Mac en wist geen appcaches of developerbestanden.',
    },
    {
      q: 'Wordt mijn Mac sneller van een Mac-cleaner?',
      a: 'Het helpt vooral als je opstartschijf bijna vol is, omdat macOS vrije ruimte nodig heeft voor virtueel geheugen, updates en caches. Heb je al veel vrije ruimte, dan wordt je Mac niet merkbaar sneller van bestanden opschonen. Onnodige inlogonderdelen verwijderen helpt meestal meer.',
    },
    {
      q: 'Welke Macs ondersteunt MacDiskCleaner?',
      a: 'Elke Mac met macOS 12 Monterey of nieuwer, met Apple Silicon (M1 en nieuwer) of Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio en Mac Pro.',
    },
    {
      q: 'Is MacDiskCleaner een abonnement?',
      a: 'Nee. Pro is één betaling van $12.99, met levenslange updates en 30 dagen geld terug. Eén licentie activeert één Mac, en je kunt die overzetten naar een nieuwe Mac.',
    },
    {
      q: 'Verwijdert MacDiskCleaner virussen of malware?',
      a: 'Nee. Het is een opslagcleaner zonder malwarescanner. macOS heeft zijn eigen ingebouwde bescherming tegen malware (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Rommel opruimen op een Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac bijna vol? Zo los je het op' },
    { href: '/clear-system-data-mac', label: 'Systeemgegevens wissen op een Mac' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De beste gratis Mac-cleaners in 2026' },
  ],
  ctaTitle: 'Probeer de Mac-cleaner gratis',
  ctaText: 'Download, scan en zie precies wat er weg kan. Geen account nodig.',
}
