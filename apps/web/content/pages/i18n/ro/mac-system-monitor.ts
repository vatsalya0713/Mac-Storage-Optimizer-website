import type { ToolCopy } from '@/content/pages/tools/types'

export const macSystemMonitorCopy: ToolCopy = {
  metaTitle: 'Monitor de sistem Mac: procesor, memorie, baterie | MacDiskCleaner',
  metaDescription: 'Monitor de sistem gratuit pentru Mac: procesor, presiunea memoriei, disc, rețea, starea bateriei și temperatură în timp real, widget în bara de meniu și alerte.',
  keywords: [
    'monitor sistem mac',
    'monitorizare procesor mac',
    'cpu in bara de meniu mac',
    'alternativa activity monitor mac',
    'verificare baterie macbook',
    'temperatura macbook',
    'verificare ram mac',
    'program monitorizare mac gratuit',
  ],
  breadcrumb: 'Monitor de sistem Mac',
  h1: 'Vezi ce face Mac-ul tău,',
  h1Accent: 'dintr-o privire.',
  lead: 'Monitorul MacDiskCleaner arată în timp real procesorul, presiunea memoriei, discul, rețeaua, starea bateriei și temperatura, ordonează aplicațiile care consumă cel mai mult și te avertizează înainte ca Mac-ul să încetinească sau să se umple, direct din bara de meniu.',
  heroPoints: ['Gratuit', 'Widget în bara de meniu', 'Alerte inteligente', 'Apple silicon și Intel'],
  imageAlt: 'Ecranul Monitor din MacDiskCleaner cu procesor, memorie, disc, rețea, baterie și aplicații principale în timp real',
  whatIsTitle: 'De ce să folosești un monitor de sistem pe Mac?',
  whatIsText: 'Monitor activitate arată fiecare proces, adică mult de citit când vrei doar să știi de ce face zgomot ventilatorul sau de ce e lent Mac-ul. Un monitor de sistem pune cifrele importante pe un singur ecran (procesor, presiunea memoriei, swap, activitatea discului, baterie și temperatură), indică aplicația din spatele lor și te anunță când ceva cere atenție.',
  featuresTitle: 'Tot ce contează, pe un singur ecran',
  featuresLead: 'Cifre în timp real, aplicațiile din spatele lor și un avertisment când e nevoie.',
  features: [
    {
      title: 'Procesor și memorie, în timp real',
      text: 'Procesorul împărțit între utilizator și sistem, memoria între aplicații, rezervată și comprimată, plus presiunea memoriei și swap-ul.',
    },
    {
      title: 'Disc și rețea',
      text: 'Citire și scriere pe disc și descărcare și încărcare în rețea, actualizate la fiecare 2 secunde.',
    },
    {
      title: 'Starea bateriei',
      text: 'Nivel de încărcare, stare de încărcare, număr de cicluri și starea bateriei pe un singur card.',
    },
    {
      title: 'Starea temperaturii',
      text: 'Normal, cald sau fierbinte dintr-o privire, cu alertă când Mac-ul se încinge.',
    },
    {
      title: 'Aplicații principale',
      text: 'Aplicațiile care consumă cel mai mult procesor, memorie sau disc. Versiunea gratuită arată primele 3; Pro le arată pe toate și te lasă să le închizi.',
      pro: true,
    },
    {
      title: 'Widget și alerte în bara de meniu',
      text: 'Spațiu liber, procesor, memorie sau baterie lângă ceas, plus alerte pentru memorie puțină, o aplicație care solicită procesorul, un Mac încins și un disc aproape plin.',
    },
  ],
  stepsTitle: 'Află de ce e lent Mac-ul în trei pași',
  steps: [
    {
      title: 'Deschide Monitor (Monitorizare)',
      text: 'Sau dă clic pe pictograma din bara de meniu pentru vederea rapidă.',
    },
    {
      title: 'Găsește cauza',
      text: 'Presiune mare a memoriei, un procesor ocupat sau un Mac încins și aplicația din spatele problemei.',
    },
    {
      title: 'Rezolvă',
      text: 'Închide aplicația, eliberează spațiu pe disc pentru swap sau elimină articolele de login inutile.',
    },
  ],
  compareTitle: 'Monitorizarea sistemului: MacDiskCleaner vs alte aplicații Mac',
  compareLead: 'O privire onestă asupra aplicațiilor comparate cel mai des.',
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
    { label: 'Presiunea memoriei în timp real', values: [true, true, false, false] },
    { label: 'Aplicațiile care folosesc cea mai multă memorie', values: [true, true, false, false] },
    { label: 'Alerte de memorie puțină', values: [true, true, false, false] },
    { label: 'Fără abonament', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Există un monitor de sistem gratuit pentru Mac?',
      a: 'Da. Monitorul MacDiskCleaner, widgetul din bara de meniu și alertele inteligente sunt gratuite. Pro ($12.99 o singură dată) adaugă istoric de 15 minute, toate aplicațiile din listă și închiderea aplicațiilor din Monitor.',
    },
    {
      q: 'Cum verific starea bateriei pe Mac?',
      a: 'Deschide Configurări sistem ▸ Baterie și dă clic pe butonul de informații de lângă starea bateriei sau deschide Monitor în MacDiskCleaner ca să vezi împreună nivelul de încărcare, numărul de cicluri și starea.',
    },
    {
      q: 'Cum văd procesorul și memoria în bara de meniu?',
      a: 'Activează widgetul în Settings ▸ Alerts & Menu Bar (Configurări ▸ Alerte și bara de meniu) din MacDiskCleaner și alege spațiu liber, procesor, memorie sau baterie lângă pictogramă.',
    },
    {
      q: 'De ce se încinge Mac-ul meu?',
      a: 'De obicei o singură aplicație ține procesorul ocupat: o filă de browser, un export video sau un proces ajutător blocat. Monitorul arată aplicația principală; închiderea sau repornirea ei răcește de regulă Mac-ul.',
    },
    {
      q: 'Monitorul îmi încetinește Mac-ul?',
      a: 'Nu. Citește contoarele sistemului la fiecare 2 secunde, ceea ce folosește o parte infimă din procesor.',
    },
  ],
  related: [
    { href: '/blog/see-ram-usage-mac-menu-bar', label: 'Vezi utilizarea RAM în bara de meniu' },
    { href: '/blog/find-app-slowing-down-mac', label: 'Ce aplicație îmi încetinește Mac-ul?' },
    { href: '/blog/what-is-draining-battery-mac', label: 'Ce îmi consumă bateria MacBook-ului?' },
    { href: '/blog/activity-monitor-alternative-mac', label: 'Alternativă la Monitor activitate' },
    { href: '/blog/mac-menu-bar-system-monitor', label: 'Ghid pentru monitorul din bara de meniu' },
    { href: '/mac-memory-cleaner', label: 'Curățare memorie Mac' },
    { href: '/blog/speed-up-mac', label: 'Cum accelerezi un Mac lent' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Cum eliberezi memorie pe Mac' },
  ],
  ctaTitle: 'Află de ce încetinește Mac-ul',
  ctaText: 'Descarcă gratuit și activează widgetul din bara de meniu. Fără cont.',
}
