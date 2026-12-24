import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'MacDiskCleaner voor Mac downloaden — Gratis, Apple Silicon en Intel',
  metaDescription: 'Download de nieuwste MacDiskCleaner: één gratis universele app voor Macs met Apple Silicon en Intel en macOS 12 of nieuwer. Geen account, met SHA-256-checksum.',
  breadcrumb: 'Downloaden',
  h1: 'Eén download.',
  h1Accent: 'Voor elke Mac.',
  lead: 'MacDiskCleaner is één universele app, native gebouwd voor Apple Silicon en Intel. Je hoeft geen versie te kiezen; de app draait snel op elke Mac.',
  versionLine: 'Versie {version} · {size} MB · uitgebracht op {date}',
  whatsNew: 'Wat is er nieuw',
  verify: 'Checksum controleren',
  recommended: 'AANBEVOLEN · ONDERTEKEND EN DOOR APPLE GENOTARISEERD',
  dmgTitle: 'Downloaden en installeren in 3 stappen',
  dmgText: 'Ondertekend met een Apple Developer ID en door Apple genotariseerd. Open de download, sleep MacDiskCleaner naar Apps en open de app: geen Terminal en geen beheerderswachtwoord nodig.',
  dmgButton: 'Download MacDiskCleaner',
  steps: [
    {
      title: 'Downloaden',
      text: 'Klik op de knop hierboven. Het universele bestand is ongeveer 8 MB en werkt op Apple Silicon en Intel.',
    },
    { title: 'Sleep naar Apps', text: 'Open het gedownloade bestand en sleep MacDiskCleaner naar de map Apps.' },
    {
      title: 'Open de app',
      text: 'Start de app vanuit Apps of Launchpad. macOS kan je één keer vragen om een app van internet te bevestigen: klik op Open.',
    },
  ],
  trust: '<b>Door Apple genotariseerd.</b> Elke versie wordt vóór publicatie gecontroleerd door de notarisdienst van Apple. Updates installeer je in de app en ze worden gecontroleerd met een gepubliceerde checksum.',
  terminalTitle: 'Liever Terminal?',
  terminalText: 'Eén regel downloadt de nieuwste versie, controleert de gepubliceerde SHA-256-checksum, installeert de app in Apps en opent hem. Handig als je veel Macs instelt.',
  terminalHint: 'Open Terminal (Apps → Hulpprogramma’s), plak de regel en druk op Return.',
  viewScript: 'Bekijk het script',
  reqTitle: 'Systeemvereisten',
  requirements: [
    'macOS 12 Monterey of nieuwer',
    'Apple Silicon (M1 of nieuwer) of Intel-processor',
    'Ongeveer 50 MB vrije schijfruimte',
    'Geen account of registratie nodig',
  ],
  afterTitle: 'Na de installatie: je eerste scan',
  afterSteps: [
    {
      title: 'Sta Volledige schijftoegang toe (optioneel)',
      text: 'macOS verbergt sommige mappen, zoals Safari, Mail en bepaalde appdata, totdat je toegang geeft. De app toont een balk met de knop “Open Settings” (open instellingen). Er wordt niets geüpload en je kunt deze stap overslaan.',
    },
    {
      title: 'Start een scan',
      text: 'De weergaven Dashboard en Storage (opslag) laten per categorie zien wat je schijf gebruikt. Space Lens zet mappen op volgorde van grootte, zodat je ziet waar de ruimte is gebleven.',
    },
    {
      title: 'Bekijk wat er is gevonden',
      text: 'Bekijk dubbele bestanden, grote en oude bestanden, oude downloads, rommel en developerdata. Elk onderdeel toont grootte en locatie: jij bepaalt wat weg mag.',
    },
    {
      title: 'Veilig opschonen',
      text: 'Verwijderde bestanden gaan eerst naar de prullenmand. Toch niet? Zet ze terug via “Recently Deleted” (recent verwijderd). De gratis versie ruimt in totaal tot 2 GB op.',
    },
  ],
  faq: [
    {
      q: 'Is de download gratis?',
      a: 'Ja. De download is gratis en de gratis versie verloopt nooit: scan alles en ruim in totaal tot 2 GB gratis op. Pro is een optionele upgrade van eenmalig $12.99.',
    },
    {
      q: 'Welke versie heb ik nodig voor een Mac met M-chip of Intel?',
      a: 'Er is maar één versie. De app is universeel en bevat native code voor Apple Silicon en Intel, dus dezelfde download draait op beide native.',
    },
    {
      q: 'Krijg ik een waarschuwing van macOS bij het openen?',
      a: 'MacDiskCleaner is ondertekend met een Apple Developer ID en door Apple genotariseerd, dus je ziet geen melding over een “onbekende ontwikkelaar” of dat de app “niet kan worden gecontroleerd”. De eerste keer vraagt macOS te bevestigen dat je een app van internet wilt openen; dat is normaal voor apps van buiten de App Store. Klik op Open.',
    },
    {
      q: 'Hoe werk ik MacDiskCleaner bij?',
      a: 'De app zoekt zelf naar updates en installeert ze met één klik, dus je hoeft niet opnieuw van de website te downloaden.',
    },
    {
      q: 'Hoe verwijder ik de app?',
      a: 'Stop de app en sleep MacDiskCleaner van Apps naar de prullenmand. De instellingen staan in ~/Library/Application Support/MacStorageOptimizer en kun je op dezelfde manier verwijderen.',
    },
    {
      q: 'Is het veilig om MacDiskCleaner te downloaden?',
      a: 'Ja. Elke versie is ondertekend met een Apple Developer ID en door Apple genotariseerd, en de SHA-256-checksum staat op de pagina Beveiliging. De download bevat alleen de app: geen advertenties, geen extra software, geen account.',
    },
    {
      q: 'Is Volledige schijftoegang nodig?',
      a: 'Nee, het is optioneel. Zonder deze toegang scant de app nog steeds je gebruikersmappen, maar macOS verbergt sommige locaties zoals data van Safari en Mail. Je kunt de toegang later geven via de balk in de app of via Systeeminstellingen › Privacy en beveiliging › Volledige schijftoegang.',
    },
    {
      q: 'Mag ik de app op meer dan één Mac installeren?',
      a: 'Ja. De gratis versie mag op zoveel Macs als je wilt. Een Pro-licentie ($12.99) activeer je op één Mac, Gezin ($24.99) op maximaal vijf.',
    },
  ],
}
