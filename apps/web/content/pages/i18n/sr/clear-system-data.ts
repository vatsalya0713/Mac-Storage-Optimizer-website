import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Kako obrisati System Data na Macu (bezbedno, 2026.)',
  metaDescription: 'Šta je zapravo System Data (sistemski podaci) na Macu i kako da ga bezbedno smanjite: snimci stanja, keš, logovi, rezervne kopije iPhonea, Xcode, s komandama.',
  breadcrumb: 'Brisanje System Data',
  h1: 'Očistite System Data na Macu',
  h1Accent: 'na bezbedan način.',
  lead: 'System Data (sistemski podaci) često je najveći i najmanje objašnjen deo prostora na Macu. Evo šta je zapravo unutra i kako da ga smanjite, a da ništa ne pokvarite.',
  quickTitle: 'Kratak odgovor',
  quick: 'System Data ne možete da obrišete kao jednu stavku, ali možete da ga smanjite: uklonite stare lokalne snimke stanja Time Machinea, očistite keš i logove aplikacija u ~/Library, obrišite stare rezervne kopije iPhonea i iPada, očistite Xcode i druge razvojne podatke i ponovo pokrenite Mac da nestanu privremeni swap fajlovi. Rezultat proverite u System Settings → General → Storage (sistemska podešavanja → opšte → prostor).',
  insideTitle: 'Šta System Data obično sadrži',
  inside: [
    { name: 'Lokalni snimci stanja Time Machinea', where: 'Njima upravlja macOS; spisak daje tmutil' },
    { name: 'Keš aplikacija', where: '~/Library/Caches' },
    { name: 'Logovi i dijagnostički izveštaji', where: '~/Library/Logs' },
    { name: 'Rezervne kopije iPhonea i iPada', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulatori i drugi razvojni podaci', where: '~/Library/Developer' },
    { name: 'Ostaci obrisanih aplikacija', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'Swap i privremeni fajlovi', where: 'macOS ih pravi dok radi; nestaju pri ponovnom pokretanju' },
  ],
  manualTitle: 'Korak po korak: ručno smanjite System Data',
  manualLead: 'Idite odozgo nadole; prvi koraci obično oslobode najviše prostora. Zatvorite aplikacije pre čišćenja njihovog keša.',
  manual: [
    {
      title: '1. Pogledajte šta macOS prijavljuje',
      text: 'Otvorite System Settings → General → Storage i sačekajte da traka završi izračunavanje. Zapišite veličinu stavke System Data da biste mogli da uporedite rezultat.',
    },
    {
      title: '2. Uklonite stare lokalne snimke stanja Time Machinea',
      text: 'Ako koristite Time Machine, macOS čuva lokalne snimke stanja na disku i ubraja ih u System Data. Ispišite ih, a zatim obrišite one koji vam ne trebaju prema datumu iz naziva (macOS ih i sam uklanja kad ponestane prostora).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Očistite keš aplikacija',
      text: 'U Finderu izaberite Go → Go to Folder… (idi u folder), ukucajte ~/Library/Caches i premestite u korpu foldere aplikacija koje mnogo koristite (pregledači, Spotify, Slack, Adobe…). Aplikacije će ponovo napraviti šta im treba.',
    },
    {
      title: '4. Obrišite stare logove',
      text: 'Otvorite ~/Library/Logs i uklonite stare foldere s logovima i DiagnosticReports. Korisni su samo pri rešavanju problema.',
    },
    {
      title: '5. Obrišite stare rezervne kopije iPhonea i iPada',
      text: 'Povežite iPhone ili iPad, izaberite ga u bočnoj traci Findera, kliknite na Manage Backups (upravljanje rezervnim kopijama) i obrišite one koje vam ne trebaju. Bez uređaja otvorite ~/Library/Application Support/MobileSync/Backup i premestite stare foldere u korpu. Jedna potpuna kopija može da ima desetine gigabajta.',
    },
    {
      title: '6. Očistite podatke Xcodea i simulatora (programeri)',
      text: 'DerivedData i stare simulatore možete bezbedno da uklonite; Xcode ponovo pravi šta mu treba.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Uklonite ostatke obrisanih aplikacija',
      text: 'U ~/Library/Application Support i ~/Library/Containers potražite foldere s nazivima aplikacija koje više nemate i premestite ih u korpu.',
    },
    {
      title: '8. Ispraznite korpu i ponovo pokrenite Mac',
      text: 'Ništa se ne oslobađa dok ne ispraznite korpu. Ponovno pokretanje zatim uklanja swap i privremene fajlove. Ponovo proverite Storage; broj ponekad počne da se menja tek posle nekoliko minuta.',
    },
  ],
  avoidTitle: 'Ovo nemojte da brišete',
  avoid: [
    'Ništa u folderima /System, /Library/Apple i /private; macOS ih štiti s razlogom.',
    'Privezak ključeva (~/Library/Keychains) i podešavanja (~/Library/Preferences).',
    'Kontejnere aplikacija koje još koristite; u njima su njihovi dokumenti i podešavanja.',
  ],
  fastTitle: 'Brži način: neka MacDiskCleaner pretraži',
  fast: [
    {
      title: 'Vidite šta je stvarno unutra',
      text: 'Jedno skeniranje prikazuje keš, logove, razvojne podatke i ostatke aplikacija od kojih se sastoji System Data, s veličinama.',
    },
    {
      title: 'Izaberite šta odlazi',
      text: 'Bezbedne stavke su označene; sve što vredi još jednom pogledati nosi oznaku Review first (prvo proverite) i nije izabrano.',
    },
    {
      title: 'Čistite bezbedno',
      text: 'Sve prvo ide u korpu, a zaštićene sistemske putanje su blokirane, pa ništa važno ne može da se izgubi.',
    },
  ],
  guideLink: 'Zašto je System Data tako velik (100 GB i više)? Pročitajte celo objašnjenje',
  faq: [
    {
      q: 'Šta je zapravo System Data na Macu?',
      a: 'To je zbirna kategorija u prikazu Storage za sve što ne spada u aplikacije, dokumente, fotografije, iCloud Drive ili drugu imenovanu kategoriju: keš, logovi, lokalni snimci stanja Time Machinea, rezervne kopije uređaja, razvojni podaci, prateći i privremeni fajlovi.',
    },
    {
      q: 'Mogu li da obrišem System Data na Macu?',
      a: 'Ne kao jednu stavku, ali možete bezbedno da ga smanjite uklanjanjem onoga od čega se sastoji: starih snimaka stanja, keša, logova, rezervnih kopija uređaja, razvojnih podataka i ostataka aplikacija. Nikad ne brišite fajlove u folderu /System ni privezak ključeva.',
    },
    {
      q: 'Zašto System Data zauzima više od 100 GB?',
      a: 'Obično su krivi jedan ili dva uzroka: snimci stanja Time Machinea koji nisu uklonjeni, više starih rezervnih kopija iPhonea i iPada ili podaci Xcodea i simulatora. Prvo proverite to troje.',
    },
    {
      q: 'Da li ponovno pokretanje smanjuje System Data?',
      a: 'Da, malo: uklanja swap fajlove i deo privremenih fajlova i daje macOS-u priliku da ukloni nepotrebne snimke stanja. Ne uklanja keš, rezervne kopije ni razvojne podatke.',
    },
    {
      q: 'Da li je bezbedno obrisati ~/Library/Caches?',
      a: 'Čišćenje keš foldera pojedinih aplikacija je bezbedno; ponovo se prave, iako aplikacija prvi put može da bude sporija. Prvo zatvorite aplikaciju i premestite foldere u korpu umesto trajnog brisanja.',
    },
    {
      q: 'Zašto System Data ponovo raste?',
      a: 'Keš, logovi i snimci stanja gomilaju se dok koristite Mac. To je normalno; čišćenje na svakih mesec ili dva drži ih pod kontrolom, a MacDiskCleaner Pro može da skenira po rasporedu.',
    },
  ],
  ctaTitle: 'Pogledajte šta je stvarno u System Data',
}
