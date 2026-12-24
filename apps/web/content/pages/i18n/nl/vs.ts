import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner of CleanMyMac (2026): eenmalig $12.99 of een abonnement',
  metaDescription: 'MacDiskCleaner en CleanMyMac vergeleken, met OnyX ter referentie: abonnement of eenmalige prijs, gratis versies, functies, malwaretools en veiligheid.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner vergeleken met CleanMyMac',
  lead: 'Twee populaire Mac-cleaners met heel verschillende prijsmodellen: een jaarabonnement tegenover eenmalig $12.99, met het gratis OnyX ter referentie. Een eerlijke vergelijking, zodat je de juiste kiest.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Prijs',
      values: [
        'Gratis versie + Pro voor eenmalig $12.99',
        'Abonnement (vanaf ongeveer $39.95 per jaar) of een duurdere eenmalige licentie',
        'Gratis',
      ],
    },
    {
      label: 'Gratis optie',
      values: [
        'Voor altijd gratis: volledige scan + 2 GB opschonen',
        '7 dagen proberen, daarna betaald',
        'Volledig gratis',
      ],
    },
    { label: 'Rommel en cache opruimen', values: [true, true, true] },
    { label: 'Dubbele bestanden vinden', values: [true, true, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, true, false] },
    { label: 'Apps verwijderen (inclusief resten)', values: ['Pro', true, false] },
    { label: 'Opschonen voor developers (Xcode, node_modules…)', values: [true, 'Gedeeltelijk', false] },
    { label: 'Scannen op malware', values: [false, true, false] },
    { label: 'Geavanceerde onderhoudsscripts voor het systeem', values: [false, 'Een aantal', true] },
    { label: 'Begeleide, beginnersvriendelijke interface', values: [true, true, false] },
    { label: 'Verplaatst bestanden eerst naar de prullenmand', values: [true, true, 'Afhankelijk van de taak'] },
  ],
  tableNote: 'Prijzen van andere aanbieders zijn globale adviesprijzen en verschillen per regio en actie. Kijk op hun eigen site voor de actuele prijs.',
  differencesTitle: 'De belangrijkste verschillen',
  differences: [
    {
      title: 'Prijsmodel',
      text: 'CleanMyMac wordt vooral als jaarabonnement verkocht; de eenmalige licentie geldt alleen voor de huidige hoofdversie. OnyX is gratis. MacDiskCleaner heeft een gratis versie die nooit verloopt en één Pro-upgrade van $12.99 met levenslange updates.',
    },
    {
      title: 'Bereik',
      text: 'CleanMyMac is het breedste pakket: opschonen plus malwarescan, prestatietools en een app-updater. MacDiskCleaner richt zich op opslag: rommel, dubbele bestanden, grote en oude bestanden, developercaches, apps verwijderen en privacy. OnyX is een gereedschapskist voor onderhoud, voor ervaren gebruikers.',
    },
    {
      title: 'Gebruiksgemak',
      text: 'CleanMyMac en MacDiskCleaner begeleiden je en laten zien wat elk onderdeel is voordat het weggaat. OnyX geeft toegang tot krachtige systeemtaken met weinig uitleg, en past dus bij mensen die al weten wat ze doen.',
    },
  ],
  verdictTitle: 'Welke moet je kiezen?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'De beste keuze als je een gerichte opslagcleaner zonder abonnement wilt: een gratis versie waar je echt iets aan hebt, daarna eenmalig $12.99.',
    },
    {
      name: 'CleanMyMac',
      text: 'De beste keuze als je de meest uitgebreide functies wilt, inclusief malwarescan, en een jaarbedrag geen probleem vindt.',
    },
    {
      name: 'OnyX',
      text: 'De beste keuze voor technische gebruikers die gratis, handmatige onderhoudstools willen en geen dubbele of grote bestanden hoeven te zoeken.',
    },
  ],
  faq: [
    {
      q: 'Is CleanMyMac beter dan OnyX?',
      a: 'Ze doen verschillende dingen. CleanMyMac is een begeleide, betaalde alles-in-één-cleaner met malwarescan; OnyX is een gratis onderhoudsprogramma voor gevorderde gebruikers. Wil je vooral schijfruimte terug, dan regelt een gerichte cleaner als MacDiskCleaner dat voor eenmalig $12.99.',
    },
    {
      q: 'Is er een gratis alternatief voor CleanMyMac?',
      a: 'Ja. OnyX is helemaal gratis maar technisch. MacDiskCleaner heeft een gratis versie zonder tijdslimiet: scan alles en schoon tot 2 GB op, en betaal eenmalig $12.99 als je meer nodig hebt.',
    },
    {
      q: 'Is CleanMyMac een abonnement?',
      a: 'Meestal wel. MacPaw verkoopt CleanMyMac als jaarabonnement en biedt ook een eenmalige licentie met alleen updates voor de huidige hoofdversie.',
    },
    {
      q: 'Kan ik MacDiskCleaner en OnyX samen gebruiken?',
      a: 'Ja. Je kunt OnyX gebruiken voor af en toe een onderhoudsscript en MacDiskCleaner om de bestanden die echt ruimte innemen te vinden en veilig te verwijderen.',
    },
  ],
  ctaTitle: 'Probeer MacDiskCleaner voordat je beslist',
  ctaText: 'Gratis download, geen account. Zie precies wat het op je Mac vindt.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner en OnyX in detail' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vergeleken met DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De beste gratis Mac-cleaners' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner of DaisyDisk (2026): schijfkaart of begeleid opschonen',
  metaDescription: 'DaisyDisk ($9.99) tekent een kaart van je schijf en je verwijdert zelf; MacDiskCleaner vindt rommel, dubbele en grote bestanden voor je, met een gratis versie.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner vergeleken met DaisyDisk',
  lead: 'DaisyDisk tekent een mooie kaart van je schijf, en jij beslist wat er weg kan. MacDiskCleaner gaat zelf op zoek naar rommel, dubbele bestanden en grote bestanden, en heeft een echt gratis versie.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Prijs', values: ['Gratis versie + Pro voor eenmalig $12.99', 'Eenmalig $9.99'] },
    {
      label: 'Gratis optie',
      values: ['Alles scannen + tot 2 GB opschonen', 'Proefversie scant, maar kan niet verwijderen'],
    },
    { label: 'Interactieve visuele schijfkaart', values: [false, true] },
    { label: 'Mappen bekijken op grootte', values: ['Space Lens', true] },
    { label: 'Rommel en cache opruimen', values: [true, false] },
    { label: 'Dubbele bestanden vinden', values: [true, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, 'Handmatig via de kaart'] },
    { label: 'Apps verwijderen (inclusief resten)', values: ['Pro', false] },
    { label: 'Opschonen voor developers (Xcode, node_modules…)', values: [true, false] },
    { label: 'Bestanden bekijken vóór verwijdering', values: [true, true] },
  ],
  tableNote: 'Prijs van DaisyDisk volgens de site van de ontwikkelaar; één licentie geldt voor maximaal vijf eigen Macs.',
  differencesTitle: 'De belangrijkste verschillen',
  differences: [
    {
      title: 'Verkennen of vinden',
      text: 'DaisyDisk is de beste manier om te zien waar je ruimte is gebleven: op de ringkaart kun je elke map induiken. MacDiskCleaner zoekt juist naar bepaalde soorten verspilling (dubbele bestanden, caches, oude downloads, developerdata) en zet ze voor je op een rij.',
    },
    {
      title: 'Opschonen',
      text: 'In DaisyDisk verzamel je onderdelen en verwijder je ze zelf. MacDiskCleaner stelt voor wat veilig is, geeft alles met risico het label “Review first” (eerst bekijken) en verplaatst alles naar de prullenmand.',
    },
    {
      title: 'Gratis gebruik',
      text: 'De proefversie van DaisyDisk scant wel maar verwijdert niet. De gratis versie van MacDiskCleaner scant alles en schoont in totaal tot 2 GB op, zonder tijdslimiet.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk en MacDiskCleaner in de praktijk',
    sections: [
      {
        h: 'Zo werkt DaisyDisk',
        p: [
          'Je kiest een schijf, DaisyDisk scant die en tekent een ringkaart. Elke ring is een mapniveau en de grootte van elk segment laat zien hoeveel ruimte het inneemt, dus één veel te grote map valt meteen op. Je klikt om dieper te gaan, sleept wat weg mag naar de verzamelplek onderin en verwijdert alles als je klaar bent.',
          'Het is een uitstekende manier om te verkennen. Maar de beslissingen zijn helemaal aan jou: DaisyDisk toont dat een map 40 GB is, niet of de inhoud veilig weg kan.',
        ],
      },
      {
        h: 'Zo werkt MacDiskCleaner',
        p: [
          'MacDiskCleaner gaat uit van de soorten verspilling die een Mac meestal vullen en zoekt daar direct naar. Dubbele bestanden worden op inhoud vergeleken, dus ook hernoemde kopieën worden gevonden. Grote en oude bestanden, vergeten downloads, rommel en caches, en developerdata zoals DerivedData van Xcode, simulators en node_modules hebben elk hun eigen lijst met grootte en locatie.',
          'Wat je verwijdert gaat eerst naar de prullenmand en kun je terughalen via “Recently Deleted” (recent verwijderd). Wil je map voor map kijken, dan toont Space Lens mappen op grootte, al is het geen ringkaart.',
        ],
      },
      {
        h: 'Waar ze allebei tekortschieten',
        p: [
          "DaisyDisk kan niet vertellen welke twee foto's identiek zijn of welke caches vanzelf terugkomen, dus je moet weten waar je naar kijkt. MacDiskCleaner heeft niet de visuele kaart van DaisyDisk, en de gratis versie stopt na in totaal 2 GB opschonen; scannen blijft gratis.",
        ],
      },
      {
        h: 'En Systeemgegevens?',
        p: [
          'Beide apps tonen een grote hoeveelheid Systeemgegevens of ‘verborgen’ ruimte die je niet zomaar kunt openen. Meestal zijn dat caches, logs, lokale snapshots van Time Machine en ondersteunende bestanden van apps. Gebruik geen van beide om blind systeemmappen te verwijderen; onze gids over Systeemgegevens legt uit wat veilig weg kan en hoe.',
        ],
      },
    ],
  },
  verdictTitle: 'Welke moet je kiezen?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'De beste keuze als je wilt dat de app de verspilling voor je vindt (dubbele bestanden, rommel, developercaches) en veilig verwijdert.',
    },
    {
      name: 'DaisyDisk',
      text: 'De beste keuze als je je schijf graag visueel verkent en alles liever zelf beslist.',
    },
  ],
  faq: [
    {
      q: 'Wat doet DaisyDisk anders?',
      a: 'De kracht van DaisyDisk is de interactieve ringkaart van je schijf: je verkent mappen visueel en verwijdert met de hand. Het zoekt niet automatisch naar dubbele bestanden, rommel of resten van apps.',
    },
    {
      q: 'Kan ik ze allebei gebruiken?',
      a: 'Zeker. Je kunt je opslag verkennen met DaisyDisk en MacDiskCleaner gebruiken om dubbele bestanden en rommel automatisch te vinden en veilig via de prullenmand te verwijderen.',
    },
    {
      q: 'Heeft MacDiskCleaner een visueel overzicht?',
      a: 'Ja: de weergave Storage (opslag) toont het gebruik per categorie en Space Lens toont mappen op grootte, zodat je dieper kunt kijken. Het is geen ringkaart zoals die van DaisyDisk.',
    },
    {
      q: 'Is DaisyDisk gratis?',
      a: 'DaisyDisk heeft een gratis proefversie die je schijf scant, maar voor het verwijderen van bestanden heb je de licentie van $9.99 nodig.',
    },
    {
      q: 'Vindt DaisyDisk dubbele bestanden?',
      a: 'Nee. DaisyDisk toont hoeveel ruimte mappen en bestanden innemen, maar vergelijkt de inhoud niet. MacDiskCleaner vergelijkt bestanden op inhoud en vindt dus ook kopieën met een andere naam.',
    },
    {
      q: 'Is DaisyDisk of MacDiskCleaner beter?',
      a: 'Dat hangt af van hoe je graag werkt. Wil je je schijf visueel verkennen en alles zelf beslissen, dan is DaisyDisk prima. Wil je dat de app dubbele bestanden, rommel, oude downloads en developerdata voor je vindt, dan past MacDiskCleaner beter, en je kunt het gratis proberen.',
    },
  ],
  ctaTitle: 'Laat MacDiskCleaner de verspilling voor je vinden',
  ctaText: 'Gratis download: dubbele bestanden, rommel en grote bestanden in één scan.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Grote bestanden vinden op een Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'De beste apps om Mac-opslag op te schonen' },
    { href: '/clear-system-data-mac', label: 'Systeemgegevens wissen op een Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner of OnyX (2026): welke gratis Mac-cleaner past bij jou?',
  metaDescription: 'OnyX of MacDiskCleaner: gratis onderhoudstools voor gevorderden, of een begeleide cleaner die dubbele en grote bestanden vindt, met een gratis versie.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner vergeleken met OnyX',
  lead: 'OnyX is een gratis, krachtig onderhoudsprogramma voor technische gebruikers. MacDiskCleaner begeleidt je, is beginnersvriendelijk en vindt de dubbele en grote bestanden waar OnyX niet naar zoekt.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Prijs', values: ['Gratis versie + Pro voor eenmalig $12.99', 'Gratis'] },
    { label: 'Rommel en cache opruimen', values: [true, true] },
    { label: 'Dubbele bestanden vinden', values: [true, false] },
    { label: 'Grote en oude bestanden vinden', values: [true, false] },
    { label: 'Mappen bekijken op grootte', values: ['Space Lens', false] },
    { label: 'Apps verwijderen (inclusief resten)', values: ['Pro', false] },
    { label: 'Opschonen voor developers (Xcode, node_modules…)', values: [true, false] },
    { label: 'Beheer van opstartonderdelen', values: ['Pro', false] },
    { label: 'Onderhoudsscripts, Spotlight/Launch Services opnieuw opbouwen', values: [false, true] },
    { label: 'Verborgen macOS-instellingen', values: [false, true] },
    { label: 'Eén app voor alle recente macOS-versies', values: [true, 'Aparte versie per macOS'] },
    { label: 'Toont eerst wat er wordt verwijderd', values: [true, 'Gedeeltelijk'] },
  ],
  tableNote: 'OnyX wordt ontwikkeld door Titanium Software, met een aparte versie voor elke grote macOS-release.',
  differencesTitle: 'De belangrijkste verschillen',
  differences: [
    {
      title: 'Doel',
      text: 'OnyX is een gereedschapskist voor onderhoud: het voert scripts uit, bouwt databases en indexen opnieuw op, wist caches en geeft toegang tot verborgen instellingen. MacDiskCleaner is gemaakt om de vraag “wat gebruikt mijn ruimte?” te beantwoorden en dat veilig te verwijderen.',
    },
    {
      title: 'Ruimte vinden',
      text: 'MacDiskCleaner zoekt dubbele bestanden, grote en oude bestanden, oude downloads, developercaches en resten van apps, telkens met de grootte. OnyX zoekt geen dubbele of grote bestanden.',
    },
    {
      title: 'Voor wie het geschikt is',
      text: 'OnyX gaat ervan uit dat je weet wat elke taak doet. MacDiskCleaner legt elk onderdeel uit, geeft alles met risico het label “Review first” (eerst bekijken) en verplaatst alles naar de prullenmand.',
    },
  ],
  deepDive: {
    title: 'OnyX en MacDiskCleaner in de praktijk',
    sections: [
      {
        h: 'Waar OnyX goed in is',
        p: [
          'OnyX blinkt uit als macOS zelf raar doet. Vindt Spotlight geen bestanden meer, dan kun je de index opnieuw opbouwen. Toont het menu ‘Open met’ dubbele apps, dan kun je de Launch Services-database opnieuw opbouwen. Het kan ook macOS-onderhoudstaken uitvoeren, systeem- en gebruikerscaches wissen en verborgen instellingen van Finder, Dock en schermafbeeldingen wijzigen die geen schakelaar in Systeeminstellingen hebben.',
          'OnyX wordt steeds voor één macOS-versie gemaakt, dus download de versie die bij je systeem past. Bij de eerste start biedt het aan de structuur van je opstartschijf te controleren, en sommige taken vragen om je beheerderswachtwoord of een herstart.',
        ],
      },
      {
        h: 'Waar MacDiskCleaner goed in is',
        p: [
          'MacDiskCleaner beantwoordt een andere vraag: wat vult mijn schijf en wat kan veilig weg? Eén scan toont het gebruik per categorie, en Space Lens toont mappen op grootte. Aparte weergaven vinden dubbele bestanden (vergeleken op inhoud, niet alleen op naam), grote en oude bestanden, vergeten downloads, rommel en caches, en developerdata zoals DerivedData van Xcode, simulators en node_modules-mappen.',
          'Elk onderdeel toont zijn grootte en locatie voordat je het verwijdert, en verwijderde bestanden gaan eerst naar de prullenmand. Bedenk je je, dan haal je ze terug via “Recently Deleted” (recent verwijderd).',
        ],
      },
      {
        h: 'Over het wissen van caches',
        p: [
          "Beide apps kunnen caches wissen, maar caches worden opnieuw opgebouwd terwijl je je Mac gebruikt. Wissen maakt tijdelijk ruimte vrij en kan apps de eerste keer daarna iets trager laten starten. Op de meeste Macs valt elders meer te winnen: dubbele foto's en video's, oude installatiebestanden en schijfkopieën, grote downloads en builddata. Daar richt MacDiskCleaner zich het meest op.",
        ],
      },
      {
        h: 'Kun je ze allebei gebruiken?',
        p: [
          'Ja, ze zitten elkaar niet in de weg. Een goede routine is MacDiskCleaner gebruiken als je opslag vol raakt, en OnyX bewaren voor af en toe onderhoud als er iets in macOS niet meer goed werkt. Wis alleen niet in beide apps tegelijk caches.',
        ],
      },
    ],
  },
  verdictTitle: 'Welke moet je kiezen?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'De beste keuze als je veilig schijfruimte terug wilt, met een begeleide scan en een gratis versie die nooit verloopt.',
    },
    {
      name: 'OnyX',
      text: 'De beste keuze als je gratis, handmatig systeemonderhoud en aanpassingen wilt en technische opties geen probleem vindt.',
    },
  ],
  faq: [
    {
      q: 'Is OnyX veilig?',
      a: 'OnyX is een bekend gratis programma dat al jaren bestaat. Het is veilig als je het gebruikt zoals bedoeld, maar het gaat ervan uit dat je elke taak begrijpt: er is geen begeleid scherm dat zegt ‘dit kan veilig weg’.',
    },
    {
      q: 'Vindt OnyX dubbele of grote bestanden?',
      a: 'Nee. OnyX richt zich op onderhoud, caches wissen en instellingen. Voor dubbele en grote bestanden heb je een apart programma nodig, zoals MacDiskCleaner.',
    },
    {
      q: 'Is OnyX gratis?',
      a: 'Ja, OnyX is gratis. Download het alleen bij de ontwikkelaar, Titanium Software, en kies de versie die bij jouw macOS past.',
    },
    {
      q: 'Waarom betalen voor MacDiskCleaner Pro als OnyX gratis is?',
      a: 'Misschien hoeft dat niet: met de gratis versie scan je alles en schoon je tot 2 GB op. Pro (eenmalig $12.99) haalt de limiet weg en voegt begeleid apps verwijderen, privacy opschonen, opstartbeheer en geplande scans toe.',
    },
    {
      q: 'Werkt OnyX op de nieuwste macOS?',
      a: 'OnyX brengt voor elke grote macOS-versie een aparte versie uit, en die kan enige tijd na een nieuwe macOS verschijnen. Kijk op de site van de ontwikkelaar welke bij je Mac past. MacDiskCleaner is één app voor macOS 12 Monterey en nieuwer.',
    },
    {
      q: 'Kan ik OnyX en MacDiskCleaner op dezelfde Mac gebruiken?',
      a: 'Ja, ze zitten elkaar niet in de weg: gebruik MacDiskCleaner om te vinden en verwijderen wat ruimte inneemt, en OnyX voor af en toe systeemonderhoud. Wis niet in beide tegelijk caches.',
    },
  ],
  ctaTitle: 'Zie wat OnyX je niet kan laten zien',
  ctaText: 'Gratis download: vind dubbele bestanden, grote bestanden en resten in één scan.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'De beste gratis Mac-cleaners' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Rommel opruimen op een Mac' },
  ],
}
