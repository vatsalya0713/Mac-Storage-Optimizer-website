import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner eller CleanMyMac (2026): engångspris eller abonnemang',
  metaDescription: 'MacDiskCleaner jämfört med CleanMyMac, med OnyX som referens: prenumeration mot engångspris, gratisversioner, funktioner, skydd mot skadlig kod och säkerhet.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner jämfört med CleanMyMac',
  lead: 'Två populära Mac-rensare med helt olika prismodeller: en årsprenumeration och ett engångspris på $12.99, plus gratis OnyX som referens. Här är en ärlig jämförelse så att du kan välja rätt.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Pris',
      values: [
        'Gratisversion + Pro för $12.99 en gång',
        'Prenumeration (från ca $39.95/år) eller en dyrare engångslicens',
        'Gratis',
      ],
    },
    {
      label: 'Gratisalternativ',
      values: ['Gratis för alltid: full skanning + 2 GB rensning', '7 dagars provperiod, sedan betald plan', 'Helt gratis'],
    },
    { label: 'Rensning av skräp och cache', values: [true, true, true] },
    { label: 'Hittar dubblettfiler', values: [true, true, false] },
    { label: 'Hittar stora och gamla filer', values: [true, true, false] },
    { label: 'Avinstallerar appar (tar bort rester)', values: ['Pro', true, false] },
    { label: 'Utvecklarrensning (Xcode, node_modules…)', values: [true, 'Delvis', false] },
    { label: 'Skanning efter skadlig kod', values: [false, true, false] },
    { label: 'Avancerade skript för systemunderhåll', values: [false, 'Några', true] },
    { label: 'Guidat, nybörjarvänligt gränssnitt', values: [true, true, false] },
    { label: 'Flyttar filer till papperskorgen först', values: [true, true, 'Beror på uppgiften'] },
  ],
  tableNote: 'Konkurrenternas priser är ungefärliga listpriser och varierar med region och kampanj. Aktuella priser finns på respektive leverantörs webbplats.',
  differencesTitle: 'De viktigaste skillnaderna',
  differences: [
    {
      title: 'Prismodell',
      text: 'CleanMyMac säljs främst som årsprenumeration; engångslicensen täcker bara den nuvarande huvudversionen. OnyX är gratis. MacDiskCleaner har en gratisversion som aldrig går ut och en enda Pro-uppgradering för $12.99 med uppdateringar för alltid.',
    },
    {
      title: 'Omfattning',
      text: 'CleanMyMac är det bredaste paketet: rensning plus skanning efter skadlig kod, prestandaverktyg och appuppdatering. MacDiskCleaner fokuserar på lagring: skräp, dubbletter, stora och gamla filer, utvecklarcache, avinstallation och integritet. OnyX är en verktygslåda för underhåll för erfarna användare.',
    },
    {
      title: 'Användarvänlighet',
      text: 'CleanMyMac och MacDiskCleaner guidar dig och visar vad varje objekt är innan det tas bort. OnyX ger tillgång till kraftfulla systemuppgifter med få förklaringar, så det passar den som redan vet vad den gör.',
    },
  ],
  verdictTitle: 'Vilken ska du välja?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Bäst om du vill ha en fokuserad lagringsrensare utan prenumeration: en gratisversion du faktiskt kan använda, sedan $12.99 en gång.',
    },
    {
      name: 'CleanMyMac',
      text: 'Bäst om du vill ha flest funktioner i ett, med skanning efter skadlig kod, och inte har något emot en årsavgift.',
    },
    {
      name: 'OnyX',
      text: 'Bäst för tekniskt säkra användare som vill ha gratis, manuella underhållsverktyg och inte behöver hitta dubbletter eller stora filer.',
    },
  ],
  faq: [
    {
      q: 'Är CleanMyMac bättre än OnyX?',
      a: 'De gör olika saker. CleanMyMac är en guidad, betald allt-i-ett-rensare med skanning efter skadlig kod. OnyX är ett gratis underhållsverktyg för avancerade användare. Vill du mest få tillbaka diskutrymme räcker en fokuserad rensare som MacDiskCleaner för $12.99 en gång.',
    },
    {
      q: 'Finns det ett gratis alternativ till CleanMyMac?',
      a: 'Ja. OnyX är helt gratis men tekniskt. MacDiskCleaner har en gratisversion utan tidsgräns: skanna allt och rensa upp till 2 GB, och uppgradera sedan en gång för $12.99 om du behöver mer.',
    },
    {
      q: 'Är CleanMyMac en prenumeration?',
      a: 'Till största delen. MacPaw säljer CleanMyMac som årsprenumeration och erbjuder även en engångslicens med uppdateringar enbart för den nuvarande huvudversionen.',
    },
    {
      q: 'Kan jag använda MacDiskCleaner och OnyX tillsammans?',
      a: 'Ja. Många använder OnyX för underhållsskript då och då och MacDiskCleaner för att hitta och säkert ta bort filerna som faktiskt tar plats.',
    },
  ],
  ctaTitle: 'Prova MacDiskCleaner innan du bestämmer dig',
  ctaText: 'Gratis hämtning, inget konto. Se exakt vad den hittar på din Mac.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner och OnyX i detalj' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner jämfört med DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De bästa gratis Mac-rensarna' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner eller DaisyDisk (2026): diskkarta eller rensare',
  metaDescription: 'DaisyDisk ($9.99) ritar en karta och du raderar för hand. MacDiskCleaner hittar skräp, dubbletter och stora filer åt dig, med en gratisversion.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner jämfört med DaisyDisk',
  lead: 'DaisyDisk ritar en vacker karta över disken och du bestämmer vad som ska raderas. MacDiskCleaner letar upp skräp, dubbletter och stora filer åt dig, och har en riktig gratisversion.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Pris', values: ['Gratisversion + Pro för $12.99 en gång', '$9.99 en gång'] },
    {
      label: 'Gratisalternativ',
      values: ['Skanna allt + rensa upp till 2 GB', 'Provversionen skannar men kan inte radera'],
    },
    { label: 'Interaktiv visuell diskkarta', values: [false, true] },
    { label: 'Bläddra efter mappstorlek', values: ['Space Lens', true] },
    { label: 'Rensning av skräp och cache', values: [true, false] },
    { label: 'Hittar dubblettfiler', values: [true, false] },
    { label: 'Hittar stora och gamla filer', values: [true, 'Manuellt, via kartan'] },
    { label: 'Avinstallerar appar (tar bort rester)', values: ['Pro', false] },
    { label: 'Utvecklarrensning (Xcode, node_modules…)', values: [true, false] },
    { label: 'Filer granskas före radering', values: [true, true] },
  ],
  tableNote: 'DaisyDisks pris kommer från utvecklarens webbplats. En licens täcker upp till fem privata Mac-datorer.',
  differencesTitle: 'De viktigaste skillnaderna',
  differences: [
    {
      title: 'Utforska eller hitta',
      text: 'DaisyDisk är bäst på att visa vart utrymmet tog vägen: dess solstrålekarta låter dig gå in i vilken mapp som helst. MacDiskCleaner letar i stället efter bestämda sorters slöseri (dubbletter, cache, gamla hämtningar, utvecklardata) och listar dem åt dig.',
    },
    {
      title: 'Rensning',
      text: 'Med DaisyDisk samlar du ihop objekt och raderar dem själv. MacDiskCleaner föreslår vad som är säkert, märker riskabla objekt med Review first (granska först) och flyttar allt till papperskorgen.',
    },
    {
      title: 'Gratis användning',
      text: 'DaisyDisks provversion kan skanna men inte radera. MacDiskCleaners gratisversion skannar allt och rensar upp till 2 GB totalt, utan tidsgräns.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk och MacDiskCleaner i praktiken',
    sections: [
      {
        h: 'Så fungerar DaisyDisk',
        p: [
          'Du väljer en disk, DaisyDisk skannar den och ritar en solstrålekarta. Varje ring är en nivå av mappar och segmentets storlek visar hur mycket plats det tar, så en överdimensionerad mapp syns direkt. Du klickar dig nedåt, drar det du inte vill ha till samlaren längst ned och raderar det samlade när du är klar.',
          'Det är ett utmärkt sätt att utforska. Men besluten är helt dina: DaisyDisk visar att en mapp är 40 GB, inte om innehållet är säkert att ta bort.',
        ],
      },
      {
        h: 'Så fungerar MacDiskCleaner',
        p: [
          'MacDiskCleaner utgår från de sorters slöseri som brukar fylla en Mac och letar direkt efter dem. Dubbletter matchas på filinnehåll, så även kopior med nya namn hittas. Stora och gamla filer, bortglömda hämtningar, skräp och cache samt utvecklardata som Xcode DerivedData, simulatorer och node_modules får egna listor med storlek och plats.',
          'När du tar bort något hamnar det i papperskorgen först, och du kan återställa det från Recently Deleted (Senast raderade). Vill du gå mapp för mapp listar Space Lens mappar efter storlek, även om det inte är en solstrålekarta.',
        ],
      },
      {
        h: 'Där de inte räcker till',
        p: [
          'DaisyDisk kan inte säga vilka två foton som är identiska eller vilken cache som bara byggs upp igen, så du måste veta vad du tittar på. MacDiskCleaner har inte DaisyDisks visuella karta, och gratisversionen tar slut efter 2 GB rensning totalt. Skanningen förblir gratis.',
        ],
      },
      {
        h: 'Och Systemdata då?',
        p: [
          'Båda apparna visar en stor mängd Systemdata eller ”dolt” utrymme som inte går att öppna rakt av. Det består oftast av cache, loggar, lokala ögonblicksbilder från Time Machine och appars stödfiler. Ingen av apparna bör användas för att radera systemmappar i blindo. Vår guide om att rensa Systemdata förklarar vad som är säkert att ta bort och hur.',
        ],
      },
    ],
  },
  verdictTitle: 'Vilken ska du välja?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Bäst om du vill att appen hittar slöseriet åt dig (dubbletter, skräp, utvecklarcache) och tar bort det säkert.',
    },
    {
      name: 'DaisyDisk',
      text: 'Bäst om du gillar att utforska disken visuellt och hellre bestämmer allt för hand.',
    },
  ],
  faq: [
    {
      q: 'Vad gör DaisyDisk annorlunda?',
      a: 'DaisyDisks styrka är den interaktiva solstrålekartan över disken: du utforskar mappar visuellt och raderar för hand. Den söker inte automatiskt efter dubbletter, skräpfiler eller apprester.',
    },
    {
      q: 'Kan jag använda båda?',
      a: 'Visst. En del utforskar lagringen med DaisyDisk och använder MacDiskCleaner för att automatiskt hitta dubbletter och skräp och ta bort dem säkert via papperskorgen.',
    },
    {
      q: 'Har MacDiskCleaner en visuell översikt?',
      a: 'Ja: vyn Storage (lagring) visar användningen per kategori och Space Lens listar mappar efter storlek så att du kan gå djupare. Det är inte en solstrålekarta som i DaisyDisk.',
    },
    {
      q: 'Är DaisyDisk gratis?',
      a: 'DaisyDisk har en gratis provversion som kan skanna disken, men för att radera filer krävs licensen för $9.99.',
    },
    {
      q: 'Hittar DaisyDisk dubbletter?',
      a: 'Nej. DaisyDisk visar hur mycket plats mappar och filer tar men jämför inte filernas innehåll. MacDiskCleaner matchar filer på innehåll och hittar därför även kopior med andra namn.',
    },
    {
      q: 'Är DaisyDisk eller MacDiskCleaner bäst?',
      a: 'Det beror på hur du vill arbeta. Vill du utforska disken visuellt och bestämma allt själv är DaisyDisk utmärkt. Vill du att appen hittar dubbletter, skräp, gamla hämtningar och utvecklardata åt dig passar MacDiskCleaner bättre, och du kan prova den gratis.',
    },
  ],
  ctaTitle: 'Låt MacDiskCleaner hitta slöseriet åt dig',
  ctaText: 'Gratis hämtning: dubbletter, skräp och stora filer i en skanning.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Så hittar du stora filer på Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De bästa apparna för att rensa Mac-lagring' },
    { href: '/clear-system-data-mac', label: 'Så rensar du Systemdata på Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner eller OnyX (2026): vilken gratis rensare passar?',
  metaDescription: 'OnyX och MacDiskCleaner: en gratis underhållslåda för avancerade användare mot en guidad rensare som hittar dubbletter och stora filer och har gratisversion.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner jämfört med OnyX',
  lead: 'OnyX är ett gratis och kraftfullt underhållsverktyg för tekniskt säkra användare. MacDiskCleaner är guidat och nybörjarvänligt, och hittar dubbletterna och de stora filerna som OnyX inte letar efter.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Pris', values: ['Gratisversion + Pro för $12.99 en gång', 'Gratis'] },
    { label: 'Rensning av skräp och cache', values: [true, true] },
    { label: 'Hittar dubblettfiler', values: [true, false] },
    { label: 'Hittar stora och gamla filer', values: [true, false] },
    { label: 'Bläddra efter mappstorlek', values: ['Space Lens', false] },
    { label: 'Avinstallerar appar (tar bort rester)', values: ['Pro', false] },
    { label: 'Utvecklarrensning (Xcode, node_modules…)', values: [true, false] },
    { label: 'Hantering av startobjekt', values: ['Pro', false] },
    { label: 'Underhållsskript, återuppbyggnad av Spotlight/Launch Services', values: [false, true] },
    { label: 'Dolda macOS-inställningar', values: [false, true] },
    { label: 'En version för alla nya macOS', values: [true, 'Egen version per macOS'] },
    { label: 'Visar först vad som ska tas bort', values: [true, 'Delvis'] },
  ],
  tableNote: 'OnyX utvecklas av Titanium Software, som släpper en särskild version för varje större macOS-utgåva.',
  differencesTitle: 'De viktigaste skillnaderna',
  differences: [
    {
      title: 'Syfte',
      text: 'OnyX är en verktygslåda för underhåll: den kör skript, bygger om databaser och index, rensar cache och visar dolda inställningar. MacDiskCleaner är byggd för att svara på ”vad tar min plats?” och ta bort det säkert.',
    },
    {
      title: 'Hitta utrymme',
      text: 'MacDiskCleaner letar efter dubbletter, stora och gamla filer, gamla hämtningar, utvecklarcache och apprester, med storlek för varje. OnyX hittar varken dubbletter eller stora filer.',
    },
    {
      title: 'Vem den passar',
      text: 'OnyX förutsätter att du vet vad varje uppgift gör. MacDiskCleaner förklarar varje objekt, märker riskabla med Review first (granska först) och flyttar allt till papperskorgen.',
    },
  ],
  deepDive: {
    title: 'OnyX och MacDiskCleaner i praktiken',
    sections: [
      {
        h: 'Det OnyX är bra på',
        p: [
          'OnyX glänser när macOS själv krånglar. Slutar Spotlight hitta filer kan du bygga om indexet. Visar menyn ”Öppna med” dubbla appar kan du bygga om Launch Services-databasen. Den kan också köra underhåll av macOS, rensa system- och användarcache och ändra dolda inställningar för Finder, Dock och skärmavbilder som saknas i Systeminställningar.',
          'Eftersom OnyX byggs för en macOS-utgåva i taget ska du hämta versionen som passar ditt system. Vid första starten erbjuder den sig att kontrollera startskivans struktur, och vissa uppgifter kräver administratörslösenord eller omstart.',
        ],
      },
      {
        h: 'Det MacDiskCleaner är bra på',
        p: [
          'MacDiskCleaner svarar på en annan fråga: vad fyller disken och vad kan jag ta bort säkert? En skanning visar användningen per kategori och Space Lens (utrymmeskarta) listar mappar efter storlek. Separata vyer hittar dubbletter (matchade på innehåll, inte bara namn), stora och gamla filer, bortglömda hämtningar, skräp och cache samt utvecklardata som Xcode DerivedData, simulatorer och node_modules-mappar.',
          'Varje objekt visar storlek och plats innan du tar bort det, och borttagna filer hamnar i papperskorgen först, så du kan återställa dem från Recently Deleted (Senast raderade) om du ångrar dig.',
        ],
      },
      {
        h: 'En sak om att rensa cache',
        p: [
          'Båda apparna kan rensa cache, men den byggs upp igen när du använder din Mac. Det frigör utrymme ett tag och kan göra att appar startar lite långsammare första gången. På de flesta Mac-datorer finns de största vinsterna någon annanstans: dubbla foton och videor, gamla installationsfiler och skivavbilder, stora hämtningar och byggdata. Det är där MacDiskCleaner lägger mest kraft.',
        ],
      },
      {
        h: 'Kan man använda båda?',
        p: [
          'Ja, de krockar inte. En vettig rutin är att använda MacDiskCleaner när lagringen tar slut och spara OnyX till underhåll då och då när något i macOS slutar fungera. Undvik bara att rensa cache i båda apparna samtidigt.',
        ],
      },
    ],
  },
  verdictTitle: 'Vilken ska du välja?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Bäst om målet är att få tillbaka diskutrymme säkert, med en guidad skanning och en gratisversion som aldrig går ut.',
    },
    {
      name: 'OnyX',
      text: 'Bäst om du vill ha gratis, manuellt systemunderhåll och anpassning och är bekväm med tekniska val.',
    },
  ],
  faq: [
    {
      q: 'Är OnyX säkert att använda?',
      a: 'OnyX är ett välkänt gratisverktyg som funnits länge. Det är säkert när det används som tänkt, men det förutsätter att du förstår varje uppgift. Det finns ingen guidad vy över ”det här är säkert att rensa”.',
    },
    {
      q: 'Hittar OnyX dubbletter eller stora filer?',
      a: 'Nej. OnyX fokuserar på underhåll, cacherensning och inställningar. För dubbletter och stora filer behöver du ett annat verktyg, till exempel MacDiskCleaner.',
    },
    {
      q: 'Är OnyX gratis?',
      a: 'Ja, OnyX är gratis. Hämta det bara från utvecklaren Titanium Software och välj versionen som passar ditt macOS.',
    },
    {
      q: 'Varför betala för MacDiskCleaner Pro om OnyX är gratis?',
      a: 'Du kanske inte behöver det: gratisversionen skannar allt och rensar upp till 2 GB. Pro ($12.99 en gång) tar bort gränsen och lägger till guidad avinstallation, integritetsrensning, startobjekt och schemalagda skanningar.',
    },
    {
      q: 'Fungerar OnyX på senaste macOS?',
      a: 'OnyX har en egen version för varje större macOS-utgåva, och en ny kan komma en tid efter att Apple släppt ett nytt macOS. Kontrollera på utvecklarens webbplats vilken som passar din Mac. MacDiskCleaner är en enda app för macOS 12 Monterey och senare.',
    },
    {
      q: 'Kan jag använda OnyX och MacDiskCleaner på samma Mac?',
      a: 'Ja. De krockar inte: använd MacDiskCleaner för att hitta och ta bort det som tar plats och OnyX för systemunderhåll då och då. Undvik att rensa cache i båda samtidigt.',
    },
  ],
  ctaTitle: 'Se det OnyX inte kan visa',
  ctaText: 'Gratis hämtning: hitta dubbletter, stora filer och rester i en skanning.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De bästa gratis Mac-rensarna' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Så rensar du skräpfiler på Mac' },
  ],
}
