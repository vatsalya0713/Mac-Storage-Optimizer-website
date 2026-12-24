import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Systeemgegevens op je Mac veilig wissen (stap voor stap, 2026)',
  metaDescription: 'Wat er echt in “Systeemgegevens” op je Mac zit en hoe je het veilig kleiner maakt: snapshots, caches, logs, iPhone-reservekopieën en Xcode, met de exacte commando’s.',
  breadcrumb: 'Systeemgegevens wissen',
  h1: 'Maak “Systeemgegevens” op je Mac',
  h1Accent: 'veilig kleiner.',
  lead: 'Systeemgegevens is vaak de grootste én minst uitgelegde balk in het opslagoverzicht van je Mac. Dit zit er echt in, en zo maak je het kleiner zonder iets stuk te maken.',
  quickTitle: 'Kort antwoord',
  quick: 'Je kunt “Systeemgegevens” niet in één keer verwijderen, maar wel kleiner maken: verwijder oude lokale Time Machine-snapshots, wis caches en logs van apps in ~/Library, verwijder oude iPhone- en iPad-reservekopieën, ruim Xcode en andere developerdata op en herstart om tijdelijke swapbestanden te wissen. Controleer het resultaat in Systeeminstellingen → Algemeen → Opslag.',
  insideTitle: 'Wat er meestal in Systeemgegevens zit',
  inside: [
    { name: 'Lokale Time Machine-snapshots', where: 'Beheerd door macOS; te bekijken met tmutil' },
    { name: 'Caches van apps', where: '~/Library/Caches' },
    { name: 'Logs en diagnostische rapporten', where: '~/Library/Logs' },
    { name: 'Reservekopieën van iPhone en iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulators en andere developerdata', where: '~/Library/Developer' },
    { name: 'Resten van verwijderde apps', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Swap- en tijdelijke bestanden', where: 'Door macOS gemaakt tijdens gebruik; gewist bij herstarten' },
  ],
  manualTitle: 'Stap voor stap: Systeemgegevens handmatig kleiner maken',
  manualLead: 'Werk van boven naar beneden: de eerste stappen leveren meestal de meeste ruimte op. Stop een app voordat je de cache ervan wist.',
  manual: [
    {
      title: '1. Bekijk wat macOS aangeeft',
      text: 'Open Systeeminstellingen → Algemeen → Opslag en wacht tot de balk klaar is met berekenen. Noteer de grootte van Systeemgegevens zodat je het resultaat kunt vergelijken.',
    },
    {
      title: '2. Verwijder oude lokale Time Machine-snapshots',
      text: 'Gebruik je Time Machine, dan bewaart macOS lokale snapshots op je schijf en telt die mee bij Systeemgegevens. Bekijk de lijst en verwijder wat je niet nodig hebt met de datum uit de naam (macOS verwijdert ze ook zelf als er weinig ruimte is).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Wis de caches van apps',
      text: 'Kies in Finder Ga → Ga naar map…, typ ~/Library/Caches en verplaats de mappen van apps die je veel gebruikt (browsers, Spotify, Slack, Adobe…) naar de prullenmand. De apps maken opnieuw wat ze nodig hebben.',
    },
    {
      title: '4. Verwijder oude logbestanden',
      text: 'Ga naar ~/Library/Logs en verwijder oude logmappen en DiagnosticReports. Ze zijn alleen nuttig bij het oplossen van problemen.',
    },
    {
      title: '5. Verwijder oude iPhone- en iPad-reservekopieën',
      text: 'Sluit je iPhone of iPad aan, selecteer hem in de navigatiekolom van Finder, klik op “Beheer reservekopieën” en verwijder wat je niet meer nodig hebt. Heb je het apparaat niet bij de hand, open dan ~/Library/Application Support/MobileSync/Backup en verplaats oude mappen naar de prullenmand. Een volledige reservekopie kan tientallen gigabytes groot zijn.',
    },
    {
      title: '6. Ruim data van Xcode en simulators op (developers)',
      text: 'DerivedData en oude simulators kun je veilig verwijderen; Xcode maakt opnieuw wat nodig is.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Verwijder resten van apps die je hebt gewist',
      text: 'Zoek in ~/Library/Application Support en ~/Library/Containers naar mappen met de naam van apps die je niet meer hebt en verplaats ze naar de prullenmand.',
    },
    {
      title: '8. Leeg de prullenmand en herstart',
      text: 'Er komt pas ruimte vrij als je de prullenmand leegt. Herstarten wist daarna swap- en tijdelijke bestanden. Bekijk Opslag opnieuw; het kan enkele minuten duren voordat Systeemgegevens is bijgewerkt.',
    },
  ],
  avoidTitle: 'Verwijder dit niet',
  avoid: [
    'Alles in /System, /Library/Apple of /private: macOS beschermt deze mappen met een reden.',
    'Je sleutelhangers (~/Library/Keychains) en voorkeuren (~/Library/Preferences).',
    'Containers van apps die je nog gebruikt: daar staan hun documenten en instellingen.',
  ],
  fastTitle: 'De snellere manier: laat MacDiskCleaner het vinden',
  fast: [
    {
      title: 'Bekijk de echte verdeling',
      text: 'Eén scan toont de caches, logs, developerdata en appresten waaruit Systeemgegevens bestaat, met de grootte erbij.',
    },
    {
      title: 'Kies wat weg mag',
      text: 'Veilige onderdelen zijn gelabeld; alles wat een extra blik verdient krijgt “Review first” (eerst bekijken) en wordt niet geselecteerd.',
    },
    {
      title: 'Veilig opschonen',
      text: 'Alles gaat eerst naar de prullenmand en beschermde systeempaden zijn geblokkeerd, zodat er niets belangrijks verloren gaat.',
    },
  ],
  guideLink: 'Waarom is Systeemgegevens zo groot (100 GB+)? Lees de volledige uitleg',
  faq: [
    {
      q: 'Wat is “Systeemgegevens” op een Mac precies?',
      a: 'Het is de verzamelcategorie in Opslag voor alles wat niet onder Apps, Documenten, Foto’s, iCloud Drive of een andere categorie valt: caches, logs, lokale Time Machine-snapshots, reservekopieën van apparaten, developerdata, ondersteuningsbestanden van apps en tijdelijke bestanden.',
    },
    {
      q: 'Kan ik Systeemgegevens op mijn Mac wissen?',
      a: 'Niet in één keer, maar je kunt het veilig kleiner maken door te verwijderen waaruit het bestaat: oude lokale snapshots, caches, logs, reservekopieën van apparaten, developerdata en appresten. Verwijder nooit bestanden in /System of je sleutelhangers.',
    },
    {
      q: 'Waarom is mijn Systeemgegevens groter dan 100 GB?',
      a: 'Meestal zijn er een of twee boosdoeners: lokale Time Machine-snapshots die niet zijn opgeruimd, meerdere oude iPhone- of iPad-reservekopieën, of data van Xcode en simulators. Kijk eerst naar deze drie.',
    },
    {
      q: 'Wordt Systeemgegevens kleiner door te herstarten?',
      a: 'Ja, een beetje: herstarten wist swap- en sommige tijdelijke bestanden en geeft macOS de kans snapshots op te ruimen die niet meer nodig zijn. Caches, reservekopieën en developerdata blijven staan.',
    },
    {
      q: 'Is het veilig om ~/Library/Caches te wissen?',
      a: 'De cachemappen van afzonderlijke apps wissen is veilig: ze worden automatisch opnieuw gemaakt, al kan een app de eerste keer trager openen. Stop de app eerst en verplaats de mappen naar de prullenmand in plaats van ze direct te wissen.',
    },
    {
      q: 'Waarom groeit Systeemgegevens steeds weer?',
      a: 'Caches, logs en snapshots ontstaan opnieuw terwijl je je Mac gebruikt. Dat is normaal; eens per maand of twee maanden opschonen is genoeg, en MacDiskCleaner Pro kan volgens een planning scannen.',
    },
  ],
  ctaTitle: 'Zie wat er echt in jouw Systeemgegevens zit',
}
