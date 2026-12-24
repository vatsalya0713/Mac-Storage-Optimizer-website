import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Pomoć za MacDiskCleaner: postavljanje, čišćenje, licence',
  metaDescription: 'Kako postaviti MacDiskCleaner, sigurno čistiti, koristiti Auto-Clean, upozorenja i widget, aktivirati ili prenijeti licencu Pro i dobiti podršku.',
  breadcrumb: 'Pomoć',
  h1: 'MacDiskCleaner',
  h1Accent: 'Centar za pomoć',
  lead: 'Kratki odgovori o prvim koracima, sigurnom čišćenju, Auto-Cleanu, licenci Pro i rješavanju čestih problema.',
  topicsTitle: 'Pregled po temama',
  topics: [
    {
      id: 'start',
      title: 'Prvi koraci',
      summary: 'Instalacija, prvo skeniranje i Puni pristup disku.',
      items: [
        {
          q: 'Kako instalirati MacDiskCleaner?',
          a: 'Preuzmite ga s macdiskcleaner.com, otvorite preuzetu datoteku i povucite MacDiskCleaner u mapu Aplikacije. Otvorite ga odande; ako macOS pita želite li otvoriti aplikaciju preuzetu s interneta, kliknite Otvori.',
        },
        {
          q: 'Kako pokrenuti prvo skeniranje?',
          a: 'Na nadzornoj ploči kliknite Scan (Skeniraj) i odaberite što tražiti. Skeniranje je besplatno i neograničeno, a ništa se ne uklanja dok sami ne odlučite čistiti.',
        },
        {
          q: 'Moram li dopustiti Puni pristup disku?',
          a: 'Nije obavezno. Bez njega macOS skriva neke mape (Mail, Poruke, Safari i podatke nekih aplikacija), pa su rezultati manje potpuni. Za dopuštenje otvorite Postavke sustava → Privatnost i sigurnost → Puni pristup disku, uključite MacDiskCleaner, a zatim zatvorite i ponovno otvorite aplikaciju.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Sigurno čišćenje',
      summary: 'Što se uklanja i kako to vratiti.',
      items: [
        {
          q: 'Kamo idu uklonjene datoteke?',
          a: 'Sve što MacDiskCleaner ukloni najprije ide u Smeće. U rubnom stupcu otvorite Recently Deleted (Nedavno obrisano) da vidite što je uklonjeno i vratite stavke dok Smeće nije ispražnjeno.',
        },
        {
          q: 'Kako isprazniti Smeće?',
          a: 'U rubnom stupcu otvorite Trash (Smeće) da vidite koliko prostora zauzima i što je u njemu, zatim kliknite Empty Trash (Isprazni Smeće) i potvrdite. Pražnjenje trajno briše datoteke, pa najprije pogledajte Recently Deleted ako biste nešto mogli htjeti natrag.',
        },
        {
          q: 'Mogu li spriječiti da MacDiskCleaner dira neku mapu?',
          a: 'Da. U Settings (Postavke) dodajte mapu pod „Never touch these folders” (Nikad ne diraj ove mape). Nestat će iz rezultata i aplikacija je ne može ukloniti.',
        },
        {
          q: 'Je li sigurno čistiti predmemorije?',
          a: 'Da. Aplikacije ih po potrebi ponovno stvaraju. MacDiskCleaner nikad ne dira sistemske mape macOS-a, a prvo pokretanje aplikacije nakon čišćenja može biti tek nešto sporije.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, upozorenja i traka izbornika',
      summary: 'Automatsko čišćenje, obavijesti i widget.',
      items: [
        {
          q: 'Kako radi Auto-Clean?',
          a: 'Uključite ga u Settings → Auto-Clean (Postavke → Automatsko čišćenje) i odaberite svakih 7 dana ili mjesečno. Premješta u Smeće predmemorije aplikacija, zapisnike i stare privremene datoteke iz vaše osobne mape. Preskače otvorene aplikacije i sve što se mijenjalo u zadnjem danu, a dokumente, fotografije i sigurnosne kopije nikad ne dira. U besplatnom planu troši besplatnu količinu; u paketu Pro nema ograničenja.',
        },
        {
          q: 'Što su pametna upozorenja?',
          a: 'Kratke obavijesti kad je pokretački disk gotovo pun, memorije ponestaje, aplikacija minutama opterećuje procesor ili se Mac zagrijava. Sve ili samo jednu vrstu možete isključiti u Settings → Alerts & Menu Bar (Postavke → Upozorenja i traka izbornika).',
        },
        {
          q: 'Što prikazuje widget u traci izbornika i kako ga sakriti?',
          a: 'Kliknite ikonu za disk, procesor, memoriju, bateriju, mrežu i tri aplikacije koje najviše troše, uz gumbe Clean (Očisti) i Scan (Skeniraj). U Settings → Menu bar (Postavke → Traka izbornika) odaberite što se prikazuje pokraj ikone (slobodan prostor, procesor, memorija, baterija ili samo ikona) ili isključite widget. Zatvaranje zahtjevnih aplikacija iz ploče dio je paketa Pro.',
        },
        {
          q: 'Što je AI Data (AI podaci)?',
          a: 'Pronalazi AI modele, skupove podataka i predmemorije koje su preuzele aplikacije poput Hugging Facea, Ollame, LM Studija, Whispera, GPT4Alla, Jana i DiffusionBeeja, često desetke gigabajta. Svaka kartica kaže kako se modeli vraćaju, otvorene aplikacije se preskaču i sve najprije ide u Smeće. Appleovi modeli su prikazani, ali ih može ukloniti samo macOS.',
        },
        {
          q: 'Po čemu se besplatni nadzor razlikuje od onog u paketu Pro?',
          a: 'Svi dobivaju procesor, memoriju, disk, mrežu i bateriju uživo, s poviješću zadnje minute i prve tri aplikacije. Pro dodaje povijest od 5 i 15 minuta, sve pokrenute aplikacije, redanje po memoriji ili disku i zatvaranje zahtjevnih aplikacija.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro i licence',
      summary: 'Kupnja, aktivacija i prijenos licence.',
      items: [
        {
          q: 'Što uključuje besplatni plan?',
          a: 'Skeniranje cijelog Maca, sve zaslone s rezultatima, Auto-Clean, pametna upozorenja, widget u traci izbornika i nadzor uživo, uz ukupno do 2 GB čišćenja. Pro stoji $12.99 jednokratno, ukida ograničenje i dodaje deinstalaciju aplikacija, čišćenje privatnosti, upravitelj pokretanja, potpuni nadzor i zakazana skeniranja.',
        },
        {
          q: 'Platio/la sam. Kako otključati Pro?',
          a: 'Ako ste kupili iz aplikacije, Pro se sam otključa za nekoliko sekundi. Licencni ključ stiže i e-poštom: kliknite ikonu ključa u rubnom stupcu (ili Settings → License → Enter Key, odnosno Postavke → Licenca → Unesi ključ) i zalijepite ga.',
        },
        {
          q: 'Kako prebaciti licencu na novi Mac?',
          a: 'Na starom Macu otvorite Settings → License → Manage… (Postavke → Licenca → Upravljaj) i odaberite Deactivate on This Mac (Deaktiviraj na ovom Macu). Zatim unesite isti ključ na novom Macu. Ako starog Maca više nemate, pišite podršci i oslobodit ćemo ključ.',
        },
        {
          q: 'Mogu li dobiti povrat novca?',
          a: 'Da, u roku od 30 dana od kupnje. Pošaljite nam poruku sa stranice za kontakt (macdiskcleaner.com/contact), s e-adrese kojom ste kupili.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Rješavanje problema',
      summary: 'Česti problemi i brza rješenja.',
      items: [
        {
          q: 'Prozor za plaćanje se nije otvorio.',
          a: 'Provjerite imate li najnoviju inačicu (MacDiskCleaner → Check for Updates…, odnosno Provjeri ažuriranja). U prozoru za plaćanje možete kliknuti i Open in Browser (Otvori u pregledniku). Nakon plaćanja Pro se otključava automatski ili unesite ključ iz e-pošte.',
        },
        {
          q: 'Mapa izgleda prazno ili je malo rezultata.',
          a: 'macOS vjerojatno skriva zaštićene mape. Dopustite Puni pristup disku (pogledajte Prvi koraci) i ponovno skenirajte.',
        },
        {
          q: 'Kako ažurirati aplikaciju?',
          a: 'U traci izbornika odaberite MacDiskCleaner → Check for Updates… (Provjeri ažuriranja) ili uključite automatsku provjeru u Settings → Updates (Postavke → Ažuriranja).',
        },
        {
          q: 'Ažuriranje je zapelo na „Installing”. Što učiniti?',
          a: 'To se može dogoditi u inačicama 1.2.0–1.2.2. Pritisnite Option-Command-Esc, odaberite MacDiskCleaner i kliknite Prisilno zatvori. Ažuriranje se zatim samo dovrši.',
        },
        {
          q: 'Kako deinstalirati MacDiskCleaner?',
          a: 'Zatvorite ga i povucite iz Aplikacija u Smeće. Postavke i povijest skeniranja su u ~/Library/Application Support/MacStorageOptimizer, ako želite ukloniti i njih.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privatnost',
      summary: 'Što ostaje na vašem Macu.',
      items: [
        {
          q: 'Šalje li MacDiskCleaner moje datoteke?',
          a: 'Ne. Skeniranje i provjera duplikata odvijaju se na vašem Macu. Nazivi datoteka, putanje i sadržaj ne šalju se nikamo.',
        },
        {
          q: 'Što šalje anonimna statistika korištenja?',
          a: 'Jednom dnevno: anonimni ID instalacije, inačicu aplikacije i macOS-a, jezik aplikacije i to koristite li besplatnu verziju ili Pro. Isključite je u Settings → Privacy → „Share anonymous usage count” (Postavke → Privatnost → Dijeli anonimnu statistiku korištenja).',
        },
      ],
    },
  ],
  contactTitle: 'I dalje trebate pomoć?',
  contactText: 'Pišite nam i odgovorit će vam stvarna osoba, obično u roku od jednog radnog dana.',
  contactButton: 'Kontaktirajte podršku',
  guidesLink: 'Čitajte vodiče o pohrani',
}
