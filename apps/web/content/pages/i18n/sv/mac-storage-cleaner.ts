import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Rensa lagring på Mac och MacBook: frigör utrymme | MacDiskCleaner',
  metaDescription: 'Gratis lagringsrensare för MacBook Air, MacBook Pro och iMac: hitta cache, dubbletter, stora filer och gamla säkerhetskopior och rensa säkert till papperskorgen.',
  keywords: [
    'rensa lagring mac',
    'rensa lagring macbook',
    'rensa lagring mac gratis',
    'rensa lagring macbook gratis',
    'app för att rensa lagring mac',
    'rensa hårddisk mac',
    'rensa mac lagring',
    'frigöra lagring på macbook',
    'rensa lagring macbook air',
    'rensa lagring macbook pro',
  ],
  breadcrumb: 'Rensa Mac-lagring',
  h1: 'Lagringsrensaren för Mac',
  h1Accent: 'som visar allt innan den rensar.',
  lead: 'MacDiskCleaner skannar din MacBook, iMac eller Mac mini och visar exakt vad som fyller disken: appcache, gamla hämtningar, dubbletter, bortglömda säkerhetskopior av iPhone, bilagor i Mail och filer över 1 GB. Du väljer vad som ska bort, och allt flyttas till papperskorgen så att du kan lägga tillbaka det.',
  heroPoints: ['Gratis hämtning', 'Obegränsade skanningar', 'Papperskorgen först, går att ångra', 'Ingen prenumeration'],
  imageAlt: 'MacDiskCleaner visar cache, dubbletter och stora filer som kan rensas på en MacBook',
  stats: [
    { value: '2 GB', label: 'gratis rensning, ingen tidsgräns' },
    { value: '$12.99', label: 'Pro en gång, ingen prenumeration' },
    { value: 'macOS 12+', label: 'Monterey till senaste macOS' },
    { value: 'M1+ och Intel', label: 'en universell app' },
  ],
  whatIsTitle: 'Vad är en lagringsrensare för Mac?',
  whatIsText: 'En lagringsrensare för Mac är en app som hittar filer du inte längre behöver på disken (cache, loggar, gamla hämtningar, dubbletter, stora bortglömda filer och gamla säkerhetskopior av enheter) och tar bort dem för att frigöra utrymme. En säker sådan listar varje objekt först, rör aldrig macOS systemfiler och flyttar det du väljer till papperskorgen i stället för att radera det direkt. MacDiskCleaner gör allt detta, och skanningen är alltid gratis.',
  featuresTitle: 'Allt en lagringsrensare för MacBook ska göra',
  featuresLead: 'En skanning, varje plats där utrymme gömmer sig, och inget tas bort utan ditt godkännande.',
  features: [
    {
      title: 'Rensning av skräp och cache',
      text: 'Appcache, loggar och tillfälliga filer som byggs upp igen vid behov, grupperade så att du ser vad varje app sparar.',
    },
    {
      title: 'Hittar dubblettfiler',
      text: 'Jämför filernas innehåll, inte bara namnen, och behåller alltid en kopia av varje fil.',
    },
    {
      title: 'Stora och gamla filer',
      text: 'Filer över 100 MB, 500 MB, 1 GB eller 5 GB och filer du inte öppnat på månader. Att ta bort stora filer ingår i Pro.',
      pro: true,
    },
    {
      title: 'Kartan Space Lens',
      text: 'En färgkarta över dina mappar så att du direkt ser vad som tar mest plats.',
    },
    {
      title: 'Säkerhetskopior av iPhone och bilagor i Mail',
      text: 'Hittar gamla säkerhetskopior av iPhone och iPad och bilagor som Mail har sparat, två av de största dolda utrymmestjuvarna på en MacBook.',
    },
    {
      title: 'Auto-Clean (automatisk rensning)',
      text: 'Rensar cache, loggar och gamla tillfälliga filer var 7:e dag eller varje månad, till papperskorgen. Gratisanvändare håller sig inom 2 GB.',
    },
    {
      title: 'Utvecklarrensning',
      text: 'Xcode DerivedData, node_modules och byggmappar, märkta Safe to rebuild (säkert att bygga om) eller Review first (granska först).',
      pro: true,
    },
    { title: 'Lagringsnotis', text: 'En notis när startskivan är nästan full, innan macOS börjar klaga.' },
    {
      title: 'Hitta vilken fil som helst med vanliga ord',
      text: 'Skriv ”videor över 1 GB äldre än 6 månader” och få listan. Gratis.',
    },
  ],
  highlights: {
    title: 'Där lagringen gömmer sig på en typisk MacBook',
    lead: 'Storlekarna varierar mycket. Det här är vanliga intervall vi ser, och skanningen visar dina verkliga siffror.',
    items: [
      {
        title: 'Appcache',
        size: 'Ofta 2–10 GB',
        text: 'Webbläsare, Spotify, Slack, Adobe-appar och spel har cache som växer i månader. Den är säker att rensa, och apparna bygger upp det de behöver.',
      },
      {
        title: 'Mappen Hämtningar',
        size: 'Ofta 5–30 GB',
        text: 'Installationsfiler, zip-filer, videor och pdf-filer du öppnade en gång och aldrig flyttade.',
      },
      {
        title: 'Säkerhetskopior av iPhone och iPad',
        size: 'Kan vara tiotals GB',
        text: 'Varje lokal säkerhetskopia av en gammal telefon ligger kvar tills du raderar den.',
      },
      {
        title: 'Dubblettfiler',
        size: 'Ofta 1–15 GB',
        text: 'Samma foton, videor och dokument sparade två gånger i olika mappar.',
      },
      {
        title: 'Stora och bortglömda filer',
        size: 'Filer över 1 GB',
        text: 'Gamla skärminspelningar, skivavbilder och projektexporter du inte längre behöver.',
      },
      {
        title: 'Utvecklar- och AI-data',
        size: 'Kan nå 20–100 GB',
        text: 'Xcode-data, node_modules, simulatorer och hämtade AI-modeller på datorer som används för programmering.',
      },
    ],
  },
  stepsTitle: 'Rensa din Macs lagring i tre steg',
  steps: [
    {
      title: 'Skanna',
      text: 'Öppna MacDiskCleaner och klicka på Scan (skanna). Disken läses på din Mac och inget laddas upp.',
    },
    {
      title: 'Granska',
      text: 'Varje objekt listas med storlek, plats och varför det hittades. Markera det du vill bli av med.',
    },
    {
      title: 'Rensa',
      text: 'Markerade filer flyttas till papperskorgen. Ångrat dig? Lägg tillbaka dem därifrån.',
    },
  ],
  guide: {
    title: 'Guide till att rensa lagring: frigör utrymme säkert på en MacBook',
    lead: 'De flesta lagringsproblem på Mac kommer från en handfull mappar. Här är vad som faktiskt tar plats, vad som är säkert att ta bort och hur du väljer en rensare du kan lita på.',
    sections: [
      {
        h: 'Varför lagringen på en MacBook fylls så snabbt',
        p: [
          'Många modeller av MacBook Air och MacBook Pro har 256 GB eller 512 GB, och själva macOS med uppdateringar tar en god del av det. Resten fylls i det tysta: appar sparar cache, Meddelanden och Mail lagrar varje bilaga, Bilder behåller original, och varje lokal säkerhetskopia av en iPhone kan vara lika stor som telefonen själv.',
          'macOS behöver ledigt utrymme för att fungera. Disken används till växling, uppdateringar och tillfälliga filer, så en nästan full disk gör datorn långsam, inte bara trång.',
        ],
      },
      {
        h: 'Vad en lagringsrensare ska ta bort och vad den ska låta bli',
        p: ['En bra rensare siktar på filer som är säkra att ta bort eller som du uppenbart inte behöver längre:'],
        list: [
          'Cache och loggar som appar bygger upp på egen hand',
          'Dubbla kopior av samma fil, där en alltid behålls',
          'Gamla hämtningar, installationsfiler och skivavbilder',
          'Gamla säkerhetskopior av iPhone och iPad som du inte längre behöver',
          'Stora filer du inte öppnat på månader, när du har granskat dem',
        ],
        after: [
          'Den ska aldrig radera macOS systemfiler, dina dokument utan att fråga eller något i ditt Bilder-bibliotek. MacDiskCleaner hoppar över skyddade systemmappar och flyttar allt du rensar till papperskorgen först.',
        ],
      },
      {
        h: 'Lagringsrensare eller de inbyggda inställningarna för Lagring',
        p: [
          'macOS har sidan Lagring i Systeminställningar (Allmänt → Lagring) med tips som Lagra på iCloud och Töm papperskorgen automatiskt. Det är en bra början, men den hittar inte dubbletter, visar inte cache per app och listar inte bortglömda stora filer spridda i dina mappar. En lagringsrensare lägger till det, och MacDiskCleaner förklarar dessutom varje objekt innan du tar bort det.',
        ],
      },
      {
        h: 'Lagringsrensare eller minnesrensare?',
        p: [
          'Lagring är disken där filerna ligger. Minne (RAM) är det som öppna appar använder just nu. En lagringsrensare frigör diskutrymme. En minnesrensare visar vilka appar som använder RAM och hjälper dig avsluta de tunga. MacDiskCleaner gör båda: lagringsrensningen som beskrivs här och en gratis minnesrensare i menyraden.',
        ],
      },
      {
        h: 'Så väljer du en säker lagringsrensare till din MacBook',
        p: ['Kontrollera de här punkterna innan du installerar någon rensare:'],
        list: [
          'Signerad och notariserad av Apple, så att macOS öppnar den utan varningar',
          'Visar varje fil före borttagning, utan att gömma något bakom betalning',
          'Flyttar filer till papperskorgen i stället för att radera dem direkt',
          'Skannar på din Mac och laddar varken upp filer eller filnamn',
          'Ett tydligt pris: en gratisversion eller ett engångspris du ser direkt',
        ],
      },
      {
        h: 'Hur mycket ledigt utrymme ska en MacBook ha?',
        p: [
          'Håll minst 10–15 % av disken ledig, eller ungefär 20 GB på en MacBook med 256 GB. Under det kan macOS-uppdateringar misslyckas och växlingen gör allt långsamt. MacDiskCleaner kan varna när disken är nästan full, och Auto-Clean hindrar cachen från att växa igen.',
        ],
      },
    ],
    ctaTitle: 'Ta reda på vad som fyller din Mac',
    ctaText: 'Skanningen är gratis och visar varje fil innan något tas bort.',
  },
  compareTitle: 'MacDiskCleaner jämfört med andra lagringsrensare för Mac',
  compareLead: 'Så står sig de lagringsrensare som jämförs oftast.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Visuell karta över mappar', values: [true, true, false, true] },
    { label: 'Ingen prenumeration', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Vilken är den bästa lagringsrensaren för Mac?',
      a: 'Den bästa visar varje fil innan den tas bort, flyttar filer till papperskorgen, hoppar över systemfiler och har ett tydligt pris. MacDiskCleaner gör allt det, med en gratisversion och Pro för $12.99 en gång. CleanMyMac är ett bredare betalpaket, DaisyDisk en visuell diskkarta och OnyX ett gratis underhållsverktyg.',
    },
    {
      q: 'Finns det en gratis lagringsrensare för MacBook?',
      a: 'Ja. MacDiskCleaner är gratis att hämta: skanningen är obegränsad och du kan rensa upp till 2 GB totalt gratis, utan konto eller provperiod. Pro, $12.99 en gång, gör rensningen obegränsad och lägger till borttagning av stora filer, utvecklarrensning och avinstallation av appar.',
    },
    {
      q: 'Är det säkert att använda en lagringsrensare på Mac?',
      a: 'Ja, när appen visar varje objekt och flyttar filer till papperskorgen. MacDiskCleaner rör aldrig macOS systemmappar, förklarar varför varje fil hittades och allt du rensar kan läggas tillbaka från papperskorgen.',
    },
    {
      q: 'Hur mycket utrymme kan jag frigöra på min MacBook?',
      a: 'Det beror på hur du använder datorn. Många MacBook-datorer frigör 10–30 GB från cache, hämtningar, dubbletter och gamla säkerhetskopior av iPhone, och datorer för programmering eller video ofta mycket mer. Skanningen visar dina exakta siffror innan du rensar.',
    },
    {
      q: 'Fungerar den på MacBook Air och MacBook Pro med M1 eller nyare?',
      a: 'Ja. MacDiskCleaner är en universell app med kod för både Apple Silicon och Intel, och körs på macOS 12 Monterey eller senare, på MacBook Air, MacBook Pro, iMac, Mac mini och Mac Studio.',
    },
    {
      q: 'Vad är skillnaden mellan en lagringsrensare och en minnesrensare?',
      a: 'En lagringsrensare frigör plats på disken där filer sparas. En minnesrensare gäller RAM, minnet som öppna appar använder. MacDiskCleaner har båda: lagringsrensning plus en gratis minnesövervakning i menyraden.',
    },
    {
      q: 'Varför är Systemdata så stort på min Mac?',
      a: 'Systemdata omfattar cache, loggar, ögonblicksbilder från Time Machine, säkerhetskopior av iPhone och appdata. En lagringsrensare kan rensa cache, loggar och säkerhetskopior. Ögonblicksbilderna krymper av sig själva när macOS behöver plats. Vår guide om Systemdata förklarar varje del.',
    },
    {
      q: 'Behöver jag en lagringsrensare om jag använder iCloud?',
      a: 'Ofta ja. iCloud kan låta filer finnas enbart på nätet, men cache, hämtningar, dubbletter, säkerhetskopior av iPhone och appdata ligger kvar på datorn. En rensare hittar dem, det gör inte iCloud.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Rensa lagring på MacBook: guide steg för steg' },
    { href: '/mac-memory-cleaner', label: 'Rensa minne på Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analys av diskutrymme på Mac' },
    { href: '/clear-system-data-mac', label: 'Rensa Systemdata på Mac' },
    { href: '/large-file-finder-mac', label: 'Hitta stora filer på Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Hitta dubbletter på Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De bästa Mac-rensarna 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: 'Räcker 256 GB till en MacBook?' },
  ],
  ctaTitle: 'Frigör utrymme på din Mac i dag',
  ctaText: 'Hämta den gratis lagringsrensaren, skanna på några minuter och se varje fil innan något tas bort.',
}
