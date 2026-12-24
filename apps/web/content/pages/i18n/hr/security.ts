import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Je li MacDiskCleaner siguran? Kako štiti vaše datoteke',
  metaDescription: 'MacDiskCleaner sve premješta u Smeće, blokira zaštićene sistemske putanje, skenira lokalno bez slanja i objavljuje kontrolni zbroj za svaku inačicu.',
  breadcrumb: 'Sigurnost i privatnost',
  h1: 'Izrađeno da',
  h1Accent: 'zasluži povjerenje.',
  lead: 'Aplikacija za čišćenje korisna je samo ako joj možete povjeriti datoteke. Evo kako ih točno MacDiskCleaner čuva.',
  promises: [
    {
      title: 'Sve najprije ide u Smeće',
      text: 'Nijedna se datoteka ne briše izravno. Čišćenje koristi macOS Smeće, pa sve što uklonite možete vratiti dok ga ne ispraznite.',
    },
    {
      title: 'Zaštićene putanje su zabranjene',
      text: 'Sistemske mape, privjesak ključeva, postavke i baze podataka o privatnosti na strogom su popisu blokiranih mjesta. Svako se brisanje provjerava neposredno prije izvršenja, bez obzira na to s kojeg ste zaslona krenuli.',
    },
    {
      title: 'Vi odobravate svako brisanje',
      text: 'Ništa se ne uklanja tajno. Nedavno korišteni projekti, Xcode arhive i slične stavke nose oznaku „Review first” (Najprije provjerite) i nisu odabrani.',
    },
    {
      title: 'Skeniranje ostaje na vašem Macu',
      text: 'Nazivi datoteka, putanje i sadržaj analiziraju se lokalno i nikad se ne šalju. Jedini mrežni pozivi su aktivacija licence, plaćanje, provjera ažuriranja i, u besplatnom planu, ukupna očišćena količina (jedan broj, bez podataka o datotekama).',
    },
    {
      title: 'Vi birate što se skenira',
      text: 'Odaberite cijelu osobnu mapu ili samo željene mape. Rezultati se čuvaju samo na vašem Macu i možete ih izbrisati u svakom trenutku.',
    },
    {
      title: 'Provjerena ažuriranja',
      text: 'Svaka inačica ima objavljen kontrolni zbroj SHA-256. Ugrađeni alat za ažuriranje odbija instalirati preuzimanje koje ne odgovara.',
    },
  ],
  sizeTitle: 'Zašto preuzimanje ima samo {size} MB?',
  sizeText: 'Zato što je stvarno izvorna aplikacija. MacDiskCleaner je napisan u Swiftu i SwiftUI-ju, Appleovim vlastitim jezicima za macOS, i izravno koristi ugrađene API-je za datoteke i Smeće. Nema ugrađenog pogona preglednika ni dodatnog okruženja za izvođenje, pa je malo preuzimanje upravo ono što očekujete od usmjerenog izvornog alata za Mac.',
  verifyTitle: 'Provjerite preuzimanje',
  verifyText: 'Inačica {version}. Usporedite ovaj kontrolni zbroj sa svojom datotekom pomoću naredbe za Terminal u nastavku.',
  notarizedNote: 'MacDiskCleaner se distribuira izravno s ove stranice, potpisan Apple Developer ID-om i ovjeren kod Applea. Svaku inačicu prije objave provjerava Appleova služba za ovjeru, pa je macOS prepoznaje kao aplikaciju poznatog razvojnog programera. Ažuriranja se instaliraju iz aplikacije, a svako se preuzimanje provjerava prema kontrolnom zbroju SHA-256.',
  faq: [
    {
      q: 'Može li MacDiskCleaner izbrisati sistemske datoteke?',
      a: 'Ne. Sistemske mape, privjesak ključeva, postavke i baze podataka o privatnosti na popisu su koji se provjerava neposredno prije svakog brisanja, pa ih nije moguće ukloniti ni slučajno.',
    },
    {
      q: 'Mogu li poništiti čišćenje?',
      a: 'Da. Sve se premješta u Smeće, pa ga otvorite i koristite Vrati dok ga ne ispraznite.',
    },
    {
      q: 'Treba li Puni pristup disku?',
      a: 'Nije obavezan. Bez njega skeniranja preskaču mape koje macOS štiti (poput podataka Maila i Safarija). S njim vide i njih. Možete ga dopustiti ili opozvati kad god želite u Postavke sustava → Privatnost i sigurnost → Puni pristup disku.',
    },
    {
      q: 'Koji podaci napuštaju moj Mac?',
      a: 'Samo licencni ključ i hashirani ID uređaja pri aktivaciji, ukupna očišćena količina u besplatnom planu (jedan broj), stranica za plaćanje pri kupnji i provjera inačice radi ažuriranja. Nazivi datoteka, putanje i sadržaj ne šalju se.',
    },
  ],
}
