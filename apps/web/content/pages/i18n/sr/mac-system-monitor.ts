import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Praćenje sistema na Macu: procesor, RAM, baterija | MacDiskCleaner',
  metaDescription: 'Besplatno praćenje sistema za Mac: procesor, pritisak na memoriju, disk, mreža, stanje baterije i temperatura uživo, vidžet u traci menija i upozorenja.',
  keywords: [
    'praćenje sistema mac',
    'praćenje procesora mac',
    'cpu u traci menija mac',
    'alternativa za activity monitor',
    'provera baterije macbook',
    'temperatura macbooka',
    'provera ram memorije mac',
    'program za praćenje maca besplatno',
  ],
  breadcrumb: 'Praćenje sistema na Macu',
  h1: 'Vidite šta radi vaš Mac,',
  h1Accent: 'jednim pogledom.',
  lead: 'Praćenje uživo u MacDiskCleaneru prikazuje procesor, pritisak na memoriju, disk, mrežu, stanje baterije i temperaturu, ređa aplikacije koje najviše troše i upozorava vas pre nego što se Mac uspori ili napuni, direktno iz trake menija.',
  heroPoints: ['Besplatno', 'Vidžet u traci menija', 'Pametna upozorenja', 'Apple silicon i Intel'],
  imageAlt: 'Ekran Monitor u MacDiskCleaneru s procesorom, memorijom, diskom, mrežom, baterijom i glavnim aplikacijama uživo',
  whatIsTitle: 'Zašto koristiti praćenje sistema na Macu?',
  whatIsText: 'Activity Monitor prikazuje svaki proces, a to je mnogo čitanja kad samo želite da znate zašto je ventilator glasan ili Mac spor. Praćenje sistema stavlja važne brojke na jedan ekran (procesor, pritisak na memoriju, swap, aktivnost diska, baterija i temperatura), imenuje aplikaciju iza njih i javlja vam kad nešto traži pažnju.',
  featuresTitle: 'Sve važno, na jednom ekranu',
  featuresLead: 'Brojke uživo, aplikacije iza njih i upozorenje kad treba.',
  features: [
    {
      title: 'Procesor i memorija, uživo',
      text: 'Procesor podeljen na korisnika i sistem, memorija na aplikacije, rezervisanu i sažetu, uz pritisak na memoriju i swap.',
    },
    {
      title: 'Disk i mreža',
      text: 'Čitanje i pisanje na disk i preuzimanje i slanje preko mreže, osveženo svake 2 sekunde.',
    },
    {
      title: 'Stanje baterije',
      text: 'Nivo i status punjenja, broj ciklusa i stanje baterije na jednoj kartici.',
    },
    {
      title: 'Stanje temperature',
      text: 'Normalno, toplo ili vruće jednim pogledom, uz upozorenje kad se Mac zagreje.',
    },
    {
      title: 'Glavni potrošači',
      text: 'Aplikacije koje najviše troše procesor, memoriju ili disk. Besplatno vidite prve 3; Pro prikazuje sve i omogućava njihovo zatvaranje.',
      pro: true,
    },
    {
      title: 'Vidžet i upozorenja u traci menija',
      text: 'Slobodan prostor, procesor, memorija ili baterija pored sata i upozorenja za malo memorije, aplikaciju koja opterećuje procesor, vruć Mac i skoro pun disk.',
    },
  ],
  stepsTitle: 'Saznajte zašto je Mac spor u tri koraka',
  steps: [
    { title: 'Otvorite Monitor (praćenje)', text: 'Ili kliknite na ikonu u traci menija za brzi prikaz.' },
    {
      title: 'Pronađite uzrok',
      text: 'Visok pritisak na memoriju, zauzet procesor ili vruć Mac i aplikaciju koja stoji iza toga.',
    },
    {
      title: 'Rešite ga',
      text: 'Zatvorite aplikaciju, oslobodite prostor na disku za swap ili uklonite nepotrebne stavke za prijavu.',
    },
  ],
  compareTitle: 'Praćenje sistema: MacDiskCleaner i druge aplikacije za Mac',
  compareLead: 'Pošten pogled na aplikacije koje ljudi najčešće porede.',
  rows: [
    {
      label: 'Cena',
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
      q: 'Postoji li besplatno praćenje sistema za Mac?',
      a: 'Da. Monitor u MacDiskCleaneru, vidžet u traci menija i pametna upozorenja su besplatni. Pro ($12.99 jednokratno) dodaje istoriju od 15 minuta, sve aplikacije na spisku i zatvaranje aplikacija iz praćenja.',
    },
    {
      q: 'Kako da proverim stanje baterije na Macu?',
      a: 'Otvorite System Settings ▸ Battery i kliknite na dugme za informacije pored stanja baterije ili otvorite Monitor u MacDiskCleaneru da zajedno vidite nivo punjenja, broj ciklusa i stanje.',
    },
    {
      q: 'Kako da vidim procesor i memoriju u traci menija?',
      a: 'Uključite vidžet u Settings ▸ Alerts & Menu Bar (podešavanja ▸ upozorenja i traka menija) MacDiskCleanera i izaberite slobodan prostor, procesor, memoriju ili bateriju pored ikone.',
    },
    {
      q: 'Zašto se moj Mac greje?',
      a: 'Obično jedna aplikacija drži procesor zauzetim: kartica pregledača, izvoz videa ili zaglavljen pomoćni proces. Monitor pokazuje najzahtevniju aplikaciju; zatvaranje ili ponovno pokretanje obično ohladi Mac.',
    },
    {
      q: 'Da li praćenje usporava moj Mac?',
      a: 'Ne. Čita brojače sistema svake 2 sekunde, što troši tek mali deo procesora.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Vidite zauzeće RAM-a u traci menija' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Koja aplikacija usporava moj Mac?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Šta troši bateriju MacBooka?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativa za Activity Monitor' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Vodič za praćenje u traci menija' },
    { href: '/mac-memory-cleaner', label: 'Čišćenje memorije Maca' },
    { href: '/blog/speed-up-mac', label: 'Kako ubrzati spor Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Kako osloboditi memoriju na Macu' },
  ],
  ctaTitle: 'Saznajte zašto se Mac usporava',
  ctaText: 'Besplatno preuzmite i uključite vidžet u traci menija. Bez naloga.',
}
