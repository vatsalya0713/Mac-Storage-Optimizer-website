import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Schijfanalyse voor Mac: zie wat ruimte inneemt | MacDiskCleaner',
  metaDescription: 'Gratis schijfanalyse voor Mac: zie op een kleurenkaart van je mappen wat ruimte inneemt, vind snel grote bestanden en verwijder ze veilig.',
  keywords: [
    'schijfanalyse mac',
    'mac opslag analyseren',
    'opslaganalyse mac',
    'schijfruimte analyseren mac',
    'schijfgebruik mac',
    'wat neemt ruimte in op mijn mac',
    'mac opslag kaart',
    'schijfruimte bekijken mac',
    'mac opslag analyseren gratis',
  ],
  breadcrumb: 'Schijfruimte analyseren',
  h1: 'Zie precies wat er',
  h1Accent: 'ruimte inneemt op je Mac.',
  lead: 'MacDiskCleaner tekent je schijf als gekleurde blokken, zo groot als de ruimte die ze gebruiken. Vind de grootste mappen in seconden, duik erin en verwijder wat je niet nodig hebt, direct vanaf de kaart.',
  heroPoints: ['Gratis scannen', 'Visuele mappenkaart', 'Verwijderen vanaf de kaart', 'Apple Silicon en Intel'],
  imageAlt: 'Schijfanalyse van MacDiskCleaner met het opslaggebruik van de Mac per categorie',
  whatIsTitle: 'Wat is een schijfanalyse voor Mac?',
  whatIsText: 'Een app voor schijfanalyse (of opslaganalyse) scant je schijf en toont hoeveel ruimte elke map en elk bestand gebruikt, zodat je in één oogopslag ziet wat je Mac vult. Anders dan het scherm Opslag in Systeeminstellingen toont hij echte mappen, ook verborgen caches en de grote onderdelen van ‘Systeemgegevens’, en niet alleen brede categorieën.',
  featuresTitle: 'Alles wat je nodig hebt om je opslag te begrijpen',
  featuresLead: 'Van een overzicht in één blik tot het ene bestand dat 40 GB opslokt.',
  features: [
    {
      title: 'Space Lens-kaart',
      text: 'Elke map is een blok, zo groot als de ruimte die hij gebruikt. Klik om in te zoomen en ga met één klik terug.',
    },
    {
      title: 'Opslag per categorie',
      text: "Apps, documenten, foto's, developerbestanden, caches en Systeemgegevens, elk met de echte grootte.",
    },
    {
      title: 'Grote bestanden vinden',
      text: 'Bestanden groter dan 100 MB, 500 MB, 1 GB of 5 GB, de grootste eerst.',
    },
    {
      title: 'Zoeken in gewone taal',
      text: "Typ “video’s groter dan 1 GB, ouder dan 6 maanden” en zie meteen de bestanden.",
    },
    {
      title: 'Verwijderen vanaf de kaart',
      text: 'Klik met rechts op een blok om het in de Finder te tonen of na een controle naar de prullenmand te verplaatsen.',
    },
    {
      title: 'Live schijfactiviteit',
      text: 'Zie lees- en schrijfsnelheid en vrije ruimte in realtime veranderen in de monitor.',
    },
  ],
  stepsTitle: 'Vind in drie stappen wat je schijf gebruikt',
  steps: [
    { title: 'Scannen', text: 'Open MacDiskCleaner en scan je opstartschijf of een map naar keuze.' },
    {
      title: 'Verkennen',
      text: 'Bekijk de grootste blokken in Space Lens of sorteer de lijst op grootte om te zien waar de ruimte blijft.',
    },
    {
      title: 'Ruimte vrijmaken',
      text: 'Verplaats wat je niet nodig hebt naar de prullenmand. Je kunt alles terugzetten tot je die leegt.',
    },
  ],
  compareTitle: 'MacDiskCleaner en andere apps voor schijfanalyse',
  compareLead: 'Hoe de meest vergeleken apps de schijf analyseren.',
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
    { label: 'Visuele kaart van mappen', values: [true, true, false, true] },
    { label: 'Verwijderen vanaf de kaart', values: [true, true, false, true] },
    { label: 'Grote en oude bestanden vinden', values: [true, true, false, 'Handmatig via de kaart'] },
    { label: 'Dubbele bestanden vinden', values: [true, true, false, false] },
    { label: 'Rommel en cache opruimen', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Hoe zie ik wat er ruimte inneemt op mijn Mac?',
      a: 'Open Apple-menu → Systeeminstellingen → Algemeen → Opslag voor een overzicht per categorie. Wil je map voor map kijken, gebruik dan een app als MacDiskCleaner: die brengt elke map op grootte in kaart, zodat je de grootste meteen ziet en kunt openen om de bestanden erin te vinden.',
    },
    {
      q: 'Wat is de beste app voor schijfanalyse op Mac?',
      a: 'Kies er een die echte mappen toont en je er veilig iets mee laat doen. MacDiskCleaner combineert een visuele kaart met het opschonen van grote bestanden, dubbele bestanden en rommel: gratis scannen, en eenmalig $12.99 voor onbeperkt opschonen. DaisyDisk is een bekende app met alleen een kaart, en CleanMyMac heeft een vergelijkbare kaart in zijn abonnement.',
    },
    {
      q: 'Is er een gratis app voor schijfanalyse op Mac?',
      a: 'Ja. MacDiskCleaner is gratis te downloaden en scant zonder tijdslimiet, en de kaart, het zoeken en de lijst met grote bestanden zijn gratis. Je kunt ook in totaal tot 2 GB gratis opschonen.',
    },
    {
      q: 'Waarom is Systeemgegevens zo groot op mijn Mac?',
      a: 'Systeemgegevens omvat caches, logs, lokale snapshots van Time Machine, iPhone-reservekopieën en ondersteunende bestanden van apps. Een schijfanalyse laat zien welke van die mappen groot zijn. Onze gids over Systeemgegevens legt uit welke delen veilig weg kunnen.',
    },
    {
      q: 'Verwijdert een app voor schijfanalyse zelf bestanden?',
      a: 'Nee. MacDiskCleaner verwijdert nooit iets uit zichzelf. Je kiest wat er weg mag, en het gaat eerst naar de prullenmand zodat je het kunt terugzetten.',
    },
    {
      q: 'Werkt het met externe schijven?',
      a: 'Ja. Je kunt elke map of aangesloten schijf scannen die de app van macOS mag lezen. Geef Volledige schijftoegang als daarom wordt gevraagd, voor volledige resultaten in je thuismap.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Mac-opslag opschonen' },
    { href: '/large-file-finder-mac', label: 'Grote bestanden vinden op een Mac' },
    { href: '/clear-system-data-mac', label: 'Systeemgegevens wissen op een Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac bijna vol? Zo los je het op' },
    { href: '/mac-optimizer', label: 'Mac-opslag optimaliseren' },
  ],
  ctaTitle: 'Zie wat je Mac vult',
  ctaText: 'Download gratis, scan je schijf en zie elke map op grootte. Geen account nodig.',
}
