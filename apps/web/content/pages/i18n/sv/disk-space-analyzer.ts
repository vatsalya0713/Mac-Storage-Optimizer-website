import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Diskanalys för Mac: se vad som tar plats | MacDiskCleaner',
  metaDescription: 'Gratis diskanalys för Mac: se vad som tar plats på din Mac som en färgkarta över mappar, hitta stora filer snabbt och ta bort dem säkert.',
  keywords: [
    'diskanalys mac',
    'analysera mac',
    'lagringsanalys mac',
    'analysera diskutrymme mac',
    'diskanvändning mac',
    'vad tar plats på min mac',
    'lagringskarta mac',
    'diskanalysverktyg mac',
    'gratis lagringsanalys mac',
  ],
  breadcrumb: 'Analys av diskutrymme',
  h1: 'Se exakt vad som',
  h1Accent: 'tar plats på din Mac.',
  lead: 'MacDiskCleaner ritar disken som färgade block, lika stora som utrymmet de använder. Hitta de största mapparna på några sekunder, gå djupare och ta bort det du inte behöver, direkt från kartan.',
  heroPoints: ['Gratis att skanna', 'Visuell mappkarta', 'Radera från kartan', 'Apple Silicon och Intel'],
  imageAlt: 'MacDiskCleaners diskanalys visar Mac-lagringens användning per kategori',
  whatIsTitle: 'Vad är en diskanalys för Mac?',
  whatIsText: 'En diskanalys (eller lagringsanalys) skannar disken och visar hur mycket plats varje mapp och fil använder, så att du direkt ser vad som fyller din Mac. Till skillnad från skärmen Lagring i Systeminställningar visar den riktiga mappar, även dold cache och de stora delarna av ”Systemdata”, inte bara breda kategorier.',
  featuresTitle: 'Allt du behöver för att förstå din lagring',
  featuresLead: 'Från en snabb överblick till den enda filen som äter 40 GB.',
  features: [
    {
      title: 'Kartan Space Lens',
      text: 'Varje mapp är ett block som är lika stort som utrymmet den använder. Klicka för att zooma in, gå tillbaka med ett klick.',
    },
    {
      title: 'Lagring per kategori',
      text: 'Appar, dokument, foton, utvecklarfiler, cache och Systemdata, var och en med sin verkliga storlek.',
    },
    {
      title: 'Hitta stora filer',
      text: 'Filer över 100 MB, 500 MB, 1 GB eller 5 GB, sorterade med de största först.',
    },
    {
      title: 'Sök med vanliga ord',
      text: 'Skriv ”videor över 1 GB äldre än 6 månader” och få matchande filer på ett ögonblick.',
    },
    {
      title: 'Ta bort från kartan',
      text: 'Högerklicka på ett block för att visa det i Finder eller, efter en kontroll, flytta det till papperskorgen.',
    },
    {
      title: 'Diskaktivitet i realtid',
      text: 'Se läs- och skrivhastighet och hur det lediga utrymmet ändras i realtid i övervakningen.',
    },
  ],
  stepsTitle: 'Hitta vad som använder disken i tre steg',
  steps: [
    { title: 'Skanna', text: 'Öppna MacDiskCleaner och skanna startskivan eller valfri mapp.' },
    {
      title: 'Utforska',
      text: 'Titta på de största blocken i Space Lens eller sortera listan efter storlek för att se vart utrymmet går.',
    },
    {
      title: 'Frigör utrymme',
      text: 'Flytta det du inte behöver till papperskorgen. Allt kan läggas tillbaka tills du tömmer den.',
    },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra diskanalyser',
  compareLead: 'Så hanterar de appar som jämförs oftast diskanalys.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Visuell karta över mappar', values: [true, true, false, true] },
    { label: 'Radera från kartan', values: [true, true, false, true] },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Hur ser jag vad som tar plats på min Mac?',
      a: 'Öppna Apple-menyn → Systeminställningar → Allmänt → Lagring för en sammanfattning per kategori. För en vy mapp för mapp använder du en diskanalys som MacDiskCleaner: den visar varje mapp efter storlek så att du direkt ser de största och kan öppna dem för att hitta filerna.',
    },
    {
      q: 'Vilken är den bästa diskanalysen för Mac?',
      a: 'Välj en som visar riktiga mappar och låter dig agera säkert. MacDiskCleaner kombinerar en visuell karta med rensning av stora filer, dubbletter och skräp, gratis att skanna och $12.99 en gång för obegränsad rensning. DaisyDisk är en välkänd ren karta, och CleanMyMac har en liknande karta i sin prenumeration.',
    },
    {
      q: 'Finns det en gratis diskanalys för Mac?',
      a: 'Ja. MacDiskCleaner är gratis att hämta och skanna med utan tidsgräns, och kartan, sökningen och listan över stora filer är också gratis. Du kan dessutom rensa upp till 2 GB totalt gratis.',
    },
    {
      q: 'Varför är Systemdata så stort på min Mac?',
      a: 'Systemdata omfattar cache, loggar, lokala ögonblicksbilder från Time Machine, säkerhetskopior av iPhone och appars stödfiler. En diskanalys visar vilka av mapparna som är stora. Vår guide om att rensa Systemdata förklarar vilka delar som är säkra att ta bort.',
    },
    {
      q: 'Raderar en diskanalys filer av sig själv?',
      a: 'Nej. MacDiskCleaner tar aldrig bort något på egen hand. Du väljer vad som ska bort, och det hamnar i papperskorgen först så att du kan lägga tillbaka det.',
    },
    {
      q: 'Fungerar den med externa diskar?',
      a: 'Ja. Du kan skanna valfri mapp eller ansluten disk som macOS låter appen läsa. För fullständiga resultat i hemmappen tillåter du full skivtillgång när du blir tillfrågad.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Rensa Mac-lagring' },
    { href: '/large-file-finder-mac', label: 'Hitta stora filer på Mac' },
    { href: '/clear-system-data-mac', label: 'Så rensar du Systemdata på Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Slut på lagring på din Mac? Så löser du det' },
    { href: '/mac-optimizer', label: 'Optimera Mac-lagring' },
  ],
  ctaTitle: 'Se vad som fyller din Mac',
  ctaText: 'Hämta gratis, skanna disken och se varje mapp efter storlek. Inget konto behövs.',
}
