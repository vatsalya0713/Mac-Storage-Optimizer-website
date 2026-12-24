import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Avinstallera program på Mac med alla rester | MacDiskCleaner',
  metaDescription: 'Avinstallera Mac-appar helt: MacDiskCleaner hittar cache, inställningar, containrar och stödfiler som en app lämnar efter sig och tar bort dem tillsammans med appen.',
  keywords: [
    'avinstallera program mac',
    'avinstallera appar helt mac',
    'avinstallationsprogram mac',
    'ta bort rester av appar mac',
    'hur avinstallerar man en app helt på mac',
    'radera appfiler mac',
    'ta bort program mac',
  ],
  breadcrumb: 'Avinstallera på Mac',
  h1: 'Avinstallera Mac-appar',
  h1Accent: 'och allt de lämnar efter sig.',
  lead: 'När du drar en app till papperskorgen blir cache, inställningar och stödfiler kvar på din Mac. MacDiskCleaner hittar resterna, visar storleken på var och en och tar bort dem tillsammans med appen.',
  heroPoints: ['Hittar kvarlämnade filer', 'Visar varje fil först', 'Papperskorgen först', 'Apple Silicon och Intel'],
  imageAlt: 'MacDiskCleaners avinstallation visar en app med version, senast öppnad och rester grupperade i Application Support, Caches, Preferences och Logs',
  whatIsTitle: 'Vad är ett avinstallationsprogram för Mac?',
  whatIsText: 'Det tar bort en app tillsammans med filerna den skapat utanför sitt appaket: i Application Support, Caches, Preferences, Containers, Group Containers och Logs. Drar du appen till papperskorgen försvinner bara själva appen, så resterna kan med tiden bli flera gigabyte.',
  featuresTitle: 'En ren avinstallation, fil för fil',
  featuresLead: 'Se vad en app verkligen tar upp innan du tar bort den.',
  features: [
    {
      title: 'Appens hela storlek',
      text: 'Varje app visar sin totala storlek ”app + data”, så du vet vad du faktiskt får tillbaka.',
    },
    {
      title: 'Hittar rester',
      text: 'Filer i Application Support, Caches, Preferences, Containers, Group Containers och Logs, matchade mot appens namn och identifierare.',
    },
    {
      title: 'Välj vad som ska bort',
      text: 'Resterna grupperas efter typ med plats och storlek. Avmarkera det du vill behålla, eller ta bara bort resterna för att nollställa en app.',
    },
    {
      title: 'Hitta appar du inte använder',
      text: 'Filtrera på Unused (inte öppnad på 90 dagar) eller Large (1 GB eller mer), sortera efter namn eller storlek och se när varje app senast öppnades.',
    },
    {
      title: 'Papperskorgen först',
      text: 'Appen och dess filer hamnar i papperskorgen, så du kan lägga tillbaka dem tills du tömmer den.',
    },
    {
      title: 'Apples appar är skyddade',
      text: 'Apples inbyggda appar listas inte, så de kan inte tas bort av misstag. Varje fil går också genom samma säkerhetskontroll som i resten av appen.',
    },
  ],
  stepsTitle: 'Avinstallera en app helt i tre steg',
  steps: [
    {
      title: 'Välj appen',
      text: 'Öppna Uninstaller (avinstallation) och välj en app. Använd Unused, Large eller sökfältet för att hitta dem som är värda att ta bort.',
    },
    {
      title: 'Granska resterna',
      text: 'Se appens version, plats, när den senast öppnades och varje stödfil, cache och inställning den har, grupperat efter typ.',
    },
    {
      title: 'Avinstallera',
      text: 'Klicka på Uninstall… (avinstallera) och bekräfta. Appen och filerna du markerat flyttas tillsammans till papperskorgen.',
    },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra sätt att avinstallera',
  compareLead: 'Så hanterar de appar som jämförs oftast avinstallation.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Avinstallerar appar (tar bort rester)', values: ['Pro', true, false, false] },
    { label: 'Visar varje rest före borttagning', values: [true, true, false, false] },
    { label: 'Rensning av skräp och cache', values: [true, true, true, false] },
    { label: 'Hittar dubblettfiler', values: [true, true, false, false] },
    { label: 'Skanning efter skadlig kod', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Hur avinstallerar jag en app helt på en Mac?',
      a: 'Avsluta appen, dra den från Appar till papperskorgen och ta sedan bort resterna i ~/Library: Application Support, Caches, Preferences, Containers, Group Containers och Logs. MacDiskCleaners avinstallation hittar filerna åt dig och tar bort dem med appen i ett steg.',
    },
    {
      q: 'Avinstalleras en app när jag drar den till papperskorgen?',
      a: 'Appen tas bort, men inte filerna den skapat i mappen Bibliotek. Cache, inställningar och stödfiler blir kvar tills du raderar dem.',
    },
    {
      q: 'Är avinstallationen gratis?',
      a: 'Avinstallationen ingår i Pro ($12.99 som engångspris). I gratisversionen visar översikten ändå hur många appar du har och hur mycket plats de tar med sina data.',
    },
    {
      q: 'Kan jag avinstallera Apples inbyggda appar?',
      a: 'Nej. Appar som ingår i macOS, till exempel Safari, skyddas av systemet och MacDiskCleaner tar inte bort dem.',
    },
    {
      q: 'Vilka appar hittar avinstallationen?',
      a: 'Appar i mappen Appar och i din egen Appar-mapp, även de som ligger en mapp djupare. Apples egna appar hoppas över, och MacDiskCleaner kan inte avinstallera sig själv medan den körs.',
    },
    {
      q: 'Kan jag nollställa en app utan att avinstallera den?',
      a: 'Ja. Avmarkera själva appen, låt resterna vara markerade och klicka på Remove Selected… (ta bort markerade). Appen finns kvar och börjar om, som när den öppnades första gången.',
    },
    {
      q: 'Vad händer om jag tar bort något av misstag?',
      a: 'Allt hamnar i papperskorgen först. Öppna papperskorgen i Finder, markera objekten och välj Lägg tillbaka.',
    },
    {
      q: 'Är kvarlämnade filer säkra att radera?',
      a: 'För en app du har tagit bort, ja: det är dess cache, inställningar och data. Om du kanske installerar appen igen och vill behålla inställningarna avmarkerar du mapparna Preferences och Application Support före avinstallationen.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Filer som inte går att radera på Mac' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Så avinstallerar du appar på Mac' },
    { href: '/mac-cleaner', label: 'App för att rensa Mac' },
    { href: '/mac-optimizer', label: 'Optimera Mac-lagring' },
  ],
  ctaTitle: 'Ta bort appar helt och hållet',
  ctaText: 'Hämta gratis och se hur mycket plats varje app och dess rester verkligen tar.',
}
