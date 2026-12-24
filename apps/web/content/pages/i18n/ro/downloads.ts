import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Descarcă MacDiskCleaner pentru Mac: gratuit, Apple Silicon și Intel',
  metaDescription: 'Descarcă cea mai nouă versiune MacDiskCleaner: o aplicație universală gratuită pentru Mac-uri Apple Silicon și Intel cu macOS 12+. Fără cont, sumă de control SHA-256.',
  breadcrumb: 'Descărcare',
  h1: 'O singură descărcare.',
  h1Accent: 'Pentru orice Mac.',
  lead: 'MacDiskCleaner vine ca o singură aplicație universală, compilată nativ atât pentru Apple Silicon, cât și pentru Intel. Nu ai de ales o versiune; rulează rapid pe orice Mac ai avea.',
  versionLine: 'Versiunea {version} · {size} MB · lansată pe {date}',
  whatsNew: 'Noutăți',
  verify: 'Verifică suma de control',
  recommended: 'RECOMANDAT · SEMNAT ȘI NOTARIZAT DE APPLE',
  dmgTitle: 'Descarcă și instalează în 3 pași',
  dmgText: 'Semnat cu Apple Developer ID și notarizat de Apple. Deschide descărcarea, trage MacDiskCleaner în Aplicații și pornește-l. Nu ai nevoie de Terminal sau de parola de administrator.',
  dmgButton: 'Descarcă MacDiskCleaner',
  steps: [
    {
      title: 'Descărcare',
      text: 'Dă clic pe butonul de mai sus. Fișierul universal are circa 8 MB și merge pe Apple Silicon și Intel.',
    },
    {
      title: 'Trage în Aplicații',
      text: 'Deschide fișierul descărcat și trage MacDiskCleaner peste dosarul Aplicații.',
    },
    {
      title: 'Deschide-l',
      text: 'Pornește-l din Aplicații sau Launchpad. macOS poate cere o singură dată să confirmi o aplicație de pe internet. Dă clic pe Deschide.',
    },
  ],
  trust: '<b>Notarizat de Apple.</b> Fiecare versiune este verificată de serviciul de notarizare Apple înainte de publicare. Actualizările se instalează din aplicație și sunt verificate cu o sumă de control publicată.',
  terminalTitle: 'Preferi Terminalul?',
  terminalText: 'O singură linie descarcă ultima versiune, verifică suma de control SHA-256 publicată, o instalează în Aplicații și o deschide. Util când configurezi mai multe Mac-uri.',
  terminalHint: 'Deschide Terminal (Aplicații → Utilitare), lipește și apasă Return.',
  viewScript: 'Vezi scriptul',
  reqTitle: 'Cerințe de sistem',
  requirements: [
    'macOS 12 Monterey sau mai nou',
    'Apple Silicon (M1 sau mai nou) sau procesor Intel',
    'Circa 50 MB de spațiu liber pe disc',
    'Fără cont și fără înregistrare',
  ],
  afterTitle: 'După instalare: prima scanare',
  afterSteps: [
    {
      title: 'Permite Acces complet la disc (opțional)',
      text: 'macOS ascunde unele dosare, cum ar fi Safari, Mail și datele unor aplicații, până permiți accesul. Aplicația afișează un anunț cu butonul Open Settings (Deschide Configurări). Nimic nu este încărcat și poți sări peste acest pas.',
    },
    {
      title: 'Pornește o scanare',
      text: 'Panoul principal și ecranul Storage (Stocare) arată pe categorii ce îți ocupă discul. Space Lens (harta spațiului) ordonează dosarele după dimensiune, ca să vezi unde s-a dus spațiul.',
    },
    {
      title: 'Verifică ce a găsit',
      text: 'Uită-te la duplicate, fișiere mari și vechi, descărcări vechi, fișiere inutile și date de dezvoltare. Fiecare element are dimensiunea și locația afișate, iar tu decizi ce dispare.',
    },
    {
      title: 'Curăță în siguranță',
      text: 'Fișierele eliminate ajung întâi la Coș. Te-ai răzgândit? Restaurează-le din Recently Deleted (Șterse recent). Versiunea gratuită curăță până la 2 GB în total.',
    },
  ],
  faq: [
    {
      q: 'Descărcarea este gratuită?',
      a: 'Da. Descărcarea este gratuită, iar versiunea gratuită nu expiră niciodată: scanezi tot și cureți până la 2 GB în total fără costuri. Pro este un upgrade opțional de $12.99, plătit o singură dată.',
    },
    {
      q: 'Ce versiune îmi trebuie pentru un Mac cu cip M sau Intel?',
      a: 'Există una singură. Aplicația este un binar universal cu cod nativ pentru Apple Silicon și Intel, deci aceeași descărcare rulează nativ pe ambele.',
    },
    {
      q: 'Mă va avertiza macOS când o deschid?',
      a: 'MacDiskCleaner este semnat cu Apple Developer ID și notarizat de Apple, deci nu vei vedea avertismente despre un dezvoltator neidentificat sau o aplicație care nu poate fi verificată. La prima deschidere, macOS îți cere să confirmi o aplicație descărcată de pe internet, ceea ce e normal pentru aplicațiile din afara App Store. Dă clic pe Deschide.',
    },
    {
      q: 'Cum actualizez MacDiskCleaner?',
      a: 'Aplicația caută automat actualizări și le instalează cu un clic, așa că nu trebuie să o descarci din nou de pe site.',
    },
    {
      q: 'Cum o dezinstalez?',
      a: 'Închide aplicația și trage MacDiskCleaner din Aplicații la Coș. Configurările ei sunt în ~/Library/Application Support/MacStorageOptimizer și pot fi eliminate la fel.',
    },
    {
      q: 'Este sigur să descarc MacDiskCleaner?',
      a: 'Da. Fiecare versiune este semnată cu Apple Developer ID și notarizată de Apple, iar suma de control SHA-256 este publicată pe pagina Securitate. Descărcarea conține doar aplicația: fără reclame, fără programe adăugate și fără cont.',
    },
    {
      q: 'Are nevoie de Acces complet la disc?',
      a: 'Nu, este opțional. Fără el, aplicația scanează în continuare dosarele tale de utilizator, dar macOS ascunde unele locații, cum ar fi datele Safari și Mail. Poți permite accesul mai târziu din anunțul din aplicație sau din Configurări sistem › Intimitate și securitate › Acces complet la disc.',
    },
    {
      q: 'O pot instala pe mai multe Mac-uri?',
      a: 'Da. Versiunea gratuită poate fi instalată pe oricâte Mac-uri. O licență Pro ($12.99) se activează pe un Mac, iar planul Family ($24.99) pe până la cinci.',
    },
  ],
}
