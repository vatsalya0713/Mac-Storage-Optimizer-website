import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Rensa Systemdata på Mac (säker guide steg för steg, 2026)',
  metaDescription: 'Vad ”Systemdata” på Mac egentligen innehåller och hur du minskar det säkert: ögonblicksbilder, cache, loggar, iPhone-kopior och Xcode, med exakta kommandon.',
  breadcrumb: 'Rensa Systemdata',
  h1: 'Rensa ”Systemdata” på Mac',
  h1Accent: 'på det säkra sättet.',
  lead: 'Systemdata är ofta den största och minst förklarade stapeln i din Macs lagringsvy. Här är vad som faktiskt finns där och hur du krymper det utan att något går sönder.',
  quickTitle: 'Snabbt svar',
  quick: 'Du kan inte radera ”Systemdata” som en enda sak, men du kan krympa det: ta bort gamla lokala ögonblicksbilder från Time Machine, rensa appcache och loggar i ~/Library, radera gamla säkerhetskopior av iPhone och iPad, rensa Xcode och andra utvecklardata och starta om för att bli av med tillfälliga växlingsfiler. Kontrollera resultatet i Systeminställningar → Allmänt → Lagring.',
  insideTitle: 'Det här brukar finnas i Systemdata',
  inside: [
    { name: 'Lokala ögonblicksbilder från Time Machine', where: 'Sköts av macOS; listas med tmutil' },
    { name: 'Appcache', where: '~/Library/Caches' },
    { name: 'Loggar och diagnosrapporter', where: '~/Library/Logs' },
    { name: 'Säkerhetskopior av iPhone och iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulatorer och andra utvecklardata', where: '~/Library/Developer' },
    { name: 'Rester från raderade appar', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Växlingsfiler och tillfälliga filer', where: 'Skapas av macOS under drift; rensas vid omstart' },
  ],
  manualTitle: 'Steg för steg: minska Systemdata för hand',
  manualLead: 'Gå uppifrån och ned. De första stegen brukar frigöra mest. Avsluta appar innan du rensar deras cache.',
  manual: [
    {
      title: '1. Se vad macOS rapporterar',
      text: 'Öppna Systeminställningar → Allmänt → Lagring och vänta tills stapeln har räknat klart. Notera storleken på Systemdata så att du kan mäta resultatet.',
    },
    {
      title: '2. Ta bort gamla lokala ögonblicksbilder från Time Machine',
      text: 'Om du använder Time Machine sparar macOS lokala ögonblicksbilder på disken och räknar dem som Systemdata. Lista dem och radera sedan de du inte behöver med hjälp av datumet i namnet (macOS tar också bort dem automatiskt när utrymmet tryter).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Rensa appcache',
      text: 'I Finder väljer du Gå → Gå till mapp…, skriver ~/Library/Caches och flyttar mapparna för appar du använder mycket (webbläsare, Spotify, Slack, Adobe…) till papperskorgen. Apparna bygger upp det de behöver igen.',
    },
    {
      title: '4. Radera gamla loggar',
      text: 'Gå till ~/Library/Logs och ta bort gamla loggmappar och DiagnosticReports. De behövs bara vid felsökning.',
    },
    {
      title: '5. Radera gamla säkerhetskopior av iPhone och iPad',
      text: 'Anslut din iPhone eller iPad, välj den i Finders sidofält, klicka på Hantera säkerhetskopior och radera dem du inte längre behöver. Utan enheten öppnar du ~/Library/Application Support/MobileSync/Backup och flyttar gamla mappar till papperskorgen. En fullständig säkerhetskopia kan vara tiotals gigabyte.',
    },
    {
      title: '6. Rensa data från Xcode och simulatorer (utvecklare)',
      text: 'DerivedData och gamla simulatorer är säkra att ta bort. Xcode återskapar det som behövs.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Ta bort rester från appar du har raderat',
      text: 'Leta i ~/Library/Application Support och ~/Library/Containers efter mappar med namn på appar du inte längre har, och flytta dem till papperskorgen.',
    },
    {
      title: '8. Töm papperskorgen och starta om',
      text: 'Inget frigörs förrän papperskorgen är tömd. En omstart rensar sedan växlingsfiler och tillfälliga filer. Kontrollera Lagring igen. Siffran för Systemdata kan ta några minuter att uppdatera.',
    },
  ],
  avoidTitle: 'Radera inte det här',
  avoid: [
    'Allt i /System, /Library/Apple eller /private: macOS skyddar dem av goda skäl.',
    'Dina nyckelringar (~/Library/Keychains) och inställningar (~/Library/Preferences).',
    'Containers för appar du fortfarande använder: där finns deras dokument och inställningar.',
  ],
  fastTitle: 'Det snabbare sättet: låt MacDiskCleaner hitta det',
  fast: [
    {
      title: 'Se den verkliga fördelningen',
      text: 'En skanning listar cachefiler, loggar, utvecklardata och apprester som utgör Systemdata, med storlekar.',
    },
    {
      title: 'Välj vad som ska bort',
      text: 'Säkra objekt är märkta. Allt som behöver en extra titt märks Review first (granska först) och lämnas omarkerat.',
    },
    {
      title: 'Rensa säkert',
      text: 'Allt hamnar i papperskorgen först och skyddade systemsökvägar är spärrade, så inget viktigt kan försvinna.',
    },
  ],
  guideLink: 'Varför är Systemdata så stort (100 GB+)? Läs hela förklaringen',
  faq: [
    {
      q: 'Vad är egentligen ”Systemdata” på en Mac?',
      a: 'Det är samlingskategorin i Lagring för allt som inte är appar, dokument, bilder, iCloud Drive eller någon annan namngiven kategori: cachefiler, loggar, lokala ögonblicksbilder från Time Machine, säkerhetskopior av enheter, utvecklardata, appars stödfiler och tillfälliga filer.',
    },
    {
      q: 'Kan jag rensa Systemdata på Mac?',
      a: 'Inte som en enda sak, men du kan minska det säkert genom att ta bort det som det består av: gamla lokala ögonblicksbilder, cachefiler, loggar, säkerhetskopior av enheter, utvecklardata och apprester. Radera aldrig filer i /System eller dina nyckelringar.',
    },
    {
      q: 'Varför är mitt Systemdata över 100 GB?',
      a: 'Oftast på grund av en eller två bovar: lokala ögonblicksbilder från Time Machine som inte har rensats, flera gamla säkerhetskopior av iPhone eller iPad, eller data från Xcode och simulatorer. Kontrollera de tre först.',
    },
    {
      q: 'Minskar Systemdata vid omstart?',
      a: 'Ja, lite: en omstart rensar växlingsfiler och en del tillfälliga filer och ger macOS chansen att ta bort ögonblicksbilder som inte behövs. Den tar inte bort cache, säkerhetskopior eller utvecklardata.',
    },
    {
      q: 'Är det säkert att radera ~/Library/Caches?',
      a: 'Att rensa cachemapparna för enskilda appar är säkert. De återskapas automatiskt, även om appen kan vara långsammare första gången. Avsluta appen först och flytta mapparna till papperskorgen i stället för att radera dem direkt.',
    },
    {
      q: 'Varför växer Systemdata tillbaka hela tiden?',
      a: 'Cache, loggar och ögonblicksbilder skapas på nytt när du använder din Mac. Det är normalt. En rensning varannan månad håller det i schack, och MacDiskCleaner Pro kan skanna enligt schema.',
    },
  ],
  ctaTitle: 'Se vad som verkligen finns i ditt Systemdata',
}
