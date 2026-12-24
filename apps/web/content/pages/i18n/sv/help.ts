import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Hjälp för MacDiskCleaner: installation, rensning och licenser',
  metaDescription: 'Så ställer du in MacDiskCleaner, rensar säkert, använder Auto-Clean, notiser och menyradswidgeten, aktiverar eller flyttar en Pro-licens och får support.',
  breadcrumb: 'Hjälp',
  h1: 'MacDiskCleaner',
  h1Accent: 'Hjälpcenter',
  lead: 'Snabba svar om hur du kommer igång, rensar säkert, använder Auto-Clean, din Pro-licens och löser vanliga problem.',
  topicsTitle: 'Bläddra efter ämne',
  topics: [
    {
      id: 'start',
      title: 'Kom igång',
      summary: 'Installation, första skanningen och full skivtillgång.',
      items: [
        {
          q: 'Hur installerar jag MacDiskCleaner?',
          a: 'Hämta den från macdiskcleaner.com, öppna den hämtade filen och dra MacDiskCleaner till mappen Appar. Öppna den därifrån. Om macOS frågar om du vill öppna en app som hämtats från internet klickar du på Öppna.',
        },
        {
          q: 'Hur kör jag min första skanning?',
          a: 'Klicka på Scan (skanna) i översikten och välj vad du vill leta efter. Skanning är gratis och obegränsad, och inget tas bort förrän du väljer att rensa.',
        },
        {
          q: 'Måste jag tillåta full skivtillgång?',
          a: 'Det är valfritt. Utan den döljer macOS vissa mappar (Mail, Meddelanden, Safari och en del appdata), så resultaten blir mindre kompletta. Öppna Systeminställningar → Integritet och säkerhet → Full skivtillgång, slå på MacDiskCleaner och avsluta och öppna sedan appen igen.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Rensa säkert',
      summary: 'Vad som tas bort och hur du ångrar.',
      items: [
        {
          q: 'Vart tar borttagna filer vägen?',
          a: 'Allt som MacDiskCleaner tar bort hamnar i papperskorgen först. Öppna Recently Deleted (Senast raderade) i sidofältet för att se vad som togs bort och lägga tillbaka det, så länge papperskorgen inte har tömts.',
        },
        {
          q: 'Hur tömmer jag papperskorgen?',
          a: 'Öppna Trash (Papperskorg) i sidofältet för att se hur mycket den rymmer och vad som finns i den. Klicka sedan på Empty Trash (Töm papperskorgen) och bekräfta. Då raderas filerna för gott, så kolla Recently Deleted först om du kanske vill ha något tillbaka.',
        },
        {
          q: 'Kan jag hindra MacDiskCleaner från att röra en mapp?',
          a: 'Ja. I Settings (Inställningar) lägger du till mappen under ”Never touch these folders” (rör aldrig de här mapparna). Den utelämnas ur resultaten och kan aldrig tas bort av appen.',
        },
        {
          q: 'Är det säkert att rensa cache?',
          a: 'Ja. Appar bygger upp sin cache igen vid behov. MacDiskCleaner rör aldrig macOS systemmappar, och första starten av en app efter rensning kan på sin höjd vara lite långsammare.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, notiser och menyrad',
      summary: 'Automatisk rensning, notiser och widgeten.',
      items: [
        {
          q: 'Hur fungerar Auto-Clean?',
          a: 'Slå på det i Settings → Auto-Clean (Inställningar → Automatisk rensning) och välj var 7:e dag eller varje månad. Det flyttar appcache, loggar och gamla tillfälliga filer i din hemmapp till papperskorgen. Det hoppar över öppna appar och allt som ändrats det senaste dygnet, och rör aldrig dokument, bilder eller säkerhetskopior. I gratisplanen används din gratispott. Pro har ingen gräns.',
        },
        {
          q: 'Vad är smarta notiser?',
          a: 'Korta notiser när startskivan är nästan full, minnet tar slut, en app belastar processorn i flera minuter eller din Mac blir varm. Stäng av alla eller bara en sort i Settings → Alerts & Menu Bar (Inställningar → Notiser och menyrad).',
        },
        {
          q: 'Vad visar widgeten i menyraden och hur döljer jag den?',
          a: 'Klicka på symbolen för disk, processor, minne, batteri, nätverk och de tre appar som använder mest, plus knapparna Clean (rensa) och Scan (skanna). I Settings → Menu bar (Inställningar → Menyrad) väljer du vad som visas bredvid symbolen (ledigt utrymme, processor, minne, batteri eller bara symbolen) eller stänger av widgeten. Att avsluta tunga appar från panelen ingår i Pro.',
        },
        {
          q: 'Vad är AI Data (AI-data)?',
          a: 'Den hittar AI-modeller, datamängder och cache som appar som Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan och DiffusionBee har hämtat, ofta tiotals gigabyte. Varje kort förklarar hur modellerna kommer tillbaka, öppna appar hoppas över och allt hamnar i papperskorgen först. Apples egna modeller visas men kan bara tas bort av macOS.',
        },
        {
          q: 'Vad är skillnaden mellan övervakningen i Gratis och Pro?',
          a: 'Alla får processor, minne, disk, nätverk och batteri i realtid med den senaste minutens historik och de tre tyngsta apparna. Pro lägger till 5 och 15 minuters historik, alla öppna appar, sortering efter minne eller disk och möjlighet att avsluta tunga appar.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro och licenser',
      summary: 'Köpa, aktivera och flytta licensen.',
      items: [
        {
          q: 'Vad ingår i gratisplanen?',
          a: 'Skanning av hela din Mac, alla resultatskärmar, Auto-Clean, smarta notiser, widgeten i menyraden och övervakning i realtid, plus upp till 2 GB rensning totalt. Pro kostar $12.99 en gång, tar bort gränsen och lägger till avinstallation av appar, integritetsrensning, startobjekt, full övervakning och schemalagda skanningar.',
        },
        {
          q: 'Jag har betalat. Hur låser jag upp Pro?',
          a: 'Köpte du inifrån appen låses Pro upp av sig självt inom några sekunder. Licensnyckeln mejlas också till dig: klicka på nyckelsymbolen i sidofältet (eller Settings → License → Enter Key, det vill säga Inställningar → Licens → Ange nyckel) och klistra in den.',
        },
        {
          q: 'Hur flyttar jag licensen till en ny Mac?',
          a: 'På den gamla datorn öppnar du Settings → License → Manage… (Inställningar → Licens → Hantera) och väljer Deactivate on This Mac (avaktivera på denna Mac). Ange sedan samma nyckel på den nya. Om den gamla datorn är borta mejlar du supporten så frigör vi nyckeln.',
        },
        {
          q: 'Kan jag få pengarna tillbaka?',
          a: 'Ja, inom 30 dagar från köpet. Skicka ett meddelande via kontaktsidan (macdiskcleaner.com/contact) från e-postadressen du köpte med.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Felsökning',
      summary: 'Vanliga problem och snabba lösningar.',
      items: [
        {
          q: 'Betalningsfönstret öppnades inte.',
          a: 'Kontrollera att du har den senaste versionen (MacDiskCleaner → Check for Updates…, det vill säga ”Sök efter uppdateringar”). I betalningsfönstret kan du också klicka på Open in Browser (öppna i webbläsaren). När du har betalat låses Pro upp automatiskt, eller så anger du nyckeln från mejlet.',
        },
        {
          q: 'En mapp ser tom ut eller resultaten är små.',
          a: 'macOS döljer förmodligen skyddade mappar. Tillåt full skivtillgång (se Kom igång) och skanna igen.',
        },
        {
          q: 'Hur uppdaterar jag appen?',
          a: 'Välj MacDiskCleaner → Check for Updates… (Sök efter uppdateringar) i menyraden, eller slå på automatisk sökning i Settings → Updates (Inställningar → Uppdateringar).',
        },
        {
          q: 'Uppdateringen fastnar på ”Installing”. Vad kan jag göra?',
          a: 'Det kan hända i version 1.2.0 till 1.2.2. Tryck på Option-Command-Esc, välj MacDiskCleaner och klicka på Tvångsavsluta. Uppdateringen slutförs sedan av sig själv.',
        },
        {
          q: 'Hur avinstallerar jag MacDiskCleaner?',
          a: 'Avsluta den och dra den från Appar till papperskorgen. Inställningar och skanningshistorik finns i ~/Library/Application Support/MacStorageOptimizer om du vill ta bort även dem.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Integritet',
      summary: 'Det som stannar på din Mac.',
      items: [
        {
          q: 'Laddar MacDiskCleaner upp mina filer?',
          a: 'Nej. Skanning och dubblettkontroll sker på din Mac. Filnamn, sökvägar och innehåll skickas aldrig någonstans.',
        },
        {
          q: 'Vad skickas i den anonyma användningsräkningen?',
          a: 'En gång om dagen: ett anonymt installations-id, versionen av appen och macOS, appens språk och om du har Gratis eller Pro. Stäng av det i Settings → Privacy → ”Share anonymous usage count” (Inställningar → Integritet → Dela anonym användningsräkning).',
        },
      ],
    },
  ],
  contactTitle: 'Behöver du mer hjälp?',
  contactText: 'Skriv till oss så svarar en riktig människa, oftast inom en arbetsdag.',
  contactButton: 'Kontakta support',
  guidesLink: 'Läs lagringsguiderna',
}
