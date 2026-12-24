import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Pronalazač duplikata za Mac: uklonite kopije | MacDiskCleaner',
  metaDescription: 'Pronađite duplikate datoteka na Macu usporedbom sadržaja, ne samo naziva. Jedna kopija uvijek ostaje, a višak ide u Smeće. Besplatno skeniranje.',
  keywords: [
    'duplikati datoteka mac',
    'pronalaženje duplikata mac',
    'kako pronaći duplikate na macu',
    'brisanje duplikata mac',
    'program za duplikate mac besplatno',
    'uklanjanje duplikata mac',
    'duplikati fotografija mac',
  ],
  breadcrumb: 'Pronalazač duplikata',
  h1: 'Pronađite duplikate na Macu',
  h1Accent: 'i zadržite jednu kopiju.',
  lead: 'MacDiskCleaner uspoređuje sadržaj i pronalazi točne kopije bilo gdje na Macu (preuzimanja, dokumenti, fotografije, videozapisi i arhive) i čuva najbolju kopiju, pa uklanjate samo višak.',
  heroPoints: ['Usporedba po sadržaju', 'Jedna kopija uvijek ostaje', 'Besplatno skeniranje', 'Uklanjanje preko Smeća'],
  imageAlt: 'Pronalazač duplikata MacDiskCleanera grupira iste datoteke, s označenom kopijom koja ostaje',
  whatIsTitle: 'Što je pronalazač duplikata datoteka?',
  whatIsText: 'Pronalazač duplikata traži datoteke s potpuno istim sadržajem, čak i kad su im nazivi ili mape različiti, i grupira ih da možete izbrisati suvišne kopije. Usporedba po sadržaju, a ne samo po nazivu ili veličini, znači da se dvije različite datoteke nikad ne smatraju istima.',
  featuresTitle: 'Duplikati uz pažljiv postupak',
  featuresLead: 'Izrađeno da zaštiti kopiju koju trebate.',
  features: [
    {
      title: 'Usporedba sadržaja',
      text: 'Datoteke se uspoređuju po digitalnom otisku sadržaja, pa različite datoteke istog naziva nikad nisu označene.',
    },
    {
      title: 'Zadržite pravu kopiju',
      text: 'U svakoj grupi jedna je kopija označena s Keep (Zadrži) i nije je moguće odabrati, pa ne možete slučajno izbrisati sve.',
    },
    {
      title: 'Vidite koliko dobivate',
      text: 'Svaka grupa pokazuje koliko prostora vraća uklanjanje suvišnih kopija, pa znate gdje se isplati.',
    },
    {
      title: 'Bilo koja vrsta datoteke',
      text: 'Fotografije, videozapisi, glazba, PDF-ovi, instalacije i arhive, bilo gdje u skeniranim mapama.',
    },
    {
      title: 'Otvorite ili prikažite',
      text: 'Prije odluke otvorite bilo koju kopiju ili je prikažite u Finderu.',
    },
    {
      title: 'Najprije u Smeće',
      text: 'Suvišne kopije idu u Smeće, pa sve možete vratiti dok ga ne ispraznite.',
    },
  ],
  stepsTitle: 'Uklonite duplikate u tri koraka',
  steps: [
    { title: 'Skenirajte', text: 'Skenirajte osobnu mapu ili odaberite mape za provjeru.' },
    { title: 'Pregledajte grupe', text: 'Svaka grupa pokazuje sve kopije, gdje su i koja ostaje.' },
    { title: 'Uklonite višak', text: 'Premjestite suvišne kopije u Smeće i vratite prostor.' },
  ],
  compareTitle: 'MacDiskCleaner i drugi pronalazači duplikata',
  compareLead: 'Kako s duplikatima postupaju aplikacije koje ljudi najčešće uspoređuju.',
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
    {
      label: 'Besplatna mogućnost',
      values: [
        'Potpuno skeniranje + 2 GB čišćenja, bez vremenskog ograničenja',
        'Probno razdoblje od 7 dana',
        'Potpuno besplatno',
        'Probna verzija skenira, ali ne briše',
      ],
    },
    { label: 'Pronalazač duplikata datoteka', values: [true, true, false, false] },
    { label: 'Pronalazač velikih i starih datoteka', values: [true, true, false, 'Ručno, preko karte'] },
    { label: 'Čišćenje nepotrebnih datoteka i predmemorije', values: [true, true, true, false] },
    { label: 'Čišćenje za programere (Xcode, node_modules…)', values: [true, 'Djelomično', false, false] },
  ],
  faq: [
    {
      q: 'Kako pronaći duplikate datoteka na Macu?',
      a: 'macOS nema ugrađen pronalazač duplikata datoteka (Fotografije spajaju samo duplikate u svojoj medijateci). Najbrže je koristiti pronalazač poput MacDiskCleanera, koji uspoređuje sadržaj datoteka u odabranim mapama i grupira kopije.',
    },
    {
      q: 'Je li sigurno brisati duplikate?',
      a: 'Da, ako jedna kopija ostaje i datoteke su stvarno iste. MacDiskCleaner grupira samo datoteke s istim sadržajem, uvijek ostavlja jednu kopiju, a ostale premješta u Smeće da ih možete vratiti.',
    },
    {
      q: 'Postoji li besplatan pronalazač duplikata za Mac?',
      a: 'Da. MacDiskCleaner besplatno pronalazi duplikate bez vremenskog ograničenja, a besplatno možete ukloniti do ukupno 2 GB. Pro ($12.99 jednokratno) ukida to ograničenje.',
    },
    {
      q: 'Pronalazi li duplikate fotografija?',
      a: 'Pronalazi potpuno iste slike i videozapise u vašim mapama. Za fotografije u aplikaciji Fotografije koristite njezin album Duplikati, koji ih sigurno spaja u medijateci.',
    },
    {
      q: 'Koja kopija ostaje?',
      a: 'MacDiskCleaner predlaže koju zadržati, obično onu na najsmislenijem mjestu, na primjer u Dokumentima umjesto u Preuzimanjima, a vi birate koje ćete od ostalih ukloniti.',
    },
    {
      q: 'Smatraju li se datoteke istog naziva duplikatima?',
      a: 'Ne. Dvije se datoteke grupiraju samo ako im je sadržaj isti. Datoteke istog naziva i različitog sadržaja ostaju netaknute.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Kako pronaći duplikate datoteka na MacBooku' },
    { href: '/blog/duplicate-photos-mac', label: 'Kako ukloniti duplikate fotografija na Macu' },
    { href: '/large-file-finder-mac', label: 'Pronađite velike datoteke na Macu' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza prostora na disku Maca' },
    { href: '/mac-cleaner', label: 'Aplikacija za čišćenje Maca' },
  ],
  ctaTitle: 'Pronađite kopije koje ne trebate',
  ctaText: 'Besplatno preuzmite, skenirajte Mac i vidite koliko prostora zauzimaju duplikati.',
}
