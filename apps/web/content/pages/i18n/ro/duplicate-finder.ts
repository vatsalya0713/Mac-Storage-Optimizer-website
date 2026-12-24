import type { ToolCopy } from '@/content/pages/tools/types'

export const duplicateFinderCopy: ToolCopy = {
  metaTitle: 'Căutare fișiere duplicate pe Mac: elimină copiile | MacDiskCleaner',
  metaDescription: 'Găsește fișierele duplicate de pe Mac comparând conținutul, nu doar numele. O copie se păstrează mereu; restul merg la Coș. Scanare gratuită.',
  keywords: [
    'fisiere duplicate mac',
    'gasire fisiere duplicate mac',
    'eliminare fisiere duplicate mac',
    'stergere fisiere duplicate mac',
    'program fisiere duplicate mac gratuit',
    'curatare duplicate mac',
    'poze si fisiere duplicate mac',
  ],
  breadcrumb: 'Căutare de fișiere duplicate',
  h1: 'Găsește fișierele duplicate de pe Mac',
  h1Accent: 'și păstrează o singură copie.',
  lead: 'MacDiskCleaner compară conținutul fișierelor ca să găsească copii exacte oriunde pe Mac (descărcări, documente, poze, videoclipuri și arhive) și păstrează cea mai bună copie, ca să elimini doar surplusul.',
  heroPoints: ['Potrivire după conținut', 'O copie se păstrează mereu', 'Scanare gratuită', 'Eliminare prin Coș'],
  imageAlt: 'Căutarea de duplicate MacDiskCleaner grupează fișiere identice, cu copia de păstrat marcată',
  whatIsTitle: 'Ce este un căutător de fișiere duplicate?',
  whatIsText: 'Un căutător de duplicate caută fișiere cu exact același conținut, chiar dacă numele sau dosarele diferă, și le grupează ca să poți șterge copiile în plus. Potrivirea după conținut, nu doar după nume sau dimensiune, înseamnă că două fișiere diferite nu sunt tratate niciodată ca fiind la fel.',
  featuresTitle: 'Duplicate, tratate cu grijă',
  featuresLead: 'Construit ca să protejeze copia de care ai nevoie.',
  features: [
    {
      title: 'Compararea conținutului',
      text: 'Fișierele sunt comparate după o amprentă a conținutului, deci cele diferite cu același nume nu sunt marcate niciodată.',
    },
    {
      title: 'Păstrezi copia potrivită',
      text: 'În fiecare grup, o copie este marcată Keep (Păstrează) și nu poate fi selectată, deci nu le poți șterge pe toate din greșeală.',
    },
    {
      title: 'Vezi cât recuperezi',
      text: 'Fiecare grup arată cât spațiu eliberezi eliminând copiile în plus, ca să știi unde merită.',
    },
    {
      title: 'Orice tip de fișier',
      text: 'Poze, videoclipuri, muzică, PDF-uri, programe de instalare și arhive, oriunde în dosarele scanate.',
    },
    { title: 'Deschide sau afișează', text: 'Deschide orice copie sau afișeaz-o în Finder înainte să decizi.' },
    {
      title: 'Întâi la Coș',
      text: 'Copiile în plus ajung la Coș, deci orice poate fi pus la loc până îl golești.',
    },
  ],
  stepsTitle: 'Elimină fișierele duplicate în trei pași',
  steps: [
    { title: 'Scanează', text: 'Scanează dosarul personal sau alege dosarele de verificat.' },
    {
      title: 'Verifică grupurile',
      text: 'Fiecare grup arată toate copiile, locația lor și pe cea care se păstrează.',
    },
    { title: 'Elimină surplusul', text: 'Mută copiile în plus la Coș și recuperează spațiul.' },
  ],
  compareTitle: 'MacDiskCleaner vs alte căutătoare de duplicate',
  compareLead: 'Cum tratează duplicatele aplicațiile comparate cel mai des.',
  rows: [
    {
      label: 'Preț',
      values: [
        'Versiune gratuită + Pro la $12.99 o singură dată',
        'Abonament (de la circa $39.95/an)',
        'Gratuit',
        '$9.99 o singură dată',
      ],
    },
    {
      label: 'Opțiune gratuită',
      values: [
        'Scanare completă + 2 GB de curățare, fără limită de timp',
        'Probă de 7 zile',
        'Complet gratuit',
        'Proba scanează, dar nu șterge',
      ],
    },
    { label: 'Căutare de fișiere duplicate', values: [true, true, false, false] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, true, false, 'Manual, pe hartă'] },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true, true, false] },
    { label: 'Curățare pentru dezvoltatori (Xcode, node_modules…)', values: [true, 'Parțial', false, false] },
  ],
  faq: [
    {
      q: 'Cum găsesc fișiere duplicate pe Mac?',
      a: 'macOS nu are un căutător integrat de fișiere duplicate (Poze comasează doar pozele duplicate din biblioteca ei). Cea mai rapidă cale este un căutător precum MacDiskCleaner, care compară conținutul fișierelor din dosarele alese și grupează copiile.',
    },
    {
      q: 'Este sigur să șterg fișiere duplicate?',
      a: 'Da, cât timp se păstrează o copie și fișierele chiar sunt identice. MacDiskCleaner grupează doar fișiere cu același conținut, păstrează mereu o copie și mută restul la Coș, ca să le poți pune la loc.',
    },
    {
      q: 'Există un căutător gratuit de duplicate pentru Mac?',
      a: 'Da. MacDiskCleaner găsește duplicate gratuit, fără limită de timp, și poți elimina gratuit până la 2 GB în total. Pro ($12.99 o singură dată) ridică această limită.',
    },
    {
      q: 'Găsește poze duplicate?',
      a: 'Găsește fișiere imagine și video duplicate exacte din dosarele tale. Pentru pozele din aplicația Poze, folosește albumul Duplicate din Poze, care le comasează în siguranță în bibliotecă.',
    },
    {
      q: 'Ce copie se păstrează?',
      a: 'MacDiskCleaner sugerează copia de păstrat, de obicei cea din locul cel mai logic, de exemplu Documente și nu Descărcări, iar tu alegi ce copii elimini dintre celelalte.',
    },
    {
      q: 'Fișierele cu același nume sunt considerate duplicate?',
      a: 'Nu. Două fișiere sunt grupate doar dacă au conținut identic. Fișierele cu același nume și conținut diferit rămân neatinse.',
    },
  ],
  related: [
    { href: '/blog/find-duplicate-files-mac', label: 'Cum găsești fișiere duplicate pe un MacBook' },
    { href: '/blog/duplicate-photos-mac', label: 'Cum elimini pozele duplicate pe Mac' },
    { href: '/large-file-finder-mac', label: 'Găsește fișierele mari pe Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analiza spațiului pe disc Mac' },
    { href: '/mac-cleaner', label: 'Aplicație de curățare Mac' },
  ],
  ctaTitle: 'Găsește copiile de care nu ai nevoie',
  ctaText: 'Descarcă gratuit, scanează Mac-ul și vezi cât spațiu ocupă duplicatele.',
}
