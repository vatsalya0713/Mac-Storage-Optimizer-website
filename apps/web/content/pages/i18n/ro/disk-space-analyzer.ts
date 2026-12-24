import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Analiză disc și stocare Mac: ce ocupă spațiu | MacDiskCleaner',
  metaDescription: 'Analiză gratuită a discului pe Mac: vezi ce ocupă spațiu ca o hartă colorată de dosare, găsește rapid fișierele mari și elimină-le în siguranță.',
  keywords: [
    'analiza disc mac',
    'analiza stocare mac',
    'ce ocupa spatiu pe mac',
    'verificare spatiu mac',
    'spatiu disc mac',
    'ce imi ocupa memoria pe mac',
    'harta stocare mac',
    'disk analyzer mac',
    'analiza stocare mac gratuit',
  ],
  breadcrumb: 'Analiza spațiului pe disc',
  h1: 'Vezi exact ce',
  h1Accent: 'ocupă spațiu pe Mac.',
  lead: 'MacDiskCleaner îți arată discul ca blocuri colorate, mari cât spațiul pe care îl ocupă. Descoperi cele mai mari dosare în câteva secunde, intri în ele și elimini ce nu îți trebuie, direct de pe hartă.',
  heroPoints: ['Scanare gratuită', 'Hartă vizuală a dosarelor', 'Ștergere de pe hartă', 'Apple Silicon și Intel'],
  imageAlt: 'Analiza de disc MacDiskCleaner arată utilizarea stocării Mac pe categorii',
  whatIsTitle: 'Ce este un analizor de disc pentru Mac?',
  whatIsText: 'Un analizor de disc (sau de stocare) scanează unitatea și arată cât spațiu ocupă fiecare dosar și fișier, ca să vezi dintr-o privire ce îți umple Mac-ul. Spre deosebire de ecranul Stocare din Configurări sistem, arată dosare reale, inclusiv cache-urile ascunse și elementele mari din „Date de sistem”, nu doar categorii generale.',
  featuresTitle: 'Tot ce îți trebuie ca să îți înțelegi stocarea',
  featuresLead: 'De la o privire de ansamblu până la singurul fișier care mănâncă 40 GB.',
  features: [
    {
      title: 'Harta Space Lens',
      text: 'Fiecare dosar este un bloc cât spațiul pe care îl ocupă. Dă clic ca să mărești și revino cu un clic.',
    },
    {
      title: 'Stocare pe categorii',
      text: 'Aplicații, documente, poze, fișiere de dezvoltare, cache și Date de sistem, fiecare cu dimensiunea reală.',
    },
    {
      title: 'Căutare de fișiere mari',
      text: 'Fișiere de peste 100 MB, 500 MB, 1 GB sau 5 GB, de la cel mai mare la cel mai mic.',
    },
    {
      title: 'Căutare în cuvinte simple',
      text: 'Scrie „clipuri video de peste 1 GB mai vechi de 6 luni” și primești imediat fișierele potrivite.',
    },
    {
      title: 'Elimină de pe hartă',
      text: 'Dă clic dreapta pe orice bloc ca să îl afișezi în Finder sau să îl muți la Coș după o confirmare.',
    },
    {
      title: 'Activitatea discului în timp real',
      text: 'Vezi viteza de citire și scriere și schimbările spațiului liber în timp real, în Monitor.',
    },
  ],
  stepsTitle: 'Află ce îți ocupă discul în trei pași',
  steps: [
    { title: 'Scanează', text: 'Deschide MacDiskCleaner și scanează discul de pornire sau orice dosar ales.' },
    {
      title: 'Explorează',
      text: 'Uită-te la cele mai mari blocuri din Space Lens sau sortează lista după dimensiune ca să vezi unde se duce spațiul.',
    },
    {
      title: 'Eliberează spațiu',
      text: 'Mută la Coș ce nu îți trebuie. Orice poate fi pus la loc până îl golești.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs alte analizoare de disc',
  compareLead: 'Cum se descurcă cu analiza discului aplicațiile comparate cel mai des.',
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
    { label: 'Hartă vizuală a dosarelor', values: [true, true, false, true] },
    { label: 'Ștergere de pe hartă', values: [true, true, false, true] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, true, false, 'Manual, pe hartă'] },
    { label: 'Căutare de fișiere duplicate', values: [true, true, false, false] },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Cum văd ce ocupă spațiu pe Mac?',
      a: 'Deschide meniul Apple → Configurări sistem → General → Stocare pentru un rezumat pe categorii. Pentru o vedere dosar cu dosar, folosește un analizor de disc precum MacDiskCleaner: îți arată fiecare dosar după dimensiune, ca să le vezi imediat pe cele mai mari și să le deschizi ca să găsești fișierele din ele.',
    },
    {
      q: 'Care este cel mai bun analizor de spațiu pe disc pentru Mac?',
      a: 'Alege unul care arată dosare reale și te lasă să acționezi în siguranță. MacDiskCleaner combină harta vizuală cu curățarea fișierelor mari, a duplicatelor și a fișierelor inutile: scanare gratuită și $12.99 o singură dată pentru curățare nelimitată. DaisyDisk este un analizor cunoscut, doar cu hartă, iar CleanMyMac include o hartă similară în abonament.',
    },
    {
      q: 'Există un analizor de disc gratuit pentru Mac?',
      a: 'Da. MacDiskCleaner se descarcă și scanează gratuit, fără limită de timp, iar harta, căutarea și lista fișierelor mari sunt toate gratuite. Poți și curăța gratuit până la 2 GB în total.',
    },
    {
      q: 'De ce sunt Date de sistem atât de mari pe Mac-ul meu?',
      a: 'Date de sistem includ cache-uri, jurnale, instantanee locale Time Machine, backupuri de iPhone și fișiere de suport. Un analizor de disc arată care dintre aceste dosare sunt mari. Ghidul nostru despre ștergerea Datelor de sistem explică ce părți pot fi eliminate în siguranță.',
    },
    {
      q: 'Un analizor de disc șterge singur fișiere?',
      a: 'Nu. MacDiskCleaner nu elimină niciodată nimic din proprie inițiativă. Tu alegi ce elimini, iar elementele ajung întâi la Coș, ca să le poți pune la loc.',
    },
    {
      q: 'Funcționează pe discuri externe?',
      a: 'Da. Poți scana orice dosar sau unitate conectată pe care macOS îi permite aplicației să o citească. Pentru rezultate complete în dosarul personal, permite Acces complet la disc când ți se cere.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Curățare stocare Mac' },
    { href: '/large-file-finder-mac', label: 'Găsește fișierele mari pe Mac' },
    { href: '/clear-system-data-mac', label: 'Cum ștergi Date de sistem pe Mac' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac-ul rămâne fără stocare? Cum rezolvi' },
    { href: '/mac-optimizer', label: 'Optimizare stocare Mac' },
  ],
  ctaTitle: 'Vezi ce îți umple Mac-ul',
  ctaText: 'Descarcă gratuit, scanează discul și vezi fiecare dosar după dimensiune. Fără cont.',
}
