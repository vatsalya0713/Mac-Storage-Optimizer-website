import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Dubbele bestanden vinden op Mac en kopieën verwijderen | MacDiskCleaner',
  metaDescription: 'Vind dubbele bestanden op je Mac op basis van inhoud, niet alleen naam. Eén kopie blijft altijd bewaard, de rest gaat naar de prullenmand. Gratis scannen.',
  keywords: [
    'dubbele bestanden vinden mac',
    'dubbele bestanden zoeken mac',
    'dubbele bestanden verwijderen mac',
    'dubbele bestanden wissen mac',
    'dubbele bestanden vinden mac gratis',
    'dubbele bestanden opschonen mac',
    "dubbele foto's en bestanden mac",
  ],
  breadcrumb: 'Dubbele bestanden vinden',
  h1: 'Vind dubbele bestanden op je Mac',
  h1Accent: 'en houd er één over.',
  lead: "MacDiskCleaner vergelijkt de inhoud van bestanden om exacte kopieën overal op je Mac te vinden (downloads, documenten, foto's, video's en archieven) en kiest alvast de beste kopie om te bewaren, zodat je alleen de extra's verwijdert.",
  heroPoints: ['Vergelijkt op inhoud', 'Eén kopie blijft altijd bewaard', 'Gratis scannen', 'Eerst naar de prullenmand'],
  imageAlt: 'MacDiskCleaner met groepen identieke bestanden en een markering bij de kopie die blijft',
  whatIsTitle: 'Wat is een app om dubbele bestanden te vinden?',
  whatIsText: "Zo'n app zoekt bestanden met precies dezelfde inhoud, ook als naam of map verschilt, en groepeert ze zodat je de extra kopieën kunt verwijderen. Omdat er op inhoud wordt vergeleken, en niet alleen op naam of grootte, worden twee verschillende bestanden nooit als hetzelfde gezien.",
  featuresTitle: 'Dubbele bestanden, zorgvuldig behandeld',
  featuresLead: 'Gemaakt om de kopie te beschermen die je echt nodig hebt.',
  features: [
    {
      title: 'Vergelijken op inhoud',
      text: 'Bestanden worden vergeleken met een vingerafdruk van hun inhoud, dus verschillende bestanden met dezelfde naam worden nooit aangemerkt.',
    },
    {
      title: 'Bewaar de juiste kopie',
      text: 'In elke groep krijgt één kopie het label “Keep” (bewaren). Die kun je niet selecteren, dus je kunt ze niet per ongeluk allemaal verwijderen.',
    },
    {
      title: 'Zie wat het oplevert',
      text: 'Elke groep toont hoeveel ruimte vrijkomt als je de extra kopieën verwijdert, zodat je weet waar het loont.',
    },
    {
      title: 'Elk soort bestand',
      text: "Foto's, video's, muziek, pdf's, installatiebestanden en archieven, overal in de mappen die je scant.",
    },
    { title: 'Openen of tonen', text: 'Open een kopie of toon die in de Finder voordat je beslist.' },
    {
      title: 'Eerst de prullenmand',
      text: 'Extra kopieën gaan naar de prullenmand, dus je kunt alles terugzetten tot je die leegt.',
    },
  ],
  stepsTitle: 'Dubbele bestanden verwijderen in drie stappen',
  steps: [
    { title: 'Scannen', text: 'Scan je thuismap of kies de mappen die je wilt controleren.' },
    { title: 'Groepen bekijken', text: 'Elke groep toont alle kopieën, hun locatie en welke er blijft.' },
    {
      title: "Extra's verwijderen",
      text: 'Verplaats de extra kopieën naar de prullenmand en krijg de ruimte terug.',
    },
  ],
  compareTitle: 'MacDiskCleaner en andere apps voor dubbele bestanden',
  compareLead: 'Hoe de meest vergeleken apps met dubbele bestanden omgaan.',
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
    { label: 'Dubbele bestanden vinden', values: [true, true, false, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, true, false, 'Handmatig via de kaart'] },
    { label: 'Rommel en cache opruimen', values: [true, true, true, false] },
    { label: 'Opschonen voor developers (Xcode, node_modules…)', values: [true, 'Gedeeltelijk', false, false] },
  ],
  faq: [
    {
      q: 'Hoe vind ik dubbele bestanden op een Mac?',
      a: "macOS heeft geen ingebouwde functie om dubbele bestanden te vinden (Foto's voegt alleen dubbele foto's in de eigen bibliotheek samen). Het snelst gaat het met een app als MacDiskCleaner, die de inhoud van bestanden in de gekozen mappen vergelijkt en de kopieën groepeert.",
    },
    {
      q: 'Is het veilig om dubbele bestanden te verwijderen?',
      a: 'Ja, zolang er één kopie blijft en de bestanden echt identiek zijn. MacDiskCleaner groepeert alleen bestanden met dezelfde inhoud, bewaart altijd één kopie en verplaatst de rest naar de prullenmand, zodat je ze kunt terugzetten.',
    },
    {
      q: 'Is er een gratis app om dubbele bestanden te vinden op Mac?',
      a: 'Ja. MacDiskCleaner vindt dubbele bestanden gratis en zonder tijdslimiet, en je kunt in totaal tot 2 GB gratis verwijderen. Pro (eenmalig $12.99) haalt die limiet weg.',
    },
    {
      q: "Vindt het ook dubbele foto's?",
      a: "Het vindt exact gelijke foto- en videobestanden in je mappen. Voor foto's in de app Foto's gebruik je het album met dubbele foto's van die app zelf; dat voegt ze veilig samen in de bibliotheek.",
    },
    {
      q: 'Welke kopie blijft bewaard?',
      a: 'MacDiskCleaner stelt voor welke kopie blijft, meestal die op de logischste plek, zoals Documenten in plaats van Downloads. Jij kiest welke van de andere kopieën weggaan.',
    },
    {
      q: 'Tellen bestanden met dezelfde naam als dubbel?',
      a: 'Nee. Twee bestanden worden alleen gegroepeerd als hun inhoud identiek is. Bestanden met dezelfde naam maar andere inhoud blijven ongemoeid.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Dubbele bestanden vinden op een MacBook' },
    { href: '/blog/duplicate-photos-mac', label: "Dubbele foto's verwijderen op een Mac" },
    { href: '/large-file-finder-mac', label: 'Grote bestanden vinden op een Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Schijfruimte analyseren op Mac' },
    { href: '/mac-cleaner', label: 'Mac-cleaner' },
  ],
  ctaTitle: 'Vind de kopieën die je niet nodig hebt',
  ctaText: 'Download gratis, scan je Mac en zie hoeveel ruimte dubbele bestanden innemen.',
}
