import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Kako izbrisati Podatke sustava na Macu (sigurno, 2026.)',
  metaDescription: 'Što su zapravo „Podaci sustava” na Macu i kako ih sigurno smanjiti: snimke stanja, predmemorije, zapisnici, sigurnosne kopije iPhonea, Xcode, s naredbama.',
  breadcrumb: 'Brisanje Podataka sustava',
  h1: 'Očistite „Podatke sustava” na Macu',
  h1Accent: 'na siguran način.',
  lead: 'Podaci sustava često su najveći i najmanje objašnjen dio pohrane na Macu. Evo što je zapravo unutra i kako ih smanjiti, a da ništa ne pokvarite.',
  quickTitle: 'Kratak odgovor',
  quick: '„Podatke sustava” ne možete izbrisati kao jednu stavku, ali ih možete smanjiti: uklonite stare lokalne snimke stanja Time Machinea, očistite predmemorije i zapisnike aplikacija u ~/Library, izbrišite stare sigurnosne kopije iPhonea i iPada, očistite Xcode i druge razvojne podatke i ponovno pokrenite Mac da nestanu privremene swap datoteke. Rezultat provjerite u Postavke sustava → Općenito → Pohrana.',
  insideTitle: 'Što Podaci sustava obično sadrže',
  inside: [
    { name: 'Lokalne snimke stanja Time Machinea', where: 'Njima upravlja macOS; popis daje tmutil' },
    { name: 'Predmemorije aplikacija', where: '~/Library/Caches' },
    { name: 'Zapisnici i dijagnostička izvješća', where: '~/Library/Logs' },
    { name: 'Sigurnosne kopije iPhonea i iPada', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulatori i drugi razvojni podaci', where: '~/Library/Developer' },
    { name: 'Ostaci izbrisanih aplikacija', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Swap i privremene datoteke', where: 'macOS ih stvara dok radi; nestaju pri ponovnom pokretanju' },
  ],
  manualTitle: 'Korak po korak: ručno smanjite Podatke sustava',
  manualLead: 'Idite odozgo prema dolje; prvi koraci obično oslobode najviše prostora. Zatvorite aplikacije prije čišćenja njihove predmemorije.',
  manual: [
    {
      title: '1. Pogledajte što macOS prijavljuje',
      text: 'Otvorite Postavke sustava → Općenito → Pohrana i pričekajte da traka završi izračun. Zabilježite veličinu Podataka sustava kako biste mogli usporediti rezultat.',
    },
    {
      title: '2. Uklonite stare lokalne snimke stanja Time Machinea',
      text: 'Ako koristite Time Machine, macOS čuva lokalne snimke stanja na disku i ubraja ih u Podatke sustava. Ispišite ih, a zatim izbrišite one koje vam ne trebaju prema datumu iz naziva (macOS ih i sam uklanja kad ponestane prostora).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Očistite predmemorije aplikacija',
      text: 'U Finderu odaberite Idi → Idi na mapu…, upišite ~/Library/Caches i premjestite u Smeće mape aplikacija koje puno koristite (preglednici, Spotify, Slack, Adobe…). Aplikacije će ponovno stvoriti što im treba.',
    },
    {
      title: '4. Izbrišite stare zapisnike',
      text: 'Otvorite ~/Library/Logs i uklonite stare mape zapisnika i DiagnosticReports. Korisni su samo pri rješavanju problema.',
    },
    {
      title: '5. Izbrišite stare sigurnosne kopije iPhonea i iPada',
      text: 'Spojite iPhone ili iPad, odaberite ga u rubnom stupcu Findera, kliknite na upravljanje sigurnosnim kopijama i izbrišite one koje vam ne trebaju. Bez uređaja otvorite ~/Library/Application Support/MobileSync/Backup i premjestite stare mape u Smeće. Jedna potpuna kopija može imati desetke gigabajta.',
    },
    {
      title: '6. Očistite podatke Xcodea i simulatora (programeri)',
      text: 'DerivedData i stare simulatore možete sigurno ukloniti; Xcode ponovno stvara što mu treba.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Uklonite ostatke izbrisanih aplikacija',
      text: 'U ~/Library/Application Support i ~/Library/Containers potražite mape s nazivima aplikacija koje više nemate i premjestite ih u Smeće.',
    },
    {
      title: '8. Ispraznite Smeće i ponovno pokrenite Mac',
      text: 'Ništa se ne oslobađa dok ne ispraznite Smeće. Ponovno pokretanje zatim uklanja swap i privremene datoteke. Opet provjerite Pohranu; broj se može ažurirati tek nakon nekoliko minuta.',
    },
  ],
  avoidTitle: 'Ovo nemojte brisati',
  avoid: [
    'Ništa u mapama /System, /Library/Apple i /private; macOS ih štiti s razlogom.',
    'Privjesak ključeva (~/Library/Keychains) i postavke (~/Library/Preferences).',
    'Spremnike aplikacija koje još koristite; u njima su njihovi dokumenti i postavke.',
  ],
  fastTitle: 'Brži način: neka MacDiskCleaner pretraži',
  fast: [
    {
      title: 'Vidite što je stvarno unutra',
      text: 'Jedno skeniranje prikazuje predmemorije, zapisnike, razvojne podatke i ostatke aplikacija od kojih se sastoje Podaci sustava, s veličinama.',
    },
    {
      title: 'Odaberite što odlazi',
      text: 'Sigurne stavke su označene; sve što vrijedi još jednom pogledati nosi oznaku Review first (Najprije provjerite) i nije odabrano.',
    },
    {
      title: 'Čistite sigurno',
      text: 'Sve najprije ide u Smeće, a zaštićene sistemske putanje su blokirane, pa se ništa važno ne može izgubiti.',
    },
  ],
  guideLink: 'Zašto su Podaci sustava tako veliki (100 GB i više)? Pročitajte cijelo objašnjenje',
  faq: [
    {
      q: 'Što su zapravo „Podaci sustava” na Macu?',
      a: 'To je zbirna kategorija u Pohrani za sve što ne pripada pod Aplikacije, Dokumente, Fotografije, iCloud Drive ili drugu imenovanu kategoriju: predmemorije, zapisnici, lokalne snimke stanja Time Machinea, sigurnosne kopije uređaja, razvojni podaci, datoteke podrške i privremene datoteke.',
    },
    {
      q: 'Mogu li izbrisati Podatke sustava na Macu?',
      a: 'Ne kao jednu stavku, ali ih možete sigurno smanjiti uklanjanjem onoga od čega se sastoje: starih snimki stanja, predmemorija, zapisnika, sigurnosnih kopija uređaja, razvojnih podataka i ostataka aplikacija. Nikad ne brišite datoteke u mapi /System ni privjesak ključeva.',
    },
    {
      q: 'Zašto Podaci sustava zauzimaju više od 100 GB?',
      a: 'Obično su krivi jedan ili dva uzroka: snimke stanja Time Machinea koje nisu uklonjene, više starih sigurnosnih kopija iPhonea i iPada ili podaci Xcodea i simulatora. Najprije provjerite to troje.',
    },
    {
      q: 'Smanjuje li ponovno pokretanje Podatke sustava?',
      a: 'Da, malo: uklanja swap datoteke i dio privremenih datoteka i daje macOS-u priliku da ukloni nepotrebne snimke stanja. Ne uklanja predmemorije, sigurnosne kopije ni razvojne podatke.',
    },
    {
      q: 'Je li sigurno izbrisati ~/Library/Caches?',
      a: 'Čišćenje mapa predmemorije pojedinih aplikacija je sigurno; ponovno se stvaraju, iako aplikacija prvi put može biti sporija. Najprije zatvorite aplikaciju i premjestite mape u Smeće umjesto trajnog brisanja.',
    },
    {
      q: 'Zašto Podaci sustava ponovno rastu?',
      a: 'Predmemorije, zapisnici i snimke stanja gomilaju se dok koristite Mac. To je normalno; čišćenje svakih mjesec ili dva drži ih pod kontrolom, a MacDiskCleaner Pro može skenirati prema rasporedu.',
    },
  ],
  ctaTitle: 'Pogledajte što je stvarno u Podacima sustava',
}
