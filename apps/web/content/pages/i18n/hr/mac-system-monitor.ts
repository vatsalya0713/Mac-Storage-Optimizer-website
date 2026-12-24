import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Nadzor sustava za Mac: procesor, memorija, baterija | MacDiskCleaner',
  metaDescription: 'Besplatan nadzor sustava za Mac: procesor, pritisak na memoriju, disk, mreža, stanje baterije i temperatura uživo, widget u traci izbornika i upozorenja.',
  keywords: [
    'nadzor sustava mac',
    'praćenje procesora mac',
    'cpu u traci izbornika mac',
    'alternativa za activity monitor',
    'provjera baterije macbook',
    'temperatura macbooka',
    'provjera ram memorije mac',
    'program za nadzor maca besplatno',
  ],
  breadcrumb: 'Nadzor sustava Maca',
  h1: 'Vidite što radi vaš Mac,',
  h1Accent: 'jednim pogledom.',
  lead: 'Nadzor MacDiskCleanera uživo prikazuje procesor, pritisak na memoriju, disk, mrežu, stanje baterije i temperaturu, reda aplikacije koje najviše troše i upozorava vas prije nego što se Mac uspori ili napuni, izravno iz trake izbornika.',
  heroPoints: ['Besplatno', 'Widget u traci izbornika', 'Pametna upozorenja', 'Apple silicon i Intel'],
  imageAlt: 'Zaslon Monitor MacDiskCleanera s procesorom, memorijom, diskom, mrežom, baterijom i glavnim aplikacijama uživo',
  whatIsTitle: 'Zašto koristiti nadzor sustava na Macu?',
  whatIsText: 'Praćenje aktivnosti prikazuje svaki proces, a to je puno čitanja kad samo želite znati zašto je ventilator glasan ili Mac spor. Nadzor sustava stavlja važne brojke na jedan zaslon (procesor, pritisak na memoriju, swap, aktivnost diska, baterija i temperatura), imenuje aplikaciju iza njih i javlja vam kad nešto traži pažnju.',
  featuresTitle: 'Sve važno, na jednom zaslonu',
  featuresLead: 'Brojke uživo, aplikacije iza njih i upozorenje kad treba.',
  features: [
    {
      title: 'Procesor i memorija, uživo',
      text: 'Procesor podijeljen na korisnika i sustav, memorija na aplikacije, rezerviranu i sažetu, uz pritisak na memoriju i swap.',
    },
    {
      title: 'Disk i mreža',
      text: 'Čitanje i pisanje na disk te preuzimanje i slanje preko mreže, osvježeno svake 2 sekunde.',
    },
    {
      title: 'Stanje baterije',
      text: 'Razina i status punjenja, broj ciklusa i stanje baterije na jednoj kartici.',
    },
    {
      title: 'Stanje temperature',
      text: 'Normalno, toplo ili vruće jednim pogledom, uz upozorenje kad se Mac zagrije.',
    },
    {
      title: 'Glavni potrošači',
      text: 'Aplikacije koje najviše troše procesor, memoriju ili disk. Besplatno vidite prve 3; Pro prikazuje sve i omogućuje njihovo zatvaranje.',
      pro: true,
    },
    {
      title: 'Widget i upozorenja u traci izbornika',
      text: 'Slobodan prostor, procesor, memorija ili baterija pokraj sata te upozorenja za malo memorije, aplikaciju koja opterećuje procesor, vruć Mac i gotovo pun disk.',
    },
  ],
  stepsTitle: 'Saznajte zašto je Mac spor u tri koraka',
  steps: [
    { title: 'Otvorite Monitor (Nadzor)', text: 'Ili kliknite ikonu u traci izbornika za brzi prikaz.' },
    {
      title: 'Pronađite uzrok',
      text: 'Visok pritisak na memoriju, zauzet procesor ili vruć Mac i aplikaciju koja stoji iza toga.',
    },
    {
      title: 'Riješite ga',
      text: 'Zatvorite aplikaciju, oslobodite prostor na disku za swap ili uklonite nepotrebne stavke za prijavu.',
    },
  ],
  compareTitle: 'Nadzor sustava: MacDiskCleaner i druge aplikacije za Mac',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće uspoređuju.',
  rows: [
    {
      label: 'Cijena',
      values: [
        'Besplatna verzija + Pro za $12.99 jednokratno',
        'Pretplata (od oko $39.95 godišnje)',
        'Besplatno',
        '$9.99 jednokratno',
      ],
    },
    { label: 'Pritisak na memoriju uživo', values: [true, true, false, false] },
    { label: 'Aplikacije koje troše najviše memorije', values: [true, true, false, false] },
    { label: 'Upozorenja o maloj memoriji', values: [true, true, false, false] },
    { label: 'Bez pretplate', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Postoji li besplatan nadzor sustava za Mac?',
      a: 'Da. Nadzor MacDiskCleanera, widget u traci izbornika i pametna upozorenja su besplatni. Pro ($12.99 jednokratno) dodaje povijest od 15 minuta, sve aplikacije na popisu i zatvaranje aplikacija iz nadzora.',
    },
    {
      q: 'Kako provjeriti stanje baterije na Macu?',
      a: 'Otvorite Postavke sustava ▸ Baterija i kliknite gumb za informacije pokraj stanja baterije ili otvorite Monitor u MacDiskCleaneru da zajedno vidite razinu punjenja, broj ciklusa i stanje.',
    },
    {
      q: 'Kako vidjeti procesor i memoriju u traci izbornika?',
      a: 'Uključite widget u Settings ▸ Alerts & Menu Bar (Postavke ▸ Upozorenja i traka izbornika) MacDiskCleanera i odaberite slobodan prostor, procesor, memoriju ili bateriju pokraj ikone.',
    },
    {
      q: 'Zašto se moj Mac zagrijava?',
      a: 'Obično jedna aplikacija drži procesor zauzetim: kartica preglednika, izvoz videa ili zaglavljen pomoćni proces. Nadzor pokazuje najzahtjevniju aplikaciju; zatvaranje ili ponovno pokretanje obično ohladi Mac.',
    },
    {
      q: 'Usporava li nadzor moj Mac?',
      a: 'Ne. Čita brojače sustava svake 2 sekunde, što troši tek mali dio procesora.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Vidite zauzeće RAM-a u traci izbornika' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Koja aplikacija usporava moj Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Što troši bateriju MacBooka?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativa za Praćenje aktivnosti' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Vodič za nadzor u traci izbornika' },
    { href: '/mac-memory-cleaner', label: 'Čišćenje memorije Maca' },
    { href: '/blog/speed-up-mac', label: 'Kako ubrzati spori Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Kako osloboditi memoriju na Macu' },
  ],
  ctaTitle: 'Saznajte zašto se Mac usporava',
  ctaText: 'Besplatno preuzmite i uključite widget u traci izbornika. Bez računa.',
}
