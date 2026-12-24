import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Pronalaženje duplikata na Macu: uklonite kopije | MacDiskCleaner',
  metaDescription: 'Pronađite duplikate fajlova na Macu poređenjem sadržaja, ne samo naziva. Jedna kopija uvek ostaje, a višak ide u korpu. Besplatno skeniranje.',
  keywords: [
    'duplikati fajlova mac',
    'pronalaženje duplikata mac',
    'kako pronaći duplikate na macu',
    'brisanje duplikata mac',
    'program za duplikate mac besplatno',
    'uklanjanje duplikata mac',
    'duple fotografije mac',
  ],
  breadcrumb: 'Pronalaženje duplikata',
  h1: 'Pronađite duplikate na Macu',
  h1Accent: 'i zadržite jednu kopiju.',
  lead: 'MacDiskCleaner poredi sadržaj i pronalazi tačne kopije bilo gde na Macu (preuzimanja, dokumenti, fotografije, snimci i arhive) i čuva najbolju kopiju, pa uklanjate samo višak.',
  heroPoints: ['Poređenje po sadržaju', 'Jedna kopija uvek ostaje', 'Besplatno skeniranje', 'Uklanjanje preko korpe'],
  imageAlt: 'MacDiskCleaner grupiše iste fajlove, s označenom kopijom koja ostaje',
  whatIsTitle: 'Šta je program za pronalaženje duplikata?',
  whatIsText: 'Takav program traži fajlove s potpuno istim sadržajem, čak i kad su im nazivi ili folderi različiti, i grupiše ih da možete da obrišete suvišne kopije. Poređenje po sadržaju, a ne samo po nazivu ili veličini, znači da se dva različita fajla nikad ne smatraju istim.',
  featuresTitle: 'Duplikati uz pažljiv postupak',
  featuresLead: 'Napravljeno da zaštiti kopiju koja vam treba.',
  features: [
    {
      title: 'Poređenje sadržaja',
      text: 'Fajlovi se porede po digitalnom otisku sadržaja, pa različiti fajlovi istog naziva nikad nisu označeni.',
    },
    {
      title: 'Zadržite pravu kopiju',
      text: 'U svakoj grupi jedna kopija je označena sa Keep (zadrži) i ne može da se izabere, pa ne možete slučajno da obrišete sve.',
    },
    {
      title: 'Vidite koliko dobijate',
      text: 'Svaka grupa pokazuje koliko prostora vraća uklanjanje suvišnih kopija, pa znate gde se isplati.',
    },
    {
      title: 'Bilo koja vrsta fajla',
      text: 'Fotografije, snimci, muzika, PDF-ovi, instalacije i arhive, bilo gde u skeniranim folderima.',
    },
    { title: 'Otvorite ili prikažite', text: 'Pre odluke otvorite bilo koju kopiju ili je prikažite u Finderu.' },
    { title: 'Prvo u korpu', text: 'Suvišne kopije idu u korpu, pa sve možete da vratite dok je ne ispraznite.' },
  ],
  stepsTitle: 'Uklonite duplikate u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Skenirajte lični folder ili izaberite foldere za proveru.' },
    { title: 'Pregledajte grupe', text: 'Svaka grupa pokazuje sve kopije, gde su i koja ostaje.' },
    { title: 'Uklonite višak', text: 'Premestite suvišne kopije u korpu i vratite prostor.' },
  ],
  compareTitle: 'MacDiskCleaner i drugi programi za duplikate',
  compareLead: 'Kako s duplikatima postupaju aplikacije koje ljudi najčešće porede.',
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
    {
      label: 'Besplatna mogućnost',
      values: [
        'Potpuno skeniranje + 2 GB čišćenja, bez vremenskog ograničenja',
        'Probni period od 7 dana',
        'Potpuno besplatno',
        'Probna verzija skenira, ali ne briše',
      ],
    },
    { label: 'Pronalaženje duplikata fajlova', values: [true, true, false, false] },
    { label: 'Pronalaženje velikih i starih fajlova', values: [true, true, false, 'Ručno, preko mape'] },
    { label: 'Čišćenje nepotrebnih fajlova i keša', values: [true, true, true, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Delimično', false, false] },
  ],
  faq: [
    {
      q: 'Kako da pronađem duplikate fajlova na Macu?',
      a: 'macOS nema ugrađeno pronalaženje duplikata fajlova (Photos spaja samo duplikate u svojoj biblioteci). Najbrže je koristiti program poput MacDiskCleanera, koji poredi sadržaj fajlova u izabranim folderima i grupiše kopije.',
    },
    {
      q: 'Da li je bezbedno brisati duplikate?',
      a: 'Da, ako jedna kopija ostaje i fajlovi su stvarno isti. MacDiskCleaner grupiše samo fajlove sa istim sadržajem, uvek ostavlja jednu kopiju, a ostale premešta u korpu da možete da ih vratite.',
    },
    {
      q: 'Postoji li besplatan program za duplikate za Mac?',
      a: 'Da. MacDiskCleaner besplatno pronalazi duplikate bez vremenskog ograničenja, a besplatno možete da uklonite do ukupno 2 GB. Pro ($12.99 jednokratno) ukida to ograničenje.',
    },
    {
      q: 'Da li pronalazi duple fotografije?',
      a: 'Pronalazi potpuno iste slike i snimke u vašim folderima. Za fotografije u aplikaciji Photos koristite njen album Duplicates (duplikati), koji ih bezbedno spaja u biblioteci.',
    },
    {
      q: 'Koja kopija ostaje?',
      a: 'MacDiskCleaner predlaže koju da zadržite, obično onu na najsmislenijem mestu, na primer u Documents umesto u Downloads, a vi birate koje ćete od ostalih ukloniti.',
    },
    {
      q: 'Da li se fajlovi istog naziva smatraju duplikatima?',
      a: 'Ne. Dva fajla se grupišu samo ako im je sadržaj isti. Fajlovi istog naziva i različitog sadržaja ostaju netaknuti.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Kako pronaći duplikate fajlova na MacBooku' },
    { href: '/blog/duplicate-photos-mac', label: 'Kako ukloniti duple fotografije na Macu' },
    { href: '/large-file-finder-mac', label: 'Pronađite velike fajlove na Macu' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza prostora na disku Maca' },
    { href: '/mac-cleaner', label: 'Aplikacija za čišćenje Maca' },
  ],
  ctaTitle: 'Pronađite kopije koje vam ne trebaju',
  ctaText: 'Besplatno preuzmite, skenirajte Mac i vidite koliko prostora zauzimaju duplikati.',
}
