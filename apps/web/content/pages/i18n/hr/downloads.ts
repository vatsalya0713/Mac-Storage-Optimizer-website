import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Preuzmite MacDiskCleaner za Mac besplatno: Apple Silicon i Intel',
  metaDescription: 'Preuzmite najnoviji MacDiskCleaner: besplatna univerzalna aplikacija za Mac s Apple Siliconom i Intelom, macOS 12+. Bez računa, uz kontrolni zbroj SHA-256.',
  breadcrumb: 'Preuzimanje',
  h1: 'Jedno preuzimanje.',
  h1Accent: 'Za svaki Mac.',
  lead: 'MacDiskCleaner dolazi kao jedna univerzalna aplikacija, izvorno prevedena i za Apple Silicon i za Intel. Ne morate birati inačicu; brzo radi na svakom Macu koji imate.',
  versionLine: 'Inačica {version} · {size} MB · objavljeno {date}',
  whatsNew: 'Što je novo',
  verify: 'Provjerite kontrolni zbroj',
  recommended: 'PREPORUČENO · POTPISANO I OVJERENO KOD APPLEA',
  dmgTitle: 'Preuzmite i instalirajte u 3 koraka',
  dmgText: 'Potpisano Apple Developer ID-om i ovjereno kod Applea. Otvorite preuzimanje, povucite MacDiskCleaner u Aplikacije i pokrenite ga. Ne trebate Terminal ni administratorsku lozinku.',
  dmgButton: 'Preuzmi MacDiskCleaner',
  steps: [
    {
      title: 'Preuzimanje',
      text: 'Kliknite gumb iznad. Univerzalna datoteka ima oko 8 MB i radi na Apple Siliconu i Intelu.',
    },
    {
      title: 'Povucite u Aplikacije',
      text: 'Otvorite preuzetu datoteku i povucite MacDiskCleaner na mapu Aplikacije.',
    },
    {
      title: 'Otvorite je',
      text: 'Pokrenite je iz Aplikacija ili Launchpada. macOS može jednom tražiti potvrdu za aplikaciju s interneta. Kliknite Otvori.',
    },
  ],
  trust: '<b>Ovjereno kod Applea.</b> Svaku inačicu prije objave provjerava Appleova služba za ovjeru. Ažuriranja se instaliraju iz aplikacije i provjeravaju prema objavljenom kontrolnom zbroju.',
  terminalTitle: 'Draži vam je Terminal?',
  terminalText: 'Jedan redak preuzima najnoviju inačicu, provjerava objavljeni kontrolni zbroj SHA-256, instalira je u Aplikacije i otvara. Zgodno kad postavljate više Mac računala.',
  terminalHint: 'Otvorite Terminal (Aplikacije → Uslužni programi), zalijepite i pritisnite Return.',
  viewScript: 'Pogledajte skriptu',
  reqTitle: 'Zahtjevi sustava',
  requirements: [
    'macOS 12 Monterey ili noviji',
    'Apple Silicon (M1 i noviji) ili Intelov procesor',
    'Oko 50 MB slobodnog prostora na disku',
    'Bez računa i registracije',
  ],
  afterTitle: 'Nakon instalacije: prvo skeniranje',
  afterSteps: [
    {
      title: 'Dopustite Puni pristup disku (nije obavezno)',
      text: 'macOS skriva neke mape, poput podataka Safarija, Maila i pojedinih aplikacija, dok ne dopustite pristup. Aplikacija prikazuje obavijest s gumbom Open Settings (Otvori postavke). Ništa se nikamo ne šalje i ovaj korak možete preskočiti.',
    },
    {
      title: 'Pokrenite skeniranje',
      text: 'Nadzorna ploča i zaslon Storage (Pohrana) pokazuju po kategorijama što zauzima disk. Space Lens (karta diska) reda mape po veličini, pa vidite kamo je prostor otišao.',
    },
    {
      title: 'Pregledajte što je pronađeno',
      text: 'Pregledajte duplikate, velike i stare datoteke, stara preuzimanja, nepotrebne datoteke i razvojne podatke. Uz svaku stavku stoje veličina i mjesto, a vi odlučujete što odlazi.',
    },
    {
      title: 'Čistite sigurno',
      text: 'Uklonjene datoteke najprije idu u Smeće. Predomislili ste se? Vratite ih iz Recently Deleted (Nedavno obrisano). Besplatna verzija čisti do ukupno 2 GB.',
    },
  ],
  faq: [
    {
      q: 'Je li preuzimanje besplatno?',
      a: 'Da. Preuzimanje je besplatno i besplatna verzija nikad ne istječe: skenirate sve i čistite do ukupno 2 GB bez troška. Pro je neobavezna nadogradnja za $12.99, jednokratno.',
    },
    {
      q: 'Koju inačicu trebam za Mac s M-čipom ili Intelom?',
      a: 'Postoji samo jedna. Aplikacija je univerzalna i sadrži izvorni kod za Apple Silicon i Intel, pa isto preuzimanje izvorno radi na oba.',
    },
    {
      q: 'Hoće li me macOS upozoriti pri otvaranju?',
      a: 'MacDiskCleaner je potpisan Apple Developer ID-om i ovjeren kod Applea, pa nećete vidjeti upozorenja o neprepoznatom razvojnom programeru ili aplikaciji koju nije moguće provjeriti. Pri prvom otvaranju macOS traži potvrdu za aplikaciju preuzetu s interneta, što je normalno za aplikacije izvan trgovine App Store. Kliknite Otvori.',
    },
    {
      q: 'Kako ažurirati MacDiskCleaner?',
      a: 'Aplikacija sama provjerava ažuriranja i instalira ih jednim klikom, pa je ne morate ponovno preuzimati s weba.',
    },
    {
      q: 'Kako je deinstalirati?',
      a: 'Zatvorite aplikaciju i povucite MacDiskCleaner iz Aplikacija u Smeće. Njezine postavke su u ~/Library/Application Support/MacStorageOptimizer i možete ih ukloniti na isti način.',
    },
    {
      q: 'Je li sigurno preuzeti MacDiskCleaner?',
      a: 'Da. Svaka inačica potpisana je Apple Developer ID-om i ovjerena kod Applea, a kontrolni zbroj SHA-256 objavljen je na stranici Sigurnost. Preuzimanje sadrži samo aplikaciju: bez oglasa, dodatnog softvera i računa.',
    },
    {
      q: 'Treba li Puni pristup disku?',
      a: 'Ne, nije obavezan. Bez njega aplikacija i dalje skenira vaše mape, ali macOS skriva neka mjesta, poput podataka Safarija i Maila. Pristup možete dopustiti kasnije iz obavijesti u aplikaciji ili u Postavke sustava › Privatnost i sigurnost › Puni pristup disku.',
    },
    {
      q: 'Mogu li je instalirati na više Mac računala?',
      a: 'Da. Besplatnu verziju možete instalirati na koliko god Mac računala želite. Licenca Pro ($12.99) aktivira se na jednom Macu, a plan Family ($24.99) na najviše pet.',
    },
  ],
}
