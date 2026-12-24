import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Hitta stora filer på Mac snabbt | MacDiskCleaner',
  metaDescription: 'Hitta de största filerna på din Mac på några sekunder: filtrera på 100 MB, 500 MB, 1 GB eller 5 GB, se gamla filer och flytta dem säkert till papperskorgen.',
  keywords: [
    'hitta stora filer mac',
    'hitta stora filer på mac',
    'stora filer mac',
    'största filerna på mac',
    'sök filer efter storlek mac',
    'radera stora filer mac',
    'gamla filer mac',
  ],
  breadcrumb: 'Hitta stora filer',
  h1: 'Hitta de största filerna',
  h1Accent: 'som gömmer sig på din Mac.',
  lead: 'Gamla videor, skivavbilder, arkiv och bortglömda hämtningar är oftast det som fyller en Mac. MacDiskCleaner listar varje stor fil efter storlek, och filerna du inte öppnat på månader, så att du kan rensa gigabyte med några klick.',
  heroPoints: ['Gratis att skanna', 'Storleksfilter upp till 5 GB', 'Hittar gamla filer', 'Papperskorgen först'],
  imageAlt: 'MacDiskCleaners sökning efter stora filer listar de största filerna på en Mac',
  whatIsTitle: 'Vad gör ett program som hittar stora filer?',
  whatIsText: 'Det skannar din Mac och listar filerna över en storlek du väljer, störst först, med deras plats. Eftersom en handfull stora filer ofta tar mer plats än tusentals små är det snabbaste sättet att frigöra lagring.',
  featuresTitle: 'Stora filer på några sekunder',
  featuresLead: 'Se filerna som är värda att ta bort först.',
  features: [
    { title: 'Storleksfilter', text: 'Visa filer över 100 MB, 500 MB, 1 GB eller 5 GB, störst först.' },
    { title: 'Gamla filer', text: 'Filer du inte har öppnat på länge, från 30 dagar till 1 år. Du väljer.' },
    {
      title: 'Sök med vanliga ord',
      text: 'Skriv ”videor över 2 GB” eller ”zip-filer äldre än ett år” och få listan direkt.',
    },
    {
      title: 'Kartan Space Lens',
      text: 'Se var i mapparna de stora filerna ligger, som en färgkarta efter använt utrymme.',
    },
    {
      title: 'Öppna eller visa',
      text: 'Öppna en fil eller visa den i Finder innan du bestämmer dig för att ta bort den.',
    },
    {
      title: 'Papperskorgen först',
      text: 'Borttagna filer hamnar i papperskorgen, så allt kan läggas tillbaka tills du tömmer den.',
    },
  ],
  stepsTitle: 'Hitta och ta bort stora filer i tre steg',
  steps: [
    { title: 'Skanna', text: 'Skanna hemmappen eller en mapp du väljer.' },
    {
      title: 'Filtrera',
      text: 'Välj en storlek och se de största filerna först, eller byt till Old Files (gamla filer).',
    },
    { title: 'Ta bort', text: 'Flytta det du inte behöver till papperskorgen och få tillbaka utrymmet.' },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra sätt att hitta stora filer',
  compareLead: 'Så hittar de appar som jämförs oftast stora filer.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Hittar stora och gamla filer', values: [true, true, false, 'Manuellt, via kartan'] },
    { label: 'Visuell karta över mappar', values: [true, true, false, true] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
    {
      label: 'Gratisalternativ',
      values: [
        'Full skanning + 2 GB rensning, ingen tidsgräns',
        '7 dagars provperiod',
        'Helt gratis',
        'Provversionen skannar men kan inte radera',
      ],
    },
  ],
  faq: [
    {
      q: 'Hur hittar jag stora filer på min Mac?',
      a: 'Tryck på ⌘F i Finder, välj Typ → Annat… → Filstorlek och ange ”är större än” 1 GB. I Systeminställningar → Allmänt → Lagring → Dokument ser du också stora filer. MacDiskCleaner listar alla stora filer på hela datorn på ett ställe, störst först.',
    },
    {
      q: 'Vilka stora filer är säkra att radera?',
      a: 'Gamla installationsfiler (.dmg, .pkg), arkiv du redan packat upp, videor du har sett och gamla säkerhetskopior av iPhone är oftast säkra. Undvik filer i systemmappar och appaket. MacDiskCleaner spärrar dem åt dig.',
    },
    {
      q: 'Är sökningen efter stora filer gratis?',
      a: 'Ja, att hitta dem är gratis. Att skanna och lista stora och gamla filer är gratis utan tidsgräns. Att flytta stora filer till papperskorgen från listan ingår i Pro ($12.99 som engångspris); gamla filer räknas mot de 2 GB gratis rensning.',
    },
    {
      q: 'Kan jag ångra att jag raderat en stor fil?',
      a: 'Ja. MacDiskCleaner flyttar filer till papperskorgen. Använd Put Back (lägg tillbaka) på skärmen Recently Deleted eller Lägg tillbaka i Finders papperskorg tills du tömmer den.',
    },
    {
      q: 'Varför ser jag inte vissa mappar?',
      a: 'macOS skyddar vissa mappar tills du tillåter full skivtillgång. Slå på det i Systeminställningar → Integritet och säkerhet → Full skivtillgång för att ta med Skrivbord, Dokument och Hämtningar.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Så hittar och raderar du stora filer på Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analys av diskutrymme på Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Hitta dubbletter på Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Slut på lagring på din Mac? Så löser du det' },
  ],
  ctaTitle: 'Hitta dina största filer',
  ctaText: 'Hämta gratis och se de största filerna på din Mac på några sekunder.',
}
