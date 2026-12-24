import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Este MacDiskCleaner sigur? Cum îți protejează fișierele',
  metaDescription: 'MacDiskCleaner mută totul la Coș, blochează căile de sistem protejate, scanează local fără încărcări și publică o sumă de control pentru fiecare versiune.',
  breadcrumb: 'Siguranță și confidențialitate',
  h1: 'Construit ca să fie',
  h1Accent: 'demn de încredere.',
  lead: 'O aplicație de curățare e utilă doar dacă îi poți încredința fișierele. Iată exact cum le protejează MacDiskCleaner.',
  promises: [
    {
      title: 'Totul ajunge întâi la Coș',
      text: 'Niciun fișier nu este șters direct. Curățarea folosește Coșul macOS, deci tot ce elimini poate fi pus la loc până îl golești.',
    },
    {
      title: 'Căile protejate sunt interzise',
      text: 'Dosarele de sistem, portcheiul, preferințele și bazele de date de confidențialitate sunt pe o listă de blocare strictă. Fiecare ștergere este verificată chiar înainte să aibă loc, indiferent din ce ecran ai dat clic.',
    },
    {
      title: 'Tu aprobi fiecare ștergere',
      text: 'Nimic nu se elimină fără să vezi. Proiectele folosite recent, arhivele Xcode și elementele similare sunt marcate „Review first” (Verifică întâi) și rămân neselectate.',
    },
    {
      title: 'Scanarea rămâne pe Mac-ul tău',
      text: 'Numele fișierelor, căile și conținutul sunt analizate local și nu sunt încărcate niciodată. Singurele apeluri de rețea sunt activarea licenței, plata, verificarea actualizărilor și, în planul gratuit, totalul spațiului curățat (un număr, fără detalii despre fișiere).',
    },
    {
      title: 'Tu alegi ce se scanează',
      text: 'Alege tot dosarul personal sau doar dosarele dorite. Rezultatele sunt păstrate doar pe Mac-ul tău și pot fi șterse oricând.',
    },
    {
      title: 'Actualizări verificate',
      text: 'Fiecare versiune publică o sumă de control SHA-256. Actualizatorul integrat refuză să instaleze o descărcare care nu corespunde.',
    },
  ],
  sizeTitle: 'De ce are descărcarea doar {size} MB?',
  sizeText: 'Pentru că este cu adevărat nativă. MacDiskCleaner este scris în Swift și SwiftUI, limbajele Apple pentru macOS, și apelează direct API-urile integrate pentru fișiere și Coș. Nu conține un motor de browser și niciun mediu de execuție atașat, așa că o descărcare mică este exact ce te aștepți de la un utilitar Mac nativ și bine țintit.',
  verifyTitle: 'Verifică descărcarea',
  verifyText: 'Versiunea {version}. Compară această sumă de control cu fișierul tău folosind comanda de Terminal de mai jos.',
  notarizedNote: 'MacDiskCleaner este distribuit direct de pe acest site, semnat cu Apple Developer ID și notarizat de Apple. Fiecare versiune este verificată de serviciul de notarizare Apple înainte de publicare, așa că macOS o recunoaște ca venind de la un dezvoltator identificat. Actualizările se instalează din aplicație, iar fiecare descărcare este verificată cu suma ei de control SHA-256.',
  faq: [
    {
      q: 'Poate MacDiskCleaner să șteargă fișiere de sistem?',
      a: 'Nu. Dosarele de sistem, portcheiul, preferințele și bazele de date de confidențialitate sunt pe o listă de blocare verificată imediat înaintea fiecărei ștergeri, deci nu pot fi eliminate nici măcar din greșeală.',
    },
    {
      q: 'Pot anula o curățare?',
      a: 'Da. Totul este mutat la Coș, deci poți deschide Coșul și folosi Pune înapoi până îl golești.',
    },
    {
      q: 'Are nevoie de Acces complet la disc?',
      a: 'Este opțional. Fără el, scanările sar peste dosarele protejate de macOS (cum ar fi datele Mail și Safari). Cu el, scanările le văd și pe acelea. Îl poți acorda sau retrage oricând din Configurări sistem → Intimitate și securitate → Acces complet la disc.',
    },
    {
      q: 'Ce date pleacă de pe Mac-ul meu?',
      a: 'Doar cheia ta de licență și un ID hardware sub formă de hash la activare, totalul spațiului curățat în planul gratuit (un singur număr), pagina de plată când cumperi și o verificare a versiunii pentru actualizări. Niciun nume de fișier, nicio cale și niciun conținut nu sunt trimise.',
    },
  ],
}
