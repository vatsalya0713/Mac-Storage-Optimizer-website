import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Da li je MacDiskCleaner bezbedan? Kako štiti vaše fajlove',
  metaDescription: 'MacDiskCleaner sve premešta u korpu, blokira zaštićene sistemske putanje, skenira lokalno bez slanja i objavljuje kontrolni zbir za svaku verziju.',
  breadcrumb: 'Bezbednost i privatnost',
  h1: 'Napravljeno da',
  h1Accent: 'zasluži poverenje.',
  lead: 'Aplikacija za čišćenje je korisna samo ako možete da joj poverite fajlove. Evo kako ih tačno MacDiskCleaner čuva.',
  promises: [
    {
      title: 'Sve prvo ide u korpu',
      text: 'Nijedan fajl se ne briše direktno. Čišćenje koristi korpu macOS-a, pa sve što uklonite možete da vratite dok je ne ispraznite.',
    },
    {
      title: 'Zaštićene putanje su zabranjene',
      text: 'Sistemski folderi, privezak ključeva, podešavanja i baze podataka o privatnosti su na strogom spisku blokiranih mesta. Svako brisanje se proverava neposredno pre izvršenja, bez obzira na to s kog ste ekrana krenuli.',
    },
    {
      title: 'Vi odobravate svako brisanje',
      text: 'Ništa se ne uklanja tajno. Nedavno korišćeni projekti, Xcode arhive i slične stavke nose oznaku „Review first” (prvo proverite) i nisu izabrani.',
    },
    {
      title: 'Skeniranje ostaje na vašem Macu',
      text: 'Nazivi fajlova, putanje i sadržaj analiziraju se lokalno i nikad se ne šalju. Jedini mrežni pozivi su aktivacija licence, plaćanje, provera ažuriranja i, u besplatnom planu, ukupna očišćena količina (jedan broj, bez podataka o fajlovima).',
    },
    {
      title: 'Vi birate šta se skenira',
      text: 'Izaberite ceo lični folder ili samo željene foldere. Rezultati se čuvaju samo na vašem Macu i možete da ih obrišete u svakom trenutku.',
    },
    {
      title: 'Proverena ažuriranja',
      text: 'Svaka verzija ima objavljen kontrolni zbir SHA-256. Ugrađeni alat za ažuriranje odbija da instalira preuzimanje koje se ne poklapa.',
    },
  ],
  sizeTitle: 'Zašto preuzimanje ima samo {size} MB?',
  sizeText: 'Zato što je to prava izvorna aplikacija. MacDiskCleaner je napisan u Swiftu i SwiftUI-ju, Appleovim sopstvenim jezicima za macOS, i direktno koristi ugrađene API-je za fajlove i korpu. Nema ugrađenog pregledača ni dodatnog okruženja za izvršavanje, pa je malo preuzimanje upravo ono što očekujete od usmerenog izvornog alata za Mac.',
  verifyTitle: 'Proverite preuzimanje',
  verifyText: 'Verzija {version}. Uporedite ovaj kontrolni zbir sa svojim fajlom pomoću komande za Terminal u nastavku.',
  notarizedNote: 'MacDiskCleaner se distribuira direktno s ovog sajta, potpisan Apple Developer ID-om i overen kod Applea. Svaku verziju pre objave proverava Appleova služba za overu, pa je macOS prepoznaje kao aplikaciju poznatog programera. Ažuriranja se instaliraju iz aplikacije, a svako preuzimanje se proverava prema kontrolnom zbiru SHA-256.',
  faq: [
    {
      q: 'Može li MacDiskCleaner da obriše sistemske fajlove?',
      a: 'Ne. Sistemski folderi, privezak ključeva, podešavanja i baze podataka o privatnosti su na spisku koji se proverava neposredno pre svakog brisanja, pa ne mogu da se uklone ni slučajno.',
    },
    {
      q: 'Mogu li da opozovem čišćenje?',
      a: 'Da. Sve se premešta u korpu, pa je otvorite i koristite Put Back (vrati) dok je ne ispraznite.',
    },
    {
      q: 'Da li joj treba Full Disk Access?',
      a: 'Nije obavezan. Bez njega skeniranja preskaču foldere koje macOS štiti (poput podataka Maila i Safarija). S njim vide i njih. Možete da ga dozvolite ili opozovete kad god želite u System Settings → Privacy & Security → Full Disk Access.',
    },
    {
      q: 'Koji podaci napuštaju moj Mac?',
      a: 'Samo licencni ključ i heširani ID uređaja pri aktivaciji, ukupna očišćena količina u besplatnom planu (jedan broj), stranica za plaćanje pri kupovini i provera verzije radi ažuriranja. Nazivi fajlova, putanje i sadržaj se ne šalju.',
    },
  ],
}
