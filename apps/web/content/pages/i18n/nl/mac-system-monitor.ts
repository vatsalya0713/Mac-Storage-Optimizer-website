import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Gratis Mac-systeemmonitor: processor, geheugen | MacDiskCleaner',
  metaDescription: 'Gratis systeemmonitor voor Mac: live processor, geheugendruk, schijf, netwerk, batterijconditie, temperatuur, drukste apps en een widget met meldingen.',
  keywords: [
    'mac systeemmonitor',
    'mac cpu monitor',
    'systeemmonitor menubalk mac',
    'alternatief activiteitenweergave mac',
    'batterijconditie controleren mac',
    'mac temperatuur meten',
    'mac geheugen monitor',
    'mac prestaties monitor gratis',
  ],
  breadcrumb: 'Mac-systeemmonitor',
  h1: 'Zie wat je Mac doet,',
  h1Accent: 'in één oogopslag.',
  lead: 'De monitor van MacDiskCleaner toont live processor, geheugendruk, schijf, netwerk, batterijconditie en temperatuur, rangschikt de apps die het meeste gebruiken en waarschuwt vanuit de menubalk voordat je Mac traag wordt of volloopt.',
  heroPoints: ['Gratis', 'Menubalkwidget', 'Slimme meldingen', 'Apple Silicon en Intel'],
  imageAlt: 'Monitorscherm van MacDiskCleaner met live processor, geheugen, schijf, netwerk, batterij en topapps',
  whatIsTitle: 'Waarom een systeemmonitor op een Mac gebruiken?',
  whatIsText: 'Activiteitenweergave toont elk proces. Dat is veel leeswerk als je alleen wilt weten waarom de ventilator lawaai maakt of de Mac traag aanvoelt. Een systeemmonitor zet de cijfers die ertoe doen op één scherm (processor, geheugendruk, swap, schijfactiviteit, batterij en temperatuur), wijst de app erachter aan en meldt het als iets aandacht nodig heeft.',
  featuresTitle: 'Alles wat telt, op één scherm',
  featuresLead: 'Live cijfers, de apps erachter en een seintje als het erop aankomt.',
  features: [
    {
      title: 'Processor en geheugen, live',
      text: 'Processor gesplitst in gebruiker en systeem, geheugen in app, vast en gecomprimeerd, plus geheugendruk en swap.',
    },
    {
      title: 'Schijf en netwerk',
      text: 'Lezen/schrijven van de schijf en download/upload van het netwerk, elke 2 seconden bijgewerkt.',
    },
    {
      title: 'Batterijconditie',
      text: 'Lading, oplaadstatus, aantal laadcycli en batterijconditie op één kaart.',
    },
    {
      title: 'Temperatuur',
      text: '“Normal” (normaal), “Warm” (warm) of “Hot” (heet) in één oogopslag, met een melding als je Mac heet wordt.',
    },
    {
      title: 'Topapps',
      text: 'De apps die het meeste processor, geheugen of schijf gebruiken. Gratis zie je de top 3; met Pro zie je alles en kun je ze stoppen.',
      pro: true,
    },
    {
      title: 'Menubalkwidget en meldingen',
      text: 'Vrije ruimte, processor, geheugen of batterij naast de klok, plus meldingen bij weinig geheugen, een app die de processor bezet houdt, een hete Mac en een bijna volle schijf.',
    },
  ],
  stepsTitle: 'Ontdek in drie stappen waarom je Mac traag is',
  steps: [
    { title: 'Open de monitor', text: 'Of klik op het menubalksymbool voor de snelle weergave.' },
    {
      title: 'Vind de oorzaak',
      text: 'Hoge geheugendruk, een drukke processor of een hete Mac, en de app erachter.',
    },
    {
      title: 'Los het op',
      text: 'Stop de app, maak schijfruimte vrij voor swap of verwijder inlogonderdelen die je niet nodig hebt.',
    },
  ],
  compareTitle: 'Systeem in de gaten houden: MacDiskCleaner en andere Mac-apps',
  compareLead: 'Een eerlijke blik op de meest vergeleken apps.',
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
    { label: 'Live geheugendruk', values: [true, true, false, false] },
    { label: 'Apps die het meeste geheugen gebruiken', values: [true, true, false, false] },
    { label: 'Meldingen bij weinig geheugen', values: [true, true, false, false] },
    { label: 'Geen abonnement', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Is er een gratis systeemmonitor voor Mac?',
      a: 'Ja. De monitor, menubalkwidget en slimme meldingen van MacDiskCleaner zijn gratis. Pro (eenmalig $12.99) voegt 15 minuten geschiedenis, alle apps in de lijst en apps stoppen vanuit de monitor toe.',
    },
    {
      q: 'Hoe controleer ik de batterijconditie op een Mac?',
      a: 'Open Systeeminstellingen ▸ Batterij en klik op de infoknop naast de batterijconditie, of open de monitor in MacDiskCleaner om lading, laadcycli en conditie samen te zien.',
    },
    {
      q: 'Hoe zie ik processor en geheugen in de menubalk?',
      a: 'Zet in MacDiskCleaner de menubalkwidget aan via Settings ▸ Alerts & Menu Bar (Instellingen ▸ Meldingen en menubalk) en kies of je vrije ruimte, processor, geheugen of batterij naast het symbool wilt zien.',
    },
    {
      q: 'Waarom wordt mijn Mac heet?',
      a: 'Meestal houdt één app de processor bezig: een browsertabblad, een video-export of een vastgelopen hulpproces. De monitor toont de grootste gebruiker; die stoppen of herstarten koelt de Mac normaal gesproken af.',
    },
    {
      q: 'Vertraagt de monitor mijn Mac?',
      a: 'Nee. Hij leest elke 2 seconden systeemtellers uit, en dat kost een heel klein beetje processorkracht.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'RAM-gebruik in de menubalk zien' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Welke app vertraagt mijn Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Wat trekt de batterij van mijn MacBook leeg?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternatief voor Activiteitenweergave' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Gids voor een systeemmonitor in de menubalk' },
    { href: '/mac-memory-cleaner', label: 'Geheugencleaner voor Mac' },
    { href: '/blog/speed-up-mac', label: 'Een trage Mac sneller maken' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Geheugen vrijmaken op een Mac' },
  ],
  ctaTitle: 'Weet waarom je Mac traag wordt',
  ctaText: 'Download gratis en zet de menubalkwidget aan. Geen account nodig.',
}
