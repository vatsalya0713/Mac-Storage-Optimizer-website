import type { ToolCopy } from '@/content/pages/tools/types'

export const macFileSearchCopy: ToolCopy = {
  metaTitle: 'Sök filer på Mac med vanliga ord (gratis) | MacDiskCleaner',
  metaDescription: 'Hitta vilken fil som helst på din Mac genom att beskriva den, t.ex. ”videor över 1 GB äldre än 6 månader”. Söker i namn, taggar, källor och text. Gratis.',
  keywords: [
    'hitta pdf filer mac',
    'hitta zip filer mac',
    'hitta hämtade filer mac',
    'filsökning mac',
    'hitta filer på mac',
    'söka filer mac',
    'hitta försvunna filer mac',
    'sök filer efter storlek mac',
    'alternativ till spotlight mac',
    'söka stora filer mac',
    'gratis sökapp mac',
  ],
  breadcrumb: 'Filsökning på Mac',
  h1: 'Hitta vilken fil som helst på din Mac',
  h1Accent: 'genom att beskriva den.',
  lead: 'Skriv det du minns (filtyp, hur stor, hur gammal, ett ord i den eller var den kom ifrån) så hittar MacDiskCleaner den på några sekunder. Visa den i Finder eller flytta den till papperskorgen direkt från resultaten.',
  heroPoints: ['Gratis', 'Sök med vanliga ord', 'Söker inuti dokument', 'Apple silicon och Intel'],
  imageAlt: 'Sökskärmen i MacDiskCleaner med ett sökfält för vanliga ord, typfilter och genvägskort',
  whatIsTitle: 'Vad skiljer den från Spotlight?',
  whatIsText: 'Spotlight är utmärkt när du vet filens namn. När du bara minns något om den får du bygga regler för hand i Finder. MacDiskCleaner gör om vardagliga fraser till sådana regler (storlek, ålder, typ, källa) och lägger till filter med ett klick och genvägar till det folk letar efter mest: stora videor, gamla installationsfiler, arkiv, skärmavbilder och bortglömda filer.',
  featuresTitle: 'Sök så som du tänker',
  featuresLead: 'Beskriv filen, begränsa och agera.',
  features: [
    {
      title: 'Sökningar med vanliga ord',
      text: '”zip-filer större än 500 MB”, ”dmg-filer äldre än en månad”, ”filer över 1 GB som inte ändrats på 2 år”. Skriv bara.',
    },
    {
      title: 'Tittar inuti filer',
      text: 'Hittar ett ord i pdf-filer och dokument, plus Finders taggar, kommentarer och webbplatsen eller appen som en hämtning kom från.',
    },
    {
      title: 'Filter med ett klick',
      text: 'Filer, mappar, dokument, bilder, videor, ljud, arkiv, appar och installationsfiler.',
    },
    {
      title: 'Genvägar',
      text: 'Videor över 1 GB, gamla installationsfiler, arkiv, stora bilder, alla skärmavbilder och bortglömda filer.',
    },
    {
      title: 'Sortering och omfång',
      text: 'Sök i hemmappen eller hela datorn, sorterat efter störst, nyast, äldst eller namn.',
    },
    {
      title: 'Agera på resultaten',
      text: 'Visa i Finder eller flytta till papperskorgen, en fil eller många. Allt hamnar i papperskorgen först och kan läggas tillbaka.',
    },
    {
      title: 'Fungerar på ditt språk',
      text: 'Skriv på svenska eller något av appens 25 språk: ”pdf-filer från gmail” och ”skärmavbilder från förra året” fungerar. Skärminspelningar hittas efter sitt macOS-namn på alla språk.',
    },
  ],
  stepsTitle: 'Hitta en försvunnen fil i tre steg',
  steps: [
    { title: 'Beskriv den', text: 'Skriv det du minns eller välj ett genvägskort.' },
    {
      title: 'Begränsa',
      text: 'Klicka på ett typfilter, växla mellan Home (hemmappen) och This Mac (denna Mac), sortera efter storlek eller datum.',
    },
    {
      title: 'Använd den',
      text: 'Öppna den i Finder, eller markera dem du inte behöver och flytta dem till papperskorgen.',
    },
  ],
  compareTitle: 'Hitta filer: MacDiskCleaner jämfört med andra Mac-appar',
  compareLead: 'Vad varje app hjälper dig att hitta, i korthet.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Visuell karta över mappar', values: [true, true, false, true] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Ingen prenumeration', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Hur söker jag efter en fil på min Mac?',
      a: 'Tryck på ⌘ och mellanslag för Spotlight och skriv en del av namnet. Om du inte vet namnet öppnar du Search (sök) i MacDiskCleaner och beskriver filen, till exempel ”pdf-filer från gmail” eller ”videor över 1 GB”.',
    },
    {
      q: 'Kan den hitta text inuti dokument?',
      a: 'Ja. Sökningen använder din Macs Spotlight-index, som omfattar texten i pdf-filer, Pages, Word och andra dokument, plus Finders taggar och kommentarer.',
    },
    {
      q: 'Varför dyker inte en fil upp?',
      a: 'Spotlight hoppar över dolda mappar och delar av Bibliotek, och behöver full skivtillgång för att ta med Skrivbord, Dokument och Hämtningar. Space Lens (utrymmeskarta) i MacDiskCleaner läser disken direkt och visar även de mapparna.',
    },
    {
      q: 'Är sökningen gratis?',
      a: 'Ja, sökningen är gratis. Att flytta resultat till papperskorgen räknas mot de 2 GB gratis rensning. Pro ($12.99 en gång) tar bort gränsen.',
    },
    {
      q: 'Laddar den upp mina filer någonstans?',
      a: 'Nej. Sökningen körs bara på din Mac. MacDiskCleaner laddar aldrig upp filnamn, sökvägar eller innehåll.',
    },
    {
      q: 'Kan jag söka på svenska?',
      a: 'Ja. Sökningen förstår storlek, ålder, typ och källa på svenska och alla appens 25 språk, till exempel ”videor över 1 GB äldre än 6 månader” eller ”pdf-filer från gmail”.',
    },
    {
      q: 'Kan den hitta filer jag hämtat från Gmail eller WhatsApp?',
      a: 'Ja. macOS minns var varje hämtning kom ifrån och sökningen använder det: skriv ”pdf-filer från gmail”, ”från whatsapp” eller ”zip-filer från github”, även om du har flyttat eller bytt namn på filen.',
    },
  ],
  related: [
    { href: '/blog/find-pdf-files-mac', label: 'Hitta pdf-filer på Mac' },
    { href: '/blog/find-zip-files-mac', label: 'Hitta ZIP-, RAR- och 7z-filer' },
    { href: '/blog/find-word-excel-files-mac', label: 'Hitta Word-, Excel- och PowerPoint-filer' },
    { href: '/blog/search-text-inside-files-mac', label: 'Sök text inuti filer' },
    { href: '/blog/find-downloaded-files-mac', label: 'Hitta hämtningar efter källa (Gmail, WhatsApp)' },
    { href: '/blog/find-screenshots-mac', label: 'Hitta alla skärmavbilder' },
    { href: '/blog/find-files-on-mac', label: 'Så hittar du vilken fil som helst på Mac' },
    { href: '/large-file-finder-mac', label: 'Hitta stora filer på Mac' },
  ],
  ctaTitle: 'Sluta gräva i mappar',
  ctaText: 'Hämta gratis, öppna sökningen och skriv det du minns. Inget konto behövs.',
}
