import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Deinstalacija aplikacija na Macu, i ostataka | MacDiskCleaner',
  metaDescription: 'Potpuno deinstalirajte aplikacije na Macu: MacDiskCleaner pronalazi preostali keš, podešavanja, kontejnere i prateće fajlove i uklanja ih s aplikacijom.',
  keywords: [
    'deinstalacija aplikacija mac',
    'brisanje programa na macu',
    'kako deinstalirati aplikaciju na macu',
    'kako obrisati aplikaciju na macbooku',
    'ostaci aplikacija mac',
    'program za deinstalaciju mac',
    'potpuna deinstalacija mac',
  ],
  breadcrumb: 'Deinstalacija za Mac',
  h1: 'Deinstalirajte aplikacije na Macu',
  h1Accent: 'i sve što ostave za sobom.',
  lead: 'Kad aplikaciju prevučete u korpu, njen keš, podešavanja i prateći fajlovi ostaju na Macu. MacDiskCleaner pronalazi te ostatke, pokazuje svaki s veličinom i uklanja ih zajedno s aplikacijom.',
  heroPoints: [
    'Pronalazi preostale fajlove',
    'Prvo pokazuje svaki fajl',
    'Uklanjanje preko korpe',
    'Apple Silicon i Intel',
  ],
  imageAlt: 'Ekran za deinstalaciju u MacDiskCleaneru s aplikacijom, verzijom, datumom poslednjeg otvaranja i preostalim fajlovima grupisanim pod Application Support, Caches, Preferences i Logs',
  whatIsTitle: 'Šta je alat za deinstalaciju na Macu?',
  whatIsText: 'Uklanja aplikaciju zajedno s fajlovima koje je napravila van svog paketa: u Application Support, Caches, Preferences, Containers, Group Containers i Logs. Prevlačenjem u korpu nestaje samo aplikacija, pa ostaci s vremenom mogu da se saberu u gigabajte.',
  featuresTitle: 'Čista deinstalacija, fajl po fajl',
  featuresLead: 'Vidite koliko aplikacija stvarno zauzima pre nego što je uklonite.',
  features: [
    {
      title: 'Puna veličina aplikacije',
      text: 'Uz svaku aplikaciju stoji ukupno „aplikacija + podaci”, pa znate koliko stvarno dobijate nazad.',
    },
    {
      title: 'Pronalaženje ostataka',
      text: 'Fajlovi u Application Support, Caches, Preferences, Containers, Group Containers i Logs, povezani po nazivu aplikacije i identifikatoru paketa.',
    },
    {
      title: 'Izaberite šta odlazi',
      text: 'Ostaci su grupisani po vrsti, s mestom i veličinom. Poništite izbor onoga što želite da zadržite ili uklonite samo ostatke da resetujete aplikaciju.',
    },
    {
      title: 'Pronađite nekorišćene aplikacije',
      text: 'Filtrirajte po Unused (nekorišćene, neotvorene 90 dana) ili Large (velike, 1 GB i više), poređajte po nazivu ili veličini i vidite kad je aplikacija poslednji put otvorena.',
    },
    {
      title: 'Prvo u korpu',
      text: 'Aplikacija i njeni fajlovi idu u korpu, pa možete da ih vratite dok je ne ispraznite.',
    },
    {
      title: 'Appleove aplikacije su zaštićene',
      text: 'Ugrađene Appleove aplikacije nisu na spisku, pa ne možete slučajno da ih uklonite. Svaki fajl prolazi istu bezbednosnu proveru kao i u ostatku aplikacije.',
    },
  ],
  stepsTitle: 'Potpuno deinstalirajte aplikaciju u tri koraka',
  steps: [
    {
      title: 'Izaberite aplikaciju',
      text: 'Otvorite Uninstaller (deinstalacija) i izaberite aplikaciju. Uz Unused, Large ili polje za pretragu pronađite one koje se isplati ukloniti.',
    },
    {
      title: 'Pregledajte ostatke',
      text: 'Vidite verziju, mesto, datum poslednjeg otvaranja i svaki prateći fajl, keš i podešavanje, grupisane po vrsti.',
    },
    {
      title: 'Deinstalirajte',
      text: 'Kliknite na Uninstall… (deinstaliraj) i potvrdite. Aplikacija i izabrani fajlovi zajedno se premeštaju u korpu.',
    },
  ],
  compareTitle: 'MacDiskCleaner i drugi načini deinstalacije',
  compareLead: 'Kako aplikacije uklanjaju oni programi koje ljudi najčešće porede.',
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
    { label: 'Deinstalacija aplikacija (uklanja ostatke)', values: ['Pro', true, false, false] },
    { label: 'Pokazuje svaki ostatak pre uklanjanja', values: [true, true, false, false] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Skeniranje zlonamernog softvera', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Kako potpuno deinstalirati aplikaciju na Macu?',
      a: 'Zatvorite aplikaciju, prevucite je iz foldera Applications u korpu, a zatim uklonite njene ostatke u ~/Library: Application Support, Caches, Preferences, Containers, Group Containers i Logs. MacDiskCleaner pronalazi te fajlove i uklanja ih s aplikacijom u jednom koraku.',
    },
    {
      q: 'Da li se aplikacija deinstalira prevlačenjem u korpu?',
      a: 'Uklanja se aplikacija, ali ne i fajlovi koje je napravila u folderu Library. Keš, podešavanja i prateći fajlovi ostaju na Macu dok ih ne obrišete.',
    },
    {
      q: 'Da li je deinstalacija besplatna?',
      a: 'Deinstalacija aplikacija je deo paketa Pro ($12.99 jednokratno). U besplatnoj verziji kontrolna tabla ipak pokazuje koliko aplikacija imate i koliko prostora zauzimaju s podacima.',
    },
    {
      q: 'Mogu li da deinstaliram ugrađene Appleove aplikacije?',
      a: 'Ne. Aplikacije koje su deo macOS-a, poput Safarija, štiti sistem i MacDiskCleaner ih ne uklanja.',
    },
    {
      q: 'Koje aplikacije pronalazi?',
      a: 'Aplikacije u folderu Applications i u vašem ličnom folderu aplikacija, uključujući one jedan folder dublje. Appleove se preskaču, a MacDiskCleaner ne može da deinstalira sam sebe dok radi.',
    },
    {
      q: 'Mogu li da resetujem aplikaciju bez deinstalacije?',
      a: 'Da. Poništite izbor aplikacije, ostavite izabrane ostatke i kliknite na Remove Selected… (ukloni izabrano). Aplikacija ostaje instalirana i sledeći put kreće ispočetka.',
    },
    {
      q: 'Šta ako nešto uklonim greškom?',
      a: 'Sve prvo ide u korpu. Otvorite Trash (korpa) u Finderu, izaberite stavke i kliknite na Put Back (vrati).',
    },
    {
      q: 'Da li je bezbedno obrisati preostale fajlove?',
      a: 'Za aplikaciju koju ste uklonili da; to su njen keš, podešavanja i podaci. Ako ćete je možda ponovo instalirati i želite da zadržite podešavanja, pre deinstalacije poništite izbor foldera Preferences i Application Support.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Fajlovi koji se ne brišu na Macu' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Kako deinstalirati aplikacije na Macu' },
    { href: '/mac-cleaner', label: 'Aplikacija za čišćenje Maca' },
    { href: '/mac-optimizer', label: 'Optimizacija prostora na Macu' },
  ],
  ctaTitle: 'Uklonite aplikacije u potpunosti',
  ctaText: 'Besplatno preuzmite i vidite koliko prostora svaka aplikacija stvarno zauzima s ostacima.',
}
