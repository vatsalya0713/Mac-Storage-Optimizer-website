import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Deinstalacija aplikacija na Macu, i ostataka | MacDiskCleaner',
  metaDescription: 'Potpuno deinstalirajte aplikacije na Macu: MacDiskCleaner pronalazi preostale predmemorije, postavke, spremnike i datoteke podrške i uklanja ih s aplikacijom.',
  keywords: [
    'deinstalacija aplikacija mac',
    'brisanje programa na macu',
    'kako deinstalirati aplikaciju na macu',
    'kako izbrisati aplikaciju na macbooku',
    'ostaci aplikacija mac',
    'program za deinstalaciju mac',
    'potpuna deinstalacija mac',
  ],
  breadcrumb: 'Deinstalacija za Mac',
  h1: 'Deinstalirajte aplikacije na Macu',
  h1Accent: 'i sve što ostave za sobom.',
  lead: 'Kad aplikaciju povučete u Smeće, njezine predmemorije, postavke i datoteke podrške ostaju na Macu. MacDiskCleaner pronalazi te ostatke, pokazuje svaki s veličinom i uklanja ih zajedno s aplikacijom.',
  heroPoints: [
    'Pronalazi preostale datoteke',
    'Najprije pokazuje svaku datoteku',
    'Uklanjanje preko Smeća',
    'Apple Silicon i Intel',
  ],
  imageAlt: 'Zaslon za deinstalaciju MacDiskCleanera s aplikacijom, inačicom, datumom zadnjeg otvaranja i preostalim datotekama grupiranim pod Application Support, Caches, Preferences i Logs',
  whatIsTitle: 'Što je alat za deinstalaciju na Macu?',
  whatIsText: 'Uklanja aplikaciju zajedno s datotekama koje je stvorila izvan svog paketa: u Application Support, Caches, Preferences, Containers, Group Containers i Logs. Povlačenjem u Smeće nestaje samo aplikacija, pa se ostaci s vremenom mogu zbrojiti u gigabajte.',
  featuresTitle: 'Čista deinstalacija, datoteku po datoteku',
  featuresLead: 'Vidite koliko aplikacija stvarno zauzima prije nego što je uklonite.',
  features: [
    {
      title: 'Puna veličina aplikacije',
      text: 'Uz svaku aplikaciju stoji ukupno „aplikacija + podaci”, pa znate koliko stvarno dobivate natrag.',
    },
    {
      title: 'Pronalaženje ostataka',
      text: 'Datoteke u Application Support, Caches, Preferences, Containers, Group Containers i Logs, povezane po nazivu aplikacije i identifikatoru paketa.',
    },
    {
      title: 'Odaberite što odlazi',
      text: 'Ostaci su grupirani po vrsti, s mjestom i veličinom. Poništite odabir onoga što želite zadržati ili uklonite samo ostatke da resetirate aplikaciju.',
    },
    {
      title: 'Pronađite nekorištene aplikacije',
      text: 'Filtrirajte po Unused (Nekorištene, neotvorene 90 dana) ili Large (Velike, 1 GB i više), poredajte po nazivu ili veličini i vidite kad je aplikacija zadnji put otvorena.',
    },
    {
      title: 'Najprije u Smeće',
      text: 'Aplikacija i njezine datoteke idu u Smeće, pa ih možete vratiti dok ga ne ispraznite.',
    },
    {
      title: 'Appleove aplikacije su zaštićene',
      text: 'Ugrađene Appleove aplikacije nisu na popisu, pa ih ne možete slučajno ukloniti. Svaka datoteka prolazi istu sigurnosnu provjeru kao i u ostatku aplikacije.',
    },
  ],
  stepsTitle: 'Potpuno deinstalirajte aplikaciju u tri koraka',
  steps: [
    {
      title: 'Odaberite aplikaciju',
      text: 'Otvorite Uninstaller (Deinstalacija) i odaberite aplikaciju. Uz Unused, Large ili polje za pretraživanje pronađite one koje se isplati ukloniti.',
    },
    {
      title: 'Pregledajte ostatke',
      text: 'Vidite inačicu, mjesto, datum zadnjeg otvaranja i svaku datoteku podrške, predmemoriju i postavku, grupirane po vrsti.',
    },
    {
      title: 'Deinstalirajte',
      text: 'Kliknite Uninstall… (Deinstaliraj) i potvrdite. Aplikacija i odabrane datoteke zajedno se premještaju u Smeće.',
    },
  ],
  compareTitle: 'MacDiskCleaner i drugi načini deinstalacije',
  compareLead: 'Kako aplikacije uklanjaju oni koje ljudi najčešće uspoređuju.',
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
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false, false] },
    { label: 'Pokazuje svaki ostatak prije uklanjanja', values: [true, true, false, false] },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true, false] },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false, false] },
    { label: 'Skeniranje zlonamjernog softvera', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Kako potpuno deinstalirati aplikaciju na Macu?',
      a: 'Zatvorite aplikaciju, povucite je iz Aplikacija u Smeće, a zatim uklonite njezine ostatke u ~/Library: Application Support, Caches, Preferences, Containers, Group Containers i Logs. MacDiskCleaner pronalazi te datoteke i uklanja ih s aplikacijom u jednom koraku.',
    },
    {
      q: 'Deinstalira li se aplikacija povlačenjem u Smeće?',
      a: 'Uklanja se aplikacija, ali ne i datoteke koje je stvorila u mapi Biblioteka. Predmemorije, postavke i datoteke podrške ostaju na Macu dok ih ne izbrišete.',
    },
    {
      q: 'Je li deinstalacija besplatna?',
      a: 'Deinstalacija aplikacija dio je paketa Pro ($12.99 jednokratno). U besplatnoj verziji nadzorna ploča ipak pokazuje koliko aplikacija imate i koliko prostora zauzimaju s podacima.',
    },
    {
      q: 'Mogu li deinstalirati ugrađene Appleove aplikacije?',
      a: 'Ne. Aplikacije koje su dio macOS-a, poput Safarija, štiti sustav i MacDiskCleaner ih ne uklanja.',
    },
    {
      q: 'Koje aplikacije pronalazi?',
      a: 'Aplikacije u mapi Aplikacije i u vašoj osobnoj mapi aplikacija, uključujući one jednu mapu dublje. Appleove se preskaču, a MacDiskCleaner ne može deinstalirati sam sebe dok radi.',
    },
    {
      q: 'Mogu li resetirati aplikaciju bez deinstalacije?',
      a: 'Da. Poništite odabir aplikacije, ostavite odabrane ostatke i kliknite Remove Selected… (Ukloni odabrano). Aplikacija ostaje instalirana i sljedeći put kreće ispočetka.',
    },
    {
      q: 'Što ako nešto uklonim greškom?',
      a: 'Sve najprije ide u Smeće. Otvorite Smeće u Finderu, odaberite stavke i odaberite Vrati.',
    },
    {
      q: 'Je li sigurno izbrisati preostale datoteke?',
      a: 'Za aplikaciju koju ste uklonili da; to su njezine predmemorije, postavke i podaci. Ako ćete je možda ponovno instalirati i želite zadržati postavke, prije deinstalacije poništite odabir mapa Preferences i Application Support.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Datoteke koje se ne brišu na Macu' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Kako deinstalirati aplikacije na Macu' },
    { href: '/mac-cleaner', label: 'Aplikacija za čišćenje Maca' },
    { href: '/mac-optimizer', label: 'Optimizacija pohrane Maca' },
  ],
  ctaTitle: 'Uklonite aplikacije u potpunosti',
  ctaText: 'Besplatno preuzmite i vidite koliko prostora svaka aplikacija stvarno zauzima s ostacima.',
}
