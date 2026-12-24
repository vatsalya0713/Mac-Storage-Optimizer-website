import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Preuzmite MacDiskCleaner za Mac besplatno: Apple Silicon i Intel',
  metaDescription: 'Preuzmite najnoviji MacDiskCleaner: besplatna univerzalna aplikacija za Mac sa Apple Silicon i Intel čipom, macOS 12+. Bez naloga, uz kontrolni zbir SHA-256.',
  breadcrumb: 'Preuzimanje',
  h1: 'Jedno preuzimanje.',
  h1Accent: 'Za svaki Mac.',
  lead: 'MacDiskCleaner dolazi kao jedna univerzalna aplikacija, izvorno prevedena i za Apple Silicon i za Intel. Ne morate da birate verziju; brzo radi na svakom Macu koji imate.',
  versionLine: 'Verzija {version} · {size} MB · objavljeno {date}',
  whatsNew: 'Šta je novo',
  verify: 'Proverite kontrolni zbir',
  recommended: 'PREPORUČENO · POTPISANO I OVERENO KOD APPLEA',
  dmgTitle: 'Preuzmite i instalirajte u 3 koraka',
  dmgText: 'Potpisano Apple Developer ID-om i overeno kod Applea. Otvorite preuzimanje, prevucite MacDiskCleaner u Applications (aplikacije) i pokrenite ga. Ne trebaju vam Terminal ni administratorska lozinka.',
  dmgButton: 'Preuzmi MacDiskCleaner',
  steps: [
    {
      title: 'Preuzimanje',
      text: 'Kliknite na dugme iznad. Univerzalni fajl ima oko 8 MB i radi na Apple Silicon i Intel računarima.',
    },
    {
      title: 'Prevucite u Applications',
      text: 'Otvorite preuzeti fajl i prevucite MacDiskCleaner na folder Applications.',
    },
    {
      title: 'Otvorite je',
      text: 'Pokrenite je iz foldera Applications ili iz Launchpada. macOS može jednom da traži potvrdu za aplikaciju s interneta. Kliknite na Open (otvori).',
    },
  ],
  trust: '<b>Overeno kod Applea.</b> Svaku verziju pre objave proverava Appleova služba za overu. Ažuriranja se instaliraju iz aplikacije i proveravaju prema objavljenom kontrolnom zbiru.',
  terminalTitle: 'Draži vam je Terminal?',
  terminalText: 'Jedan red preuzima najnoviju verziju, proverava objavljeni kontrolni zbir SHA-256, instalira je u Applications i otvara. Zgodno kad podešavate više Mac računara.',
  terminalHint: 'Otvorite Terminal (Applications → Utilities), nalepite i pritisnite Return.',
  viewScript: 'Pogledajte skriptu',
  reqTitle: 'Zahtevi sistema',
  requirements: [
    'macOS 12 Monterey ili noviji',
    'Apple Silicon (M1 i noviji) ili Intel procesor',
    'Oko 50 MB slobodnog prostora na disku',
    'Bez naloga i registracije',
  ],
  afterTitle: 'Posle instalacije: prvo skeniranje',
  afterSteps: [
    {
      title: 'Dozvolite Full Disk Access (nije obavezno)',
      text: 'macOS skriva neke foldere, poput podataka Safarija, Maila i pojedinih aplikacija, dok ne dozvolite Full Disk Access (pun pristup disku). Aplikacija prikazuje obaveštenje s dugmetom Open Settings (otvori podešavanja). Ništa se nikuda ne šalje i ovaj korak možete da preskočite.',
    },
    {
      title: 'Pokrenite skeniranje',
      text: 'Kontrolna tabla i ekran Storage (prostor) pokazuju po kategorijama šta zauzima disk. Space Lens (mapa diska) ređa foldere po veličini, pa vidite kuda je prostor otišao.',
    },
    {
      title: 'Pregledajte šta je pronađeno',
      text: 'Pregledajte duplikate, velike i stare fajlove, stara preuzimanja, nepotrebne fajlove i razvojne podatke. Uz svaku stavku stoje veličina i mesto, a vi odlučujete šta odlazi.',
    },
    {
      title: 'Čistite bezbedno',
      text: 'Uklonjeni fajlovi prvo idu u korpu. Predomislili ste se? Vratite ih iz Recently Deleted (nedavno obrisano). Besplatna verzija čisti do ukupno 2 GB.',
    },
  ],
  faq: [
    {
      q: 'Da li je preuzimanje besplatno?',
      a: 'Da. Preuzimanje je besplatno i besplatna verzija nikad ne ističe: skenirate sve i čistite do ukupno 2 GB bez troška. Pro je neobavezna nadogradnja za $12.99, jednokratno.',
    },
    {
      q: 'Koja verzija mi treba za Mac sa M čipom ili Intelom?',
      a: 'Postoji samo jedna. Aplikacija je univerzalna i sadrži izvorni kod za Apple Silicon i Intel, pa isto preuzimanje izvorno radi na oba.',
    },
    {
      q: 'Da li će me macOS upozoriti pri otvaranju?',
      a: 'MacDiskCleaner je potpisan Apple Developer ID-om i overen kod Applea, pa nećete videti upozorenja o nepoznatom programeru ili aplikaciji koja ne može da se proveri. Pri prvom otvaranju macOS traži potvrdu za aplikaciju preuzetu s interneta, što je normalno za aplikacije van prodavnice App Store. Kliknite na Open (otvori).',
    },
    {
      q: 'Kako da ažuriram MacDiskCleaner?',
      a: 'Aplikacija sama proverava ažuriranja i instalira ih jednim klikom, pa ne morate ponovo da je preuzimate sa sajta.',
    },
    {
      q: 'Kako da je deinstaliram?',
      a: 'Zatvorite aplikaciju i prevucite MacDiskCleaner iz foldera Applications u korpu. Njena podešavanja su u ~/Library/Application Support/MacStorageOptimizer i možete da ih uklonite na isti način.',
    },
    {
      q: 'Da li je bezbedno preuzeti MacDiskCleaner?',
      a: 'Da. Svaka verzija je potpisana Apple Developer ID-om i overena kod Applea, a kontrolni zbir SHA-256 objavljen je na stranici Bezbednost. Preuzimanje sadrži samo aplikaciju: bez reklama, dodatnog softvera i naloga.',
    },
    {
      q: 'Da li joj treba Full Disk Access?',
      a: 'Ne, nije obavezan. Bez njega aplikacija i dalje skenira vaše foldere, ali macOS skriva neka mesta, poput podataka Safarija i Maila. Pristup možete da dozvolite kasnije iz obaveštenja u aplikaciji ili u System Settings › Privacy & Security › Full Disk Access.',
    },
    {
      q: 'Mogu li da je instaliram na više Mac računara?',
      a: 'Da. Besplatnu verziju možete da instalirate na koliko god Mac računara želite. Licenca Pro ($12.99) aktivira se na jednom Macu, a plan Family ($24.99) na najviše pet.',
    },
  ],
}
