import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs CleanMyMac (2026): $12.99 o dată sau abonament',
  metaDescription: 'MacDiskCleaner vs CleanMyMac, cu OnyX ca reper: abonament sau preț unic, versiuni gratuite, funcții, protecție antimalware și siguranță, comparate.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner vs CleanMyMac',
  lead: 'Două aplicații populare de curățare Mac cu modele de preț foarte diferite: abonament anual sau $12.99 o singură dată, plus OnyX, gratuit, ca reper. Iată o comparație onestă, față în față, ca să o alegi pe cea potrivită.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Preț',
      values: [
        'Versiune gratuită + Pro la $12.99 o singură dată',
        'Abonament (de la circa $39.95/an) sau o licență unică mai scumpă',
        'Gratuit',
      ],
    },
    {
      label: 'Opțiune gratuită',
      values: [
        'Gratuit pentru totdeauna: scanare completă + 2 GB de curățare',
        'Probă de 7 zile, apoi plan plătit',
        'Complet gratuit',
      ],
    },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true, true] },
    { label: 'Căutare de fișiere duplicate', values: [true, true, false] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, true, false] },
    { label: 'Dezinstalare de aplicații (elimină resturile)', values: ['Pro', true, false] },
    { label: 'Curățare pentru dezvoltatori (Xcode, node_modules…)', values: [true, 'Parțial', false] },
    { label: 'Scanare antimalware', values: [false, true, false] },
    { label: 'Scripturi avansate de întreținere a sistemului', values: [false, 'Unele', true] },
    { label: 'Interfață ghidată, prietenoasă cu începătorii', values: [true, true, false] },
    { label: 'Mută fișierele întâi la Coș', values: [true, true, 'Depinde de operațiune'] },
  ],
  tableNote: 'Prețurile concurenților sunt prețuri de listă aproximative și variază după regiune și promoții. Verifică prețul actual pe site-ul fiecărui producător.',
  differencesTitle: 'Diferențele principale',
  differences: [
    {
      title: 'Modelul de preț',
      text: 'CleanMyMac se vinde mai ales ca abonament anual; licența unică acoperă doar versiunea majoră curentă. OnyX este gratuit. MacDiskCleaner are o versiune gratuită care nu expiră și un singur upgrade Pro de $12.99, cu actualizări pe viață.',
    },
    {
      title: 'Domeniu',
      text: 'CleanMyMac este cea mai cuprinzătoare suită: curățare, scanare antimalware, instrumente de performanță și actualizarea aplicațiilor. MacDiskCleaner se concentrează pe stocare: fișiere inutile, duplicate, fișiere mari și vechi, cache de dezvoltare, dezinstalare și confidențialitate. OnyX este o trusă de întreținere pentru utilizatori experimentați.',
    },
    {
      title: 'Ușurință în folosire',
      text: 'CleanMyMac și MacDiskCleaner te ghidează și arată ce este fiecare element înainte să îl elimine. OnyX expune operațiuni de sistem puternice cu puține explicații, deci se potrivește celor care știu deja ce fac.',
    },
  ],
  verdictTitle: 'Pe care să o alegi?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Potrivit dacă vrei o aplicație axată pe stocare, fără abonament: o versiune gratuită pe care chiar o poți folosi, apoi $12.99 o singură dată.',
    },
    {
      name: 'CleanMyMac',
      text: 'Potrivit dacă vrei cel mai larg set de funcții, inclusiv scanare antimalware, și nu te deranjează o taxă anuală.',
    },
    {
      name: 'OnyX',
      text: 'Potrivit pentru utilizatori tehnici care vor instrumente manuale de întreținere gratuite și nu au nevoie de căutare de duplicate sau fișiere mari.',
    },
  ],
  faq: [
    {
      q: 'Este CleanMyMac mai bun decât OnyX?',
      a: 'Fac lucruri diferite. CleanMyMac este o aplicație plătită, ghidată, care face de toate și are scanare antimalware; OnyX este un utilitar gratuit de întreținere pentru utilizatori avansați. Dacă vrei în principal spațiu pe disc, o aplicație axată pe asta, cum e MacDiskCleaner, rezolvă pentru $12.99 o singură dată.',
    },
    {
      q: 'Există o alternativă gratuită la CleanMyMac?',
      a: 'Da. OnyX este complet gratuit, dar tehnic. MacDiskCleaner are o versiune gratuită fără limită de timp: scanezi tot și cureți până la 2 GB, apoi faci upgrade o singură dată, cu $12.99, dacă ai nevoie de mai mult.',
    },
    {
      q: 'CleanMyMac este un abonament?',
      a: 'În mare parte. MacPaw vinde CleanMyMac ca abonament anual și oferă și o licență unică, ce include actualizări doar pentru versiunea majoră curentă.',
    },
    {
      q: 'Pot folosi MacDiskCleaner și OnyX împreună?',
      a: 'Da. Mulți folosesc OnyX pentru întreținere ocazională și MacDiskCleaner ca să găsească și să elimine în siguranță fișierele care ocupă de fapt spațiul.',
    },
  ],
  ctaTitle: 'Încearcă MacDiskCleaner înainte să decizi',
  ctaText: 'Descărcare gratuită, fără cont. Vezi exact ce găsește pe Mac-ul tău.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner vs OnyX în detaliu' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner vs DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Cele mai bune aplicații gratuite de curățare Mac' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs DaisyDisk (2026): hartă a discului sau curățare',
  metaDescription: 'DaisyDisk ($9.99) îți cartografiază discul, iar tu ștergi manual; MacDiskCleaner găsește pentru tine fișiere inutile, duplicate și fișiere mari, cu versiune gratuită.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner vs DaisyDisk',
  lead: 'DaisyDisk desenează o hartă frumoasă a discului, apoi decizi tu ce ștergi. MacDiskCleaner caută el fișiere inutile, duplicate și fișiere mari și are o versiune cu adevărat gratuită.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Preț', values: ['Versiune gratuită + Pro la $12.99 o singură dată', '$9.99 o singură dată'] },
    { label: 'Opțiune gratuită', values: ['Scanezi tot + cureți până la 2 GB', 'Proba scanează, dar nu șterge'] },
    { label: 'Hartă vizuală interactivă a discului', values: [false, true] },
    { label: 'Răsfoire după dimensiunea dosarelor', values: ['Space Lens', true] },
    { label: 'Curățare de fișiere inutile și cache', values: [true, false] },
    { label: 'Căutare de fișiere duplicate', values: [true, false] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, 'Manual, pe hartă'] },
    { label: 'Dezinstalare de aplicații (elimină resturile)', values: ['Pro', false] },
    { label: 'Curățare pentru dezvoltatori (Xcode, node_modules…)', values: [true, false] },
    { label: 'Fișiere verificate înainte de ștergere', values: [true, true] },
  ],
  tableNote: 'Prețul DaisyDisk este de pe site-ul dezvoltatorului; o licență acoperă până la cinci Mac-uri personale.',
  differencesTitle: 'Diferențele principale',
  differences: [
    {
      title: 'Explorezi sau găsești',
      text: 'DaisyDisk este cel mai bun mod de a vedea unde s-a dus spațiul: harta lui circulară te lasă să intri în orice dosar. MacDiskCleaner caută în schimb tipuri concrete de risipă (duplicate, cache, descărcări vechi, date de dezvoltare) și ți le arată în liste.',
    },
    {
      title: 'Curățare',
      text: 'În DaisyDisk aduni elementele și le ștergi singur. MacDiskCleaner sugerează ce e sigur, marchează orice e riscant cu Review first (Verifică întâi) și mută totul la Coș.',
    },
    {
      title: 'Folosire gratuită',
      text: 'Versiunea de probă DaisyDisk scanează, dar nu șterge. Versiunea gratuită MacDiskCleaner scanează tot și curăță până la 2 GB în total, fără limită de timp.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk și MacDiskCleaner în practică',
    sections: [
      {
        h: 'Cum funcționează DaisyDisk',
        p: [
          'Alegi un disc, DaisyDisk îl scanează și desenează o hartă circulară. Fiecare inel este un nivel de dosare, iar mărimea fiecărui segment arată cât spațiu ocupă, deci un dosar prea mare sare în ochi. Dai clic ca să cobori, tragi ce nu mai vrei în zona de colectare de jos și ștergi elementele adunate la final.',
          'Este un mod excelent de a explora. Deciziile sunt însă toate ale tale: DaisyDisk arată că un dosar are 40 GB, nu și dacă poți elimina în siguranță ce conține.',
        ],
      },
      {
        h: 'Cum funcționează MacDiskCleaner',
        p: [
          'MacDiskCleaner pornește de la tipurile de risipă care umplu de obicei un Mac și le caută direct. Duplicatele sunt potrivite după conținut, deci găsește și copiile redenumite. Fișierele mari și vechi, descărcările uitate, fișierele inutile și cache-ul și datele de dezvoltare precum Xcode DerivedData, simulatoarele și node_modules au fiecare lista lor, cu dimensiuni și locații.',
          'Când elimini ceva, ajunge întâi la Coș și îl poți restaura din Recently Deleted (Șterse recent). Pentru o vedere dosar cu dosar, Space Lens ordonează dosarele după dimensiune, deși nu este o hartă circulară.',
        ],
      },
      {
        h: 'Unde are fiecare puncte slabe',
        p: [
          'DaisyDisk nu îți poate spune care două poze sunt identice sau ce cache se va reface singur, deci trebuie să știi la ce te uiți. MacDiskCleaner nu are harta vizuală din DaisyDisk, iar curățarea gratuită se oprește după 2 GB în total; scanarea rămâne gratuită.',
        ],
      },
      {
        h: 'Și Date de sistem?',
        p: [
          'Ambele aplicații vor arăta o cantitate mare de Date de sistem sau spațiu „ascuns” pe care nu o poți deschide pur și simplu. De obicei sunt cache-uri, jurnale, instantanee locale Time Machine și fișiere de suport. Niciuna nu ar trebui folosită ca să ștergi orbește dosare de sistem; ghidul nostru despre ștergerea Datelor de sistem explică ce poți elimina și cum.',
        ],
      },
    ],
  },
  verdictTitle: 'Pe care să o alegi?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Potrivit dacă vrei ca aplicația să găsească risipa pentru tine (duplicate, fișiere inutile, cache de dezvoltare) și să o elimine în siguranță.',
    },
    {
      name: 'DaisyDisk',
      text: 'Potrivit dacă îți place să explorezi discul vizual și preferi să decizi totul manual.',
    },
  ],
  faq: [
    {
      q: 'Ce face diferit DaisyDisk?',
      a: 'Punctul forte DaisyDisk este harta circulară interactivă a discului: explorezi dosarele vizual și ștergi manual. Nu caută automat duplicate, fișiere inutile sau resturi de aplicații.',
    },
    {
      q: 'Le pot folosi pe amândouă?',
      a: 'Sigur. Unii explorează stocarea cu DaisyDisk și folosesc MacDiskCleaner pentru detectarea automată a duplicatelor și a fișierelor inutile, plus eliminare sigură prin Coș.',
    },
    {
      q: 'MacDiskCleaner are o prezentare vizuală?',
      a: 'Da: ecranul Storage (Stocare) arată utilizarea pe categorii, iar Space Lens ordonează dosarele după dimensiune, ca să poți intra în ele. Nu este o hartă circulară ca la DaisyDisk.',
    },
    {
      q: 'DaisyDisk este gratuit?',
      a: 'DaisyDisk are o probă gratuită care îți scanează discul, dar ștergerea fișierelor cere licența de $9.99.',
    },
    {
      q: 'DaisyDisk găsește fișiere duplicate?',
      a: 'Nu. DaisyDisk arată cât spațiu ocupă dosarele și fișierele, dar nu compară conținutul lor. Căutarea de duplicate din MacDiskCleaner potrivește fișierele după conținut, deci prinde și copiile cu nume diferite.',
    },
    {
      q: 'Care e mai bun, DaisyDisk sau MacDiskCleaner?',
      a: 'Depinde cum îți place să lucrezi. Dacă vrei să explorezi discul vizual și să decizi totul singur, DaisyDisk e excelent. Dacă vrei ca aplicația să găsească pentru tine duplicate, fișiere inutile, descărcări vechi și date de dezvoltare, MacDiskCleaner se potrivește mai bine și îl poți încerca gratuit.',
    },
  ],
  ctaTitle: 'Lasă MacDiskCleaner să găsească risipa',
  ctaText: 'Descărcare gratuită: duplicate, fișiere inutile și fișiere mari dintr-o scanare.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Cum găsești fișierele mari pe Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: 'Cele mai bune aplicații de curățare a stocării Mac',
    },
    { href: '/clear-system-data-mac', label: 'Cum ștergi Date de sistem pe Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs OnyX (2026): ce aplicație gratuită ți se potrivește?',
  metaDescription: 'OnyX vs MacDiskCleaner: o trusă gratuită de întreținere pentru avansați sau o curățare ghidată cu căutare de duplicate și fișiere mari și versiune gratuită.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner vs OnyX',
  lead: 'OnyX este un utilitar de întreținere gratuit și puternic pentru utilizatori tehnici. MacDiskCleaner este ghidat și prietenos cu începătorii și găsește duplicatele și fișierele mari pe care OnyX nu le caută.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Preț', values: ['Versiune gratuită + Pro la $12.99 o singură dată', 'Gratuit'] },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true] },
    { label: 'Căutare de fișiere duplicate', values: [true, false] },
    { label: 'Căutare de fișiere mari și vechi', values: [true, false] },
    { label: 'Răsfoire după dimensiunea dosarelor', values: ['Space Lens', false] },
    { label: 'Dezinstalare de aplicații (elimină resturile)', values: ['Pro', false] },
    { label: 'Curățare pentru dezvoltatori (Xcode, node_modules…)', values: [true, false] },
    { label: 'Manager de articole de pornire', values: ['Pro', false] },
    { label: 'Scripturi de întreținere, reconstruirea Spotlight/Launch Services', values: [false, true] },
    { label: 'Configurări macOS ascunse', values: [false, true] },
    {
      label: 'O singură versiune pentru orice macOS recent',
      values: [true, 'Versiune separată pentru fiecare macOS'],
    },
    { label: 'Arată dinainte ce se va elimina', values: [true, 'Parțial'] },
  ],
  tableNote: 'OnyX este dezvoltat de Titanium Software, care publică o versiune anume pentru fiecare versiune majoră de macOS.',
  differencesTitle: 'Diferențele principale',
  differences: [
    {
      title: 'Scop',
      text: 'OnyX este o trusă de întreținere: rulează scripturi, reconstruiește baze de date și indexuri, curăță cache-uri și expune configurări ascunse. MacDiskCleaner este făcut ca să răspundă la întrebarea „ce îmi ocupă spațiul?” și să îl elibereze în siguranță.',
    },
    {
      title: 'Găsirea spațiului',
      text: 'MacDiskCleaner caută duplicate, fișiere mari și vechi, descărcări vechi, cache de dezvoltare și resturi de aplicații, cu dimensiunea fiecăruia. OnyX nu are căutare de duplicate sau de fișiere mari.',
    },
    {
      title: 'Cui i se potrivește',
      text: 'OnyX presupune că știi ce face fiecare operațiune. MacDiskCleaner explică fiecare element, marchează orice e riscant cu Review first (Verifică întâi) și mută totul la Coș.',
    },
  ],
  deepDive: {
    title: 'OnyX și MacDiskCleaner în practică',
    sections: [
      {
        h: 'La ce e bun OnyX',
        p: [
          'OnyX strălucește când macOS însuși o ia razna. Dacă Spotlight nu mai găsește fișiere, îi poți reconstrui indexul. Dacă meniul „Deschide cu” arată aplicații duble, poți reconstrui baza de date Launch Services. Mai poate rula operațiuni de întreținere macOS, curăța cache-ul de sistem și de utilizator și schimba configurări ascunse pentru Finder, Dock și capturi de ecran, care nu au comutator în Configurări sistem.',
          'Pentru că OnyX este făcut pentru câte o versiune macOS, descarcă varianta potrivită sistemului tău. La prima lansare propune verificarea structurii discului de pornire, iar unele operațiuni cer parola de administrator sau o repornire.',
        ],
      },
      {
        h: 'La ce e bun MacDiskCleaner',
        p: [
          'MacDiskCleaner răspunde la altă întrebare: ce îmi umple discul și ce pot elimina în siguranță? O scanare arată utilizarea pe categorii, iar Space Lens (harta spațiului) ordonează dosarele după dimensiune. Ecrane separate găsesc fișiere duplicate (după conținut, nu doar după nume), fișiere mari și vechi, descărcări uitate, fișiere inutile și cache, plus date de dezvoltare precum Xcode DerivedData, simulatoare și dosare node_modules.',
          'Fiecare element își arată dimensiunea și locația înainte să îl elimini, iar fișierele eliminate ajung întâi la Coș, deci le poți restaura din Recently Deleted (Șterse recent) dacă te răzgândești.',
        ],
      },
      {
        h: 'O notă despre curățarea cache-ului',
        p: [
          'Ambele aplicații pot curăța cache-ul, dar acesta se reface pe măsură ce folosești Mac-ul. Curățarea eliberează spațiu pentru o vreme și poate încetini puțin prima pornire a aplicațiilor. Pe majoritatea Mac-urilor, câștigul mare e în altă parte: poze și videoclipuri duplicate, programe de instalare și imagini de disc vechi, descărcări mari și date de build. Acolo depune MacDiskCleaner cel mai mult efort.',
        ],
      },
      {
        h: 'Le poți folosi pe amândouă?',
        p: [
          'Da, nu intră în conflict. O rutină rezonabilă este să folosești MacDiskCleaner când stocarea e pe terminate și să păstrezi OnyX pentru întreținerea ocazională, când ceva din macOS nu mai merge cum trebuie. Doar evită să cureți cache-ul în ambele aplicații în același moment.',
        ],
      },
    ],
  },
  verdictTitle: 'Pe care să o alegi?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Potrivit dacă vrei să recuperezi spațiu pe disc în siguranță, cu o scanare ghidată și o versiune gratuită care nu expiră.',
    },
    {
      name: 'OnyX',
      text: 'Potrivit dacă vrei întreținere și personalizare manuală, gratuită, a sistemului și te descurci cu opțiuni tehnice.',
    },
  ],
  faq: [
    {
      q: 'Este OnyX sigur de folosit?',
      a: 'OnyX este un utilitar gratuit vechi și cunoscut. Este sigur când e folosit cum trebuie, dar presupune că înțelegi fiecare operațiune; nu are o vedere ghidată de tipul „iată ce poți curăța în siguranță”.',
    },
    {
      q: 'OnyX găsește fișiere duplicate sau mari?',
      a: 'Nu. OnyX se concentrează pe întreținere, curățarea cache-ului și configurări. Ca să găsești duplicate și fișiere mari ai nevoie de alt instrument, cum ar fi MacDiskCleaner.',
    },
    {
      q: 'OnyX este gratuit?',
      a: 'Da, OnyX este gratuit. Descarcă-l numai de la dezvoltator, Titanium Software, și alege versiunea potrivită pentru macOS-ul tău.',
    },
    {
      q: 'De ce să plătesc MacDiskCleaner Pro dacă OnyX e gratuit?',
      a: 'S-ar putea să nu fie nevoie: versiunea gratuită scanează tot și curăță până la 2 GB. Pro ($12.99 o singură dată) elimină plafonul și adaugă dezinstalare ghidată, curățarea confidențialității, manager de pornire și scanări programate.',
    },
    {
      q: 'OnyX funcționează pe cel mai nou macOS?',
      a: 'OnyX publică o versiune separată pentru fiecare versiune majoră de macOS, iar una nouă poate apărea la ceva timp după ce Apple lansează un macOS nou. Verifică pe site-ul dezvoltatorului versiunea potrivită pentru Mac-ul tău. MacDiskCleaner este o singură aplicație pentru macOS 12 Monterey sau mai nou.',
    },
    {
      q: 'Pot folosi OnyX și MacDiskCleaner pe același Mac?',
      a: 'Da. Nu intră în conflict: folosește MacDiskCleaner ca să găsești și să elimini ce ocupă spațiu, iar OnyX pentru întreținere ocazională. Evită să cureți cache-ul în ambele în același timp.',
    },
  ],
  ctaTitle: 'Vezi ce nu îți poate arăta OnyX',
  ctaText: 'Descărcare gratuită: găsești duplicate, fișiere mari și resturi dintr-o scanare.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Cele mai bune aplicații gratuite de curățare Mac' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Cum cureți fișierele inutile pe Mac' },
  ],
}
