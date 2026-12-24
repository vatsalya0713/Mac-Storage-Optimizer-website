import type { MacCleanerCopy } from '@/content/pages/mac-cleaner'

export const macCleanerCopy: MacCleanerCopy = {
  metaTitle: 'Rensa Mac: frigör utrymme säkert på macOS | MacDiskCleaner',
  metaDescription: 'En Mac-rensare som visar vad den tar bort: skräp, cache, dubbletter, stora filer och apprester. Gratis att skanna, $12.99 en gång, ingen prenumeration.',
  keywords: [
    'rensa mac',
    'rensa mac app',
    'bästa mac cleaner',
    'bästa städprogram för mac',
    'städprogram mac',
    'städa mac',
    'mac cleaner ladda ner',
    'säker mac cleaner',
    'rensa macbook',
    'rensa skräp mac',
  ],
  breadcrumb: 'Rensa Mac',
  h1: 'Mac-rensaren som',
  h1Accent: 'visar vad den tar bort.',
  lead: 'MacDiskCleaner hittar skräpfiler, cache, dubbletter, stora filer och apprester som fyller din Mac och låter dig granska varje objekt innan det hamnar i papperskorgen.',
  heroPoints: ['Gratis att skanna', 'Ingen prenumeration', 'Papperskorgen först', 'Apple Silicon och Intel'],
  heroImageAlt: 'Appen MacDiskCleaner visar lagringsanvändning och utrymme som kan rensas',
  whatIsTitle: 'Vad är en Mac-rensare?',
  whatIsText: 'En Mac-rensare är en app som hittar filer du inte längre behöver (cache, loggar, dubbletter, stora bortglömda filer, gamla hämtningar och rester från raderade appar) och tar bort dem för att frigöra lagring. En bra sådan visar exakt vad den hittade, flyttar filer till papperskorgen i stället för att radera dem direkt och rör aldrig systemfiler.',
  cleansTitle: 'Vad MacDiskCleaner rensar',
  cleansLead: 'En skanning täcker de platser där lagringen faktiskt försvinner på en Mac.',
  cleans: [
    {
      title: 'Skräpfiler och cache',
      text: 'Appcache, loggar, kraschrapporter och tillfälliga filer som samlas under månader av vanlig användning.',
    },
    {
      title: 'Dubblettfiler',
      text: 'Exakta kopior som hittas genom att jämföra innehållet, inte bara namnen, med originalet förvalt att behålla.',
    },
    {
      title: 'Stora och gamla filer',
      text: 'Filer över 100 MB och filer du inte har öppnat på länge, sorterade efter storlek så att de största vinsterna kommer först.',
    },
    {
      title: 'Skräp i Hämtningar',
      text: 'Gamla installationsfiler (.dmg, .pkg), arkiv och bortglömda hämtningar som är säkra att granska och ta bort.',
    },
    {
      title: 'Utvecklarfiler',
      text: 'Xcode DerivedData, simulatorcache, node_modules, Cargo, Gradle och paketcache, märkta som säkra eller att granska först.',
    },
    {
      title: 'Apprester',
      text: 'Avinstallera appar tillsammans med stödfilerna, cachen och inställningarna de lämnar efter sig.',
      pro: true,
    },
    {
      title: 'Integritetsspår',
      text: 'Webbläsarhistorik, cache och kakor samt miniatyrerna i Överblick.',
      pro: true,
    },
    { title: 'Startobjekt', text: 'Se och ta bort apparna som startar varje gång du loggar in.', pro: true },
    { title: 'Space Lens', text: 'Bläddra bland mappar efter storlek och se exakt vart lagringen tar vägen.' },
  ],
  bestTitle: 'Så väljer du den bästa Mac-rensaren',
  bestLead: 'Den bästa Mac-rensaren är den du kan anförtro dina filer. Kontrollera de här fem sakerna innan du installerar någon.',
  criteria: [
    {
      title: 'Den visar allt innan den raderar',
      text: 'Du ska se varje fil, dess storlek och plats, och inget ska tas bort automatiskt.',
    },
    {
      title: 'Den använder papperskorgen',
      text: 'Filer ska hamna i macOS papperskorg först, så att ett misstag kan ångras med Lägg tillbaka.',
    },
    {
      title: 'Den håller sig borta från systemfiler',
      text: 'Systemmappar, nyckelringar och inställningar ska vara spärrade, vad du än klickar på.',
    },
    { title: 'Den arbetar lokalt', text: 'Dina filnamn och ditt innehåll ska aldrig laddas upp för analys.' },
    {
      title: 'Priset är tydligt',
      text: 'Leta efter en gratisversion som gör verklig nytta och ett pris du förstår, inte en provperiod som blir en årsprenumeration.',
    },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra Mac-rensare',
  compareLead: 'En ärlig titt på de rensare som jämförs oftast.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX', 'DaisyDisk'],
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    {
      label: 'Gratisalternativ',
      values: [
        'Full skanning + 2 GB rensning, ingen tidsgräns',
        '7 dagars provperiod',
        'Helt gratis',
        'Provversionen skannar men kan inte radera',
      ],
    },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Avinstallerar appar (tar bort rester)', values: ['Pro', true, false, false] },
    { label: 'Utvecklarrensning (Xcode, node_modules…)', values: [true, 'Delvis', false, false] },
    { label: 'Skanning efter skadlig kod', values: [false, true, false, false] },
  ],
  tableNote: 'Konkurrenternas priser är ungefärliga listpriser och varierar med region och kampanj. Aktuella priser finns på respektive leverantörs webbplats.',
  compareLinks: [
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De bästa Mac-rensarna 2026' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner jämfört med CleanMyMac' },
    { href: '/vs/onyx', label: 'MacDiskCleaner jämfört med OnyX' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner jämfört med DaisyDisk' },
  ],
  freeTitle: 'Gratis, utan tidsgräns',
  freeFeatures: [
    'Skanna hela din Mac så ofta du vill',
    'Se varje resultat, inget är dolt eller suddigt',
    'Rensa upp till 2 GB totalt gratis',
    'Inget konto, ingen provperiod, inget kreditkort',
  ],
  freeLink: 'Gratis Mac-rensare: det här ingår',
  proTitle: 'Pro — $12.99 en gång',
  proFeatures: [
    'Obegränsad rensning',
    'Avinstallera appar inklusive rester',
    'Integritetsrensning och startobjekt',
    'Schemalagda skanningar och uppdateringar för alltid',
  ],
  proLink: 'Se priser',
  howTitle: 'Rensa din Mac i tre steg',
  steps: [
    { title: 'Skanna', text: 'Välj en snabb eller djup skanning av hemmappen, eller välj specifika mappar.' },
    {
      title: 'Granska',
      text: 'Resultaten grupperas efter typ med storlek och plats. Markera det du vill ta bort.',
    },
    {
      title: 'Rensa',
      text: 'Markerade filer flyttas till papperskorgen, så du kan lägga tillbaka allt tills du tömmer den.',
    },
  ],
  duplicatesImageAlt: 'Dubblettsökningen i MacDiskCleaner grupperar identiska filer',
  cleanupImageAlt: 'MacDiskCleaners rensningsskärm listar skräpfiler och cache att ta bort',
  safetyTitle: 'Byggd så att du kan anförtro den dina filer',
  safetyText: 'Varje rensning går via papperskorgen först. Systemmappar, nyckelringar och inställningar finns på en fast spärrlista som kontrolleras före varje radering. Skanningen sker helt på din Mac, och filnamn, sökvägar och innehåll laddas aldrig upp.',
  safetyLink: 'Så håller MacDiskCleaner dina filer säkra',
  faq: [
    {
      q: 'Vilken är den bästa Mac-rensaren?',
      a: 'Det beror på vad du behöver. Vill du frigöra lagring utan prenumeration hittar MacDiskCleaner skräp, dubbletter, stora filer och utvecklarskräp för $12.99 en gång, med en gratisversion. CleanMyMac är det bredaste allt-i-ett-paketet, med skanning efter skadlig kod, men säljs främst som årsprenumeration. OnyX är gratis men riktat till tekniska användare, och DaisyDisk ($9.99) är bäst för att utforska disken visuellt.',
    },
    {
      q: 'Behöver jag en Mac-rensare?',
      a: 'Inte i vardagen. macOS hanterar de flesta tillfälliga filer själv. En rensare är användbar när lagringen tar slut eller när du snabbt vill hitta dubbletter, stora bortglömda filer, gamla hämtningar och rester från raderade appar, som är svåra att leta upp för hand.',
    },
    {
      q: 'Är det säkert att använda en Mac-rensare?',
      a: 'Ja, om den visar vad som ska tas bort, flyttar filer till papperskorgen i stället för att radera dem direkt och spärrar systemfiler. MacDiskCleaner gör alla tre: du godkänner varje radering, allt hamnar i papperskorgen först och systemmappar, nyckelringar och inställningar kan aldrig tas bort.',
    },
    {
      q: 'Finns det en gratis Mac-rensare?',
      a: 'Ja. MacDiskCleaner är gratis att hämta och skanna med utan tidsgräns, och du kan rensa upp till 2 GB totalt gratis. OnyX är också gratis, men är en verktygslåda för underhåll snarare än en rensare som guidar dig.',
    },
    {
      q: 'Har macOS en inbyggd rensning?',
      a: 'Delvis. Systeminställningar → Allmänt → Lagring ger rekommendationer som Lagra på iCloud, Optimera lagring och Töm papperskorgen automatiskt, och låter dig granska stora filer i Dokument. Det hittar inte dubbletter på hela datorn och rensar inte appcache eller utvecklarfiler.',
    },
    {
      q: 'Blir min Mac snabbare av en rensare?',
      a: 'Det hjälper mest när startskivan är nästan full, eftersom macOS behöver ledigt utrymme för virtuellt minne, uppdateringar och cache. Har du redan gott om utrymme märks ingen skillnad. Då hjälper det oftast mer att ta bort onödiga startobjekt.',
    },
    {
      q: 'Vilka Mac-datorer stöder MacDiskCleaner?',
      a: 'Alla som kör macOS 12 Monterey eller senare, med Apple Silicon (M1 och nyare) eller Intel: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio och Mac Pro.',
    },
    {
      q: 'Är MacDiskCleaner en prenumeration?',
      a: 'Nej. Pro är en enda betalning på $12.99 med uppdateringar för alltid och 30 dagars återbetalning. En licens aktiverar en Mac, och du kan flytta den till en ny.',
    },
    {
      q: 'Tar MacDiskCleaner bort virus eller skadlig kod?',
      a: 'Nej. Det är en lagringsrensare och har ingen skanner för skadlig kod. macOS har ett eget inbyggt skydd (XProtect).',
    },
  ],
  guides: [
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Så rensar du skräpfiler på Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Slut på lagring på din Mac? Så löser du det' },
    { href: '/clear-system-data-mac', label: 'Så rensar du Systemdata på Mac' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De bästa gratis Mac-rensarna 2026' },
  ],
  ctaTitle: 'Prova Mac-rensaren gratis',
  ctaText: 'Hämta, skanna och se exakt vad som kan rensas. Inget konto behövs.',
}
