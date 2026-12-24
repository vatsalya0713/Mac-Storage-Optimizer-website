import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Dezinstalare aplicații Mac, cu tot cu resturi | MacDiskCleaner',
  metaDescription: 'Dezinstalează complet aplicațiile Mac: MacDiskCleaner găsește cache-ul, preferințele, containerele și fișierele de suport rămase și le elimină odată cu aplicația.',
  keywords: [
    'dezinstalare aplicatii mac',
    'dezinstalare programe mac',
    'cum dezinstalez o aplicatie pe mac',
    'dezinstalare completa mac',
    'stergere resturi aplicatii mac',
    'cum sterg aplicatii de pe macbook',
    'program dezinstalare mac',
  ],
  breadcrumb: 'Dezinstalare pentru Mac',
  h1: 'Dezinstalează aplicații Mac',
  h1Accent: 'și tot ce lasă în urmă.',
  lead: 'Când tragi o aplicație la Coș, cache-ul, preferințele și fișierele ei de suport rămân pe Mac. MacDiskCleaner găsește aceste resturi, arată fiecare cu dimensiunea lui și le elimină odată cu aplicația.',
  heroPoints: ['Găsește fișierele rămase', 'Arată întâi fiecare fișier', 'Eliminare prin Coș', 'Apple Silicon și Intel'],
  imageAlt: 'Ecranul de dezinstalare MacDiskCleaner cu o aplicație, versiunea, data ultimei deschideri și fișierele rămase, grupate în Application Support, Caches, Preferences și Logs',
  whatIsTitle: 'Ce este un instrument de dezinstalare pentru Mac?',
  whatIsText: 'Elimină o aplicație împreună cu fișierele create în afara pachetului ei: în Application Support, Caches, Preferences, Containers, Group Containers și Logs. Când tragi o aplicație la Coș, se elimină doar aplicația, deci resturile se pot aduna în timp la gigaocteți.',
  featuresTitle: 'O dezinstalare curată, fișier cu fișier',
  featuresLead: 'Vezi cât ocupă de fapt o aplicație înainte să o elimini.',
  features: [
    {
      title: 'Dimensiunea completă a aplicației',
      text: 'Fiecare aplicație își arată totalul „aplicație + date”, ca să știi cât recuperezi de fapt.',
    },
    {
      title: 'Găsirea resturilor',
      text: 'Fișiere din Application Support, Caches, Preferences, Containers, Group Containers și Logs, potrivite după numele aplicației și identificatorul pachetului.',
    },
    {
      title: 'Alege ce dispare',
      text: 'Resturile sunt grupate pe tipuri, cu locație și dimensiune. Debifează ce vrei să păstrezi sau elimină doar resturile ca să resetezi o aplicație.',
    },
    {
      title: 'Găsește aplicațiile nefolosite',
      text: 'Filtrează după Unused (Nefolosite, nedeschise de 90 de zile) sau Large (Mari, 1 GB sau mai mult), sortează după nume sau dimensiune și vezi când a fost deschisă ultima dată fiecare aplicație.',
    },
    {
      title: 'Întâi la Coș',
      text: 'Aplicația și fișierele ei ajung la Coș, deci le poți pune la loc până îl golești.',
    },
    {
      title: 'Aplicațiile Apple sunt protejate',
      text: 'Aplicațiile Apple integrate nu apar în listă, deci nu pot fi eliminate din greșeală. Fiecare fișier trece și prin aceeași verificare de siguranță ca în restul aplicației.',
    },
  ],
  stepsTitle: 'Dezinstalează complet o aplicație în trei pași',
  steps: [
    {
      title: 'Alege aplicația',
      text: 'Deschide Uninstaller (Dezinstalare) și alege o aplicație. Folosește Unused, Large sau câmpul de căutare ca să le găsești pe cele care merită eliminate.',
    },
    {
      title: 'Verifică resturile',
      text: 'Vezi versiunea, locația, data ultimei deschideri și fiecare fișier de suport, cache și preferință, grupate pe tipuri.',
    },
    {
      title: 'Dezinstalează',
      text: 'Dă clic pe Uninstall… (Dezinstalează) și confirmă. Aplicația și fișierele selectate se mută împreună la Coș.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs alte metode de dezinstalare',
  compareLead: 'Cum dezinstalează aplicațiile comparate cel mai des.',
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
    { label: 'Dezinstalare de aplicații (elimină resturile)', values: ['Pro', true, false, false] },
    { label: 'Arată fiecare rest înainte de eliminare', values: [true, true, false, false] },
    { label: 'Curățare de fișiere inutile și cache', values: [true, true, true, false] },
    { label: 'Căutare de fișiere duplicate', values: [true, true, false, false] },
    { label: 'Scanare antimalware', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Cum dezinstalez complet o aplicație pe Mac?',
      a: 'Închide aplicația, trage-o din Aplicații la Coș, apoi elimină-i resturile din ~/Library: Application Support, Caches, Preferences, Containers, Group Containers și Logs. Instrumentul de dezinstalare MacDiskCleaner găsește aceste fișiere și le elimină odată cu aplicația, dintr-un singur pas.',
    },
    {
      q: 'Dacă trag o aplicație la Coș, se dezinstalează?',
      a: 'Se elimină aplicația, dar nu și fișierele create în dosarul Bibliotecă. Cache-ul, preferințele și fișierele de suport rămân pe Mac până le ștergi.',
    },
    {
      q: 'Dezinstalarea este gratuită?',
      a: 'Dezinstalarea aplicațiilor face parte din Pro ($12.99 o singură dată). În versiunea gratuită, panoul principal arată totuși câte aplicații ai și cât spațiu ocupă împreună cu datele lor.',
    },
    {
      q: 'Pot dezinstala aplicațiile Apple integrate?',
      a: 'Nu. Aplicațiile care fac parte din macOS, cum ar fi Safari, sunt protejate de sistem, iar MacDiskCleaner nu le elimină.',
    },
    {
      q: 'Ce aplicații găsește?',
      a: 'Aplicațiile din dosarul Aplicații și din dosarul tău personal de aplicații, inclusiv cele aflate cu un dosar mai adânc. Aplicațiile Apple sunt omise, iar MacDiskCleaner nu se poate dezinstala singur cât timp rulează.',
    },
    {
      q: 'Pot reseta o aplicație fără să o dezinstalez?',
      a: 'Da. Debifează aplicația și lasă selectate resturile, apoi dă clic pe Remove Selected… (Elimină selecția). Aplicația rămâne instalată și pornește de la zero, ca la prima deschidere.',
    },
    {
      q: 'Ce fac dacă elimin ceva din greșeală?',
      a: 'Totul ajunge întâi la Coș. Deschide Coșul în Finder, selectează elementele și alege Pune înapoi.',
    },
    {
      q: 'Este sigur să șterg fișierele rămase?',
      a: 'Pentru o aplicație eliminată, da; sunt cache-ul, configurările și datele ei. Dacă s-ar putea să o reinstalezi și vrei să păstrezi configurările, debifează dosarele Preferences și Application Support înainte de dezinstalare.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Fișiere care nu se șterg pe Mac' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Cum dezinstalezi aplicații pe Mac' },
    { href: '/mac-cleaner', label: 'Aplicație de curățare Mac' },
    { href: '/mac-optimizer', label: 'Optimizare stocare Mac' },
  ],
  ctaTitle: 'Elimină aplicațiile complet',
  ctaText: 'Descarcă gratuit și vezi cât spațiu ocupă de fapt fiecare aplicație cu resturile ei.',
}
