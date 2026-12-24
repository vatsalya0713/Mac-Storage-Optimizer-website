import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Hitta dubbletter på Mac och ta bort kopior | MacDiskCleaner',
  metaDescription: 'Hitta dubblettfiler på din Mac genom att jämföra innehållet, inte bara namnen. En kopia behålls alltid, resten hamnar i papperskorgen. Gratis att skanna.',
  keywords: [
    'hitta dubbletter mac',
    'hitta dubblettfiler mac',
    'ta bort dubbletter mac',
    'radera dubbletter mac',
    'hitta dubbletter mac gratis',
    'rensa dubbletter mac',
    'dubbletter bilder och filer mac',
  ],
  breadcrumb: 'Hitta dubblettfiler',
  h1: 'Hitta dubbletter på din Mac',
  h1Accent: 'och behåll bara en kopia.',
  lead: 'MacDiskCleaner jämför filernas innehåll för att hitta exakta kopior var som helst på din Mac (hämtningar, dokument, foton, videor och arkiv) och förvalt behålls den bästa kopian, så att du bara tar bort det överflödiga.',
  heroPoints: ['Matchar på innehåll', 'En kopia behålls alltid', 'Gratis att skanna', 'Papperskorgen först'],
  imageAlt: 'MacDiskCleaners dubblettsökning grupperar identiska filer och märker kopian som behålls',
  whatIsTitle: 'Vad är ett program som hittar dubbletter?',
  whatIsText: 'Det letar efter filer med exakt samma innehåll, även när namn eller mapp skiljer sig, och grupperar dem så att du kan radera de extra kopiorna. Att matcha på innehåll, inte bara namn eller storlek, betyder att två olika filer aldrig behandlas som samma.',
  featuresTitle: 'Dubbletter, varsamt hanterade',
  featuresLead: 'Byggd för att skydda kopian du faktiskt behöver.',
  features: [
    {
      title: 'Matchning av innehåll',
      text: 'Filer jämförs med ett fingeravtryck av innehållet, så olika filer med samma namn tas aldrig med.',
    },
    {
      title: 'Behåll rätt kopia',
      text: 'I varje grupp är en kopia märkt Keep (behåll) och går inte att markera, så du kan inte radera alla av misstag.',
    },
    {
      title: 'Se vad du får tillbaka',
      text: 'Varje grupp visar hur mycket utrymme som frigörs om de extra kopiorna tas bort, så du vet var det lönar sig.',
    },
    {
      title: 'Alla filtyper',
      text: 'Foton, videor, musik, pdf-filer, installationsfiler och arkiv, var som helst i mapparna du skannar.',
    },
    { title: 'Öppna eller visa', text: 'Öppna valfri kopia eller visa den i Finder innan du bestämmer dig.' },
    {
      title: 'Papperskorgen först',
      text: 'Extra kopior hamnar i papperskorgen, så allt kan läggas tillbaka tills du tömmer den.',
    },
  ],
  stepsTitle: 'Ta bort dubbletter i tre steg',
  steps: [
    { title: 'Skanna', text: 'Skanna hemmappen eller välj mapparna som ska kontrolleras.' },
    { title: 'Granska grupper', text: 'Varje grupp visar alla kopior, deras plats och den som behålls.' },
    { title: 'Ta bort det extra', text: 'Flytta de extra kopiorna till papperskorgen och få tillbaka utrymmet.' },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra dubblettprogram',
  compareLead: 'Så hanterar de appar som jämförs oftast dubbletter.',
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
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
    { label: 'Utvecklarrensning (Xcode, node_modules…)', values: [true, 'Delvis', false, false] },
  ],
  faq: [
    {
      q: 'Hur hittar jag dubblettfiler på en Mac?',
      a: 'macOS har ingen inbyggd dubblettsökning för filer (Bilder slår bara ihop dubbla foton i sitt eget bibliotek). Snabbast går det med ett program som MacDiskCleaner, som jämför filinnehåll i mapparna du väljer och grupperar kopiorna.',
    },
    {
      q: 'Är det säkert att radera dubblettfiler?',
      a: 'Ja, så länge en kopia behålls och filerna verkligen är identiska. MacDiskCleaner grupperar bara filer med samma innehåll, behåller alltid en kopia och flyttar resten till papperskorgen så att du kan lägga tillbaka dem.',
    },
    {
      q: 'Finns det ett gratis dubblettprogram för Mac?',
      a: 'Ja. MacDiskCleaner hittar dubbletter gratis utan tidsgräns, och du kan ta bort upp till 2 GB totalt gratis. Pro ($12.99 som engångspris) tar bort gränsen.',
    },
    {
      q: 'Hittar den dubbla foton?',
      a: 'Den hittar exakta dubbletter av bild- och videofiler i dina mappar. För foton i appen Bilder använder du dess egna album Dubbletter, som slår ihop dem säkert i biblioteket.',
    },
    {
      q: 'Vilken kopia behålls?',
      a: 'MacDiskCleaner föreslår vilken kopia som ska behållas, oftast den på den vettigaste platsen, till exempel Dokument i stället för Hämtningar, och du väljer vilka av de andra som ska bort.',
    },
    {
      q: 'Räknas filer med samma namn som dubbletter?',
      a: 'Nej. Två filer grupperas bara om innehållet är identiskt. Filer med samma namn men olika innehåll lämnas i fred.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Så hittar du dubblettfiler på en MacBook' },
    { href: '/blog/duplicate-photos-mac', label: 'Så tar du bort dubbla foton på Mac' },
    { href: '/large-file-finder-mac', label: 'Hitta stora filer på Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analys av diskutrymme på Mac' },
    { href: '/mac-cleaner', label: 'App för att rensa Mac' },
  ],
  ctaTitle: 'Hitta kopiorna du inte behöver',
  ctaText: 'Hämta gratis, skanna din Mac och se hur mycket plats dubbletterna tar.',
}
