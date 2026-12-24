import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Rensa minne på Mac och MacBook gratis: se vad som tar RAM',
  metaDescription: 'Gratis minnesrensare för MacBook Air och Pro: se minnestrycket, hitta apparna som använder mest RAM och få en notis när minnet tar slut. Ingen prenumeration.',
  keywords: [
    'rensa minne macbook',
    'rensa minne macbook gratis',
    'rensa ram macbook',
    'rensa minne macbook air',
    'rensa minne macbook pro',
    'rensa minne mac',
    'rensa minne mac gratis',
    'minnesrensare mac',
    'frigöra ram mac',
    'rensa ram mac',
    'rensa arbetsminne mac',
    'städprogram mac',
    'bästa gratis städprogram mac',
  ],
  breadcrumb: 'Rensa Mac-minne',
  h1: 'En minnesrensare för Mac',
  h1Accent: 'som visar vad som verkligen använder RAM.',
  lead: 'MacDiskCleaner visar minnestrycket så som macOS mäter det, rangordnar apparna som använder mest minne och varnar innan din Mac börjar sega. Avsluta rätt app med ett klick från menyraden och håll tillräckligt med diskutrymme ledigt för växling.',
  heroPoints: ['Gratis hämtning', 'Minnestryck i realtid', 'Notiser vid lite minne', 'Ingen prenumeration'],
  imageAlt: 'MacDiskCleaner visar minnesanvändning, minnestryck och apparna som använder mest RAM på en Mac',
  whatIsTitle: 'Vad gör en minnesrensare för Mac?',
  whatIsText: 'macOS använder ledigt RAM med flit för att cachelagra filer och hålla appar snabba, så lite ”ledigt” minne är normalt. Det som gör en Mac långsam är minnestryck: när appar behöver mer RAM än som finns komprimerar macOS minnet och växlar det till disken. En bra minnesrensare visar trycket, pekar ut appen som orsakar det och låter dig avsluta den. Verktyg som ”tömmer” RAM kastar bara bort cache som macOS läser in igen strax efteråt.',
  featuresTitle: 'Allt du behöver för att hålla koll på minnet',
  featuresLead: 'Siffror i realtid, apparna bakom dem och en varning innan det gör ont.',
  features: [
    {
      title: 'Minnestryck i realtid',
      text: 'Använt, komprimerat och växlat minne, med samma gröna, gula och röda nivåer som Aktivitetskontroll.',
    },
    {
      title: 'Appar som använder mest RAM',
      text: 'Se vilka appar och hjälpprogram som använder mest minne just nu, färdigsorterade.',
    },
    {
      title: 'Notis vid lite minne',
      text: 'En kort notis när minnet börjar ta slut, så att du kan stänga något innan din Mac stannar upp.',
    },
    {
      title: 'Widget i menyraden',
      text: 'Minne, processor, batteri och nätverk ett klick bort, och minne i procent bredvid symbolen om du vill.',
    },
    {
      title: 'Avsluta tunga appar med ett klick',
      text: 'Avsluta appen som använder mest minne direkt från panelen i menyraden.',
      pro: true,
    },
    {
      title: 'Ledigt diskutrymme för växling',
      text: 'macOS behöver ledigt diskutrymme för att växla minne. Rensa skräp, dubbletter och stora filer så att det alltid finns plats.',
    },
  ],
  stepsTitle: 'Frigör minne på din Mac i tre steg',
  steps: [
    {
      title: 'Titta',
      text: 'Öppna övervakningen eller klicka på symbolen i menyraden för att se minnestrycket och apparna som använder mest.',
    },
    {
      title: 'Avsluta',
      text: 'Stäng appen eller webbläsarflikarna som tar mest minne. Har du osparat arbete får du en fråga först.',
    },
    {
      title: 'Gör plats',
      text: 'Om växlingen är hög och disken nästan full rensar du utrymme så att macOS kan växla utan att bli långsamt.',
    },
  ],
  compareTitle: 'MacDiskCleaner jämfört med andra Mac-rensare för minne',
  compareLead: 'En ärlig titt på apparna som jämförs oftast.',
  rows: [
    {
      label: 'Pris',
      values: ['Gratisversion + Pro för $12.99 en gång', 'Prenumeration (från ca $39.95/år)', 'Gratis', '$9.99 en gång'],
    },
    { label: 'Minnestryck i realtid', values: [true, true, false, false] },
    { label: 'Appar som använder mest minne', values: [true, true, false, false] },
    { label: 'Notiser vid lite minne', values: [true, true, false, false] },
    { label: 'Frigör diskutrymme för växling', values: [true, true, 'Delvis', true] },
    { label: 'Ingen prenumeration', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Finns det en gratis minnesrensare för Mac?',
      a: 'Ja. MacDiskCleaner är gratis att hämta: minnesövervakningen i realtid, widgeten i menyraden och notiserna vid lite minne är gratis. Pro, $12.99 en gång, lägger till att avsluta tunga appar från menyraden, full historik och obegränsad rensning.',
    },
    {
      q: 'Hur frigör jag RAM på min Mac?',
      a: 'Avsluta apparna som använder mest minne (ofta en webbläsare med många flikar), starta om appar som varit öppna i flera dagar och ta bort startobjekt du inte behöver. Är minnestrycket högt varje dag kan din Mac helt enkelt behöva mer RAM för det du gör.',
    },
    {
      q: 'Fungerar RAM-rensare för Mac?',
      a: 'Inte som de lovar. Att ”tömma” RAM tar bort cache som macOS fyller igen inom några minuter och kan göra datorn långsammare en stund. Det som hjälper är att se vilken app som orsakar trycket och avsluta den.',
    },
    {
      q: 'Varför säger min Mac att det finns lite ledigt minne?',
      a: 'macOS håller RAM fullt av cachelagrade filer med flit, eftersom oanvänt minne är bortkastat. Titta på minnestrycket i stället: grönt är bra, gult betyder att det jobbar hårt och rött att apparna behöver mer än som finns.',
    },
    {
      q: 'Kan lite diskutrymme göra min Mac långsam?',
      a: 'Ja. När minnet tar slut växlar macOS till startskivan. Med lite ledigt utrymme blir allt långsamt. Håll minst 10–15 % av disken ledig.',
    },
    {
      q: 'Är det säkert att hämta MacDiskCleaner?',
      a: 'Ja. Den är signerad och notariserad av Apple, arbetar bara på din Mac och flyttar allt den rensar till papperskorgen så att du kan lägga tillbaka det.',
    },
    {
      q: 'Vilken är den bästa minnesrensaren för MacBook?',
      a: 'En som visar minnestrycket och apparna som använder mest minne, i stället för att tömma RAM. MacDiskCleaner gör det gratis i en widget i menyraden och varnar när minnet tar slut. Pro, $12.99 en gång, lägger till att avsluta tunga appar från menyraden och en längre historik.',
    },
    {
      q: 'Behöver en MacBook Air med 8 GB en minnesrensare?',
      a: 'Den har nytta av en minnesövervakning. Med 8 GB kan en webbläsare och några chattappar fylla minnet, så att se minnestrycket och den tyngsta appen hjälper dig välja vad du ska stänga innan datorn blir långsam.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Rensa minne på MacBook: guide steg för steg' },
    { href: '/mac-storage-cleaner', label: 'Rensa Mac-lagring' },
    { href: '/mac-system-monitor', label: 'Systemövervakning för Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Så frigör du minne på Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Minnestryck på Mac förklarat' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'De bästa gratis minnesrensarna för Mac' },
    { href: '/blog/run-out-of-application-memory-mac', label: '”Systemet har slut på programminne”' },
    { href: '/blog/speed-up-mac', label: 'Så gör du en långsam Mac snabbare' },
  ],
  ctaTitle: 'Se vad som verkligen använder din Macs minne',
  ctaText: 'Hämta gratis, klicka på symbolen i menyraden och hitta appen som gör dig långsam. Inget konto behövs.',
  stats: [
    { value: 'Gratis', label: 'minnesövervakning och notiser' },
    { value: 'Realtid', label: 'minnestryck, som i Aktivitetskontroll' },
    { value: '$12.99', label: 'Pro en gång, ingen prenumeration' },
    { value: 'M1+ och Intel', label: 'macOS 12 eller senare' },
  ],
  highlights: {
    title: 'Vad som använder minne på en MacBook',
    lead: 'Vanliga mängder vi ser. Övervakningen visar de verkliga siffrorna på din Mac, i realtid.',
    items: [
      {
        title: 'Webbläsarflikar',
        size: 'Ofta 2–8 GB',
        text: 'Varje flik fungerar som en liten app. Video, webbappar och dussintals öppna flikar blir snabbt mycket.',
      },
      {
        title: 'Chatt- och mötesappar',
        size: 'Ofta 0.5–2 GB var',
        text: 'Slack, Teams, Discord och Zoom är öppna hela dagen och växer med tiden.',
      },
      {
        title: 'Foto-, video- och designappar',
        size: 'Ofta 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut och Premiere använder så mycket minne de kan få.',
      },
      {
        title: 'Utvecklarverktyg',
        size: 'Ofta 4–20 GB',
        text: 'Xcode, simulatorer, Docker och lokala AI-modeller hör till de största minnesanvändarna.',
      },
      {
        title: 'Hjälpprogram i bakgrunden',
        size: 'Ofta 0.5–3 GB',
        text: 'Uppdaterare, synkverktyg och startobjekt som startar med datorn och aldrig avslutas.',
      },
      {
        title: 'En app som bara växer',
        size: 'Varierar',
        text: 'En app som varit öppen i flera dagar och använder allt mer minne. En omstart av appen brukar lösa det.',
      },
    ],
  },
  guide: {
    title: 'Guide till att rensa minne på MacBook: frigör RAM på rätt sätt',
    lead: 'Att rensa minne på en MacBook handlar inte om att höja en siffra för ”ledigt RAM”. Det handlar om att hitta appen som orsakar minnestrycket och ge macOS utrymme att arbeta.',
    sections: [
      {
        h: 'Varför minnet tar slut på en MacBook',
        p: [
          'MacBook-datorer med Apple silicon har delat minne: samma RAM används av apparna och grafiken. Många modeller av MacBook Air och MacBook Pro har 8 GB, och nyare börjar på 16 GB. Webbläsare, chattappar och kreativa verktyg kan använda det mesta på egen hand.',
          'Du kan inte lägga till RAM i efterhand, så att hålla koll på vad som använder det är det praktiska sättet att hålla en MacBook snabb.',
        ],
      },
      {
        h: 'Titta på minnestrycket, inte ledigt minne',
        p: [
          'macOS fyller ledigt RAM med cache med flit, så ”nästan inget ledigt minne” är normalt. Minnestrycket berättar sanningen: grönt betyder bra, gult att macOS komprimerar minnet och rött att apparna behöver mer än som finns och att datorn växlar till disken.',
        ],
      },
      {
        h: 'Vad en bra minnesrensare för MacBook gör',
        p: ['Den ska förklara minnet, inte dölja det:'],
        list: [
          'Visar minnestryck, växling och komprimerat minne i realtid',
          'Listar apparna som använder mest minne just nu',
          'Varnar när minnet börjar ta slut',
          'Låter dig avsluta en tung app säkert och ber dig spara först',
          'Lovar aldrig att ”öka farten” genom att tömma RAM',
        ],
        after: [
          'Appar som tömmer RAM kastar bara bort cache som macOS läser in igen strax efteråt. MacDiskCleaner visar orsaken och låter dig bestämma vad som ska avslutas.',
        ],
      },
      {
        h: 'Frigör RAM på en MacBook utan någon app',
        p: ['De här stegen fungerar på alla Mac-datorer:'],
        list: [
          'Avsluta appar du inte använder, med den största i Aktivitetskontroll först',
          'Stäng webbläsarflikar du inte behöver, särskilt video och webbappar',
          'Starta om appar som varit öppna i flera dagar',
          'Ta bort startobjekt du inte behöver i Systeminställningar → Allmänt → Startobjekt',
          'Starta om datorn då och då för att rensa allt',
        ],
      },
      {
        h: 'Minne och lagring hör ihop',
        p: [
          'När minnet tar slut växlar macOS till startskivan. Är disken nästan full går växlingen långsamt och hela datorn hackar. Håll minst 10–15 % av disken ledig. MacDiskCleaners lagringsrensning hittar cache, dubbletter och stora filer för att göra plats.',
        ],
      },
      {
        h: 'När en MacBook helt enkelt behöver mer minne',
        p: [
          'Är minnestrycket gult eller rött varje dag med bara dina vanliga appar öppna har datorn för lite RAM för ditt arbete. Att stänga appar hjälper ett tag, men för tungt arbete med video, design eller utveckling är en MacBook med 16 GB eller mer den varaktiga lösningen.',
        ],
      },
    ],
    ctaTitle: 'Se vilken app som gör din MacBook långsam',
    ctaText: 'Gratis hämtning. Minnesövervakningen, widgeten i menyraden och notisen vid lite minne är gratis.',
  },
}
