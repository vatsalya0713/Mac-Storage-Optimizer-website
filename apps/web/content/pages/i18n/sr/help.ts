import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Pomoć za MacDiskCleaner: podešavanje, čišćenje, licence',
  metaDescription: 'Kako da podesite MacDiskCleaner, bezbedno čistite, koristite Auto-Clean, upozorenja i vidžet, aktivirate ili prenesete licencu Pro i dobijete podršku.',
  breadcrumb: 'Pomoć',
  h1: 'MacDiskCleaner',
  h1Accent: 'Centar za pomoć',
  lead: 'Kratki odgovori o prvim koracima, bezbednom čišćenju, Auto-Cleanu, licenci Pro i rešavanju čestih problema.',
  topicsTitle: 'Pregled po temama',
  topics: [
    {
      id: 'start',
      title: 'Prvi koraci',
      summary: 'Instalacija, prvo skeniranje i Full Disk Access.',
      items: [
        {
          q: 'Kako da instaliram MacDiskCleaner?',
          a: 'Preuzmite ga sa macdiskcleaner.com, otvorite preuzeti fajl i prevucite MacDiskCleaner u folder Applications (aplikacije). Otvorite ga odande; ako macOS pita da li želite da otvorite aplikaciju preuzetu s interneta, kliknite na Open (otvori).',
        },
        {
          q: 'Kako da pokrenem prvo skeniranje?',
          a: 'Na kontrolnoj tabli kliknite na Scan (skeniraj) i izaberite šta da se traži. Skeniranje je besplatno i neograničeno, a ništa se ne uklanja dok sami ne odlučite da čistite.',
        },
        {
          q: 'Moram li da dozvolim Full Disk Access?',
          a: 'Nije obavezno. Bez njega macOS skriva neke foldere (Mail, Messages, Safari i podatke nekih aplikacija), pa su rezultati manje potpuni. Za dozvolu otvorite System Settings → Privacy & Security → Full Disk Access (sistemska podešavanja → privatnost i bezbednost → pun pristup disku), uključite MacDiskCleaner, a zatim zatvorite i ponovo otvorite aplikaciju.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Bezbedno čišćenje',
      summary: 'Šta se uklanja i kako da to vratite.',
      items: [
        {
          q: 'Kuda idu uklonjeni fajlovi?',
          a: 'Sve što MacDiskCleaner ukloni prvo ide u korpu. U bočnoj traci otvorite Recently Deleted (nedavno obrisano) da vidite šta je uklonjeno i vratite stavke dok korpa nije ispražnjena.',
        },
        {
          q: 'Kako da ispraznim korpu?',
          a: 'U bočnoj traci otvorite Trash (korpa) da vidite koliko prostora zauzima i šta je u njoj, zatim kliknite na Empty Trash (isprazni korpu) i potvrdite. Pražnjenje trajno briše fajlove, pa prvo pogledajte Recently Deleted ako biste nešto mogli da poželite nazad.',
        },
        {
          q: 'Mogu li da sprečim da MacDiskCleaner dira neki folder?',
          a: 'Da. U Settings (podešavanja) dodajte folder pod „Never touch these folders” (nikad ne diraj ove foldere). Nestaće iz rezultata i aplikacija ne može da ga ukloni.',
        },
        {
          q: 'Da li je bezbedno čistiti keš?',
          a: 'Da. Aplikacije ga po potrebi ponovo prave. MacDiskCleaner nikad ne dira sistemske foldere macOS-a, a prvo pokretanje aplikacije posle čišćenja može da bude tek malo sporije.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, upozorenja i traka menija',
      summary: 'Automatsko čišćenje, obaveštenja i vidžet.',
      items: [
        {
          q: 'Kako radi Auto-Clean?',
          a: 'Uključite ga u Settings → Auto-Clean (podešavanja → automatsko čišćenje) i izaberite na 7 dana ili mesečno. Premešta u korpu keš aplikacija, logove i stare privremene fajlove iz vašeg ličnog foldera. Preskače otvorene aplikacije i sve što se menjalo u poslednjem danu, a dokumente, fotografije i rezervne kopije nikad ne dira. U besplatnom planu troši besplatnu količinu; u paketu Pro nema ograničenja.',
        },
        {
          q: 'Šta su pametna upozorenja?',
          a: 'Kratka obaveštenja kad je disk za pokretanje skoro pun, memorije ponestaje, aplikacija minutima opterećuje procesor ili se Mac greje. Sva ili samo jednu vrstu možete da isključite u Settings → Alerts & Menu Bar (podešavanja → upozorenja i traka menija).',
        },
        {
          q: 'Šta prikazuje vidžet u traci menija i kako da ga sakrijem?',
          a: 'Kliknite na ikonu za disk, procesor, memoriju, bateriju, mrežu i tri aplikacije koje najviše troše, uz dugmad Clean (očisti) i Scan (skeniraj). U Settings → Menu bar (podešavanja → traka menija) izaberite šta se prikazuje pored ikone (slobodan prostor, procesor, memorija, baterija ili samo ikona) ili isključite vidžet. Zatvaranje zahtevnih aplikacija iz panela je deo paketa Pro.',
        },
        {
          q: 'Šta je AI Data (AI podaci)?',
          a: 'Pronalazi AI modele, skupove podataka i keš koje su preuzele aplikacije poput Hugging Facea, Ollame, LM Studija, Whispera, GPT4Alla, Jana i DiffusionBeeja, često desetine gigabajta. Svaka kartica kaže kako se modeli vraćaju, otvorene aplikacije se preskaču i sve prvo ide u korpu. Appleovi modeli su prikazani, ali može da ih ukloni samo macOS.',
        },
        {
          q: 'Po čemu se besplatno praćenje razlikuje od onog u paketu Pro?',
          a: 'Svi dobijaju procesor, memoriju, disk, mrežu i bateriju uživo, sa istorijom poslednjeg minuta i prve tri aplikacije. Pro dodaje istoriju od 5 i 15 minuta, sve pokrenute aplikacije, ređanje po memoriji ili disku i zatvaranje zahtevnih aplikacija.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro i licence',
      summary: 'Kupovina, aktivacija i prenos licence.',
      items: [
        {
          q: 'Šta obuhvata besplatni plan?',
          a: 'Skeniranje celog Maca, sve ekrane s rezultatima, Auto-Clean, pametna upozorenja, vidžet u traci menija i praćenje uživo, uz ukupno do 2 GB čišćenja. Pro košta $12.99 jednokratno, ukida ograničenje i dodaje deinstalaciju aplikacija, čišćenje privatnosti, upravljanje pokretanjem, potpuno praćenje i zakazana skeniranja.',
        },
        {
          q: 'Platio/la sam. Kako da otključam Pro?',
          a: 'Ako ste kupili iz aplikacije, Pro se sam otključava za nekoliko sekundi. Licencni ključ stiže i mejlom: kliknite na ikonu ključa u bočnoj traci (ili Settings → License → Enter Key, odnosno podešavanja → licenca → unesi ključ) i nalepite ga.',
        },
        {
          q: 'Kako da prebacim licencu na nov Mac?',
          a: 'Na starom Macu otvorite Settings → License → Manage… (podešavanja → licenca → upravljaj) i izaberite Deactivate on This Mac (deaktiviraj na ovom Macu). Zatim unesite isti ključ na novom Macu. Ako starog Maca više nemate, pišite podršci i oslobodićemo ključ.',
        },
        {
          q: 'Mogu li da dobijem povraćaj novca?',
          a: 'Da, u roku od 30 dana od kupovine. Pošaljite nam poruku sa stranice za kontakt (macdiskcleaner.com/contact), s mejl adrese s koje ste kupili.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Rešavanje problema',
      summary: 'Česti problemi i brza rešenja.',
      items: [
        {
          q: 'Prozor za plaćanje se nije otvorio.',
          a: 'Proverite da li imate najnoviju verziju (MacDiskCleaner → Check for Updates…, odnosno proveri ažuriranja). U prozoru za plaćanje možete i da kliknete na Open in Browser (otvori u pregledaču). Posle plaćanja Pro se otključava automatski ili unesite ključ iz mejla.',
        },
        {
          q: 'Folder izgleda prazno ili je malo rezultata.',
          a: 'macOS verovatno skriva zaštićene foldere. Dozvolite Full Disk Access (pogledajte Prvi koraci) i ponovo skenirajte.',
        },
        {
          q: 'Kako da ažuriram aplikaciju?',
          a: 'U traci menija izaberite MacDiskCleaner → Check for Updates… (proveri ažuriranja) ili uključite automatsku proveru u Settings → Updates (podešavanja → ažuriranja).',
        },
        {
          q: 'Ažuriranje se zaglavilo na „Installing”. Šta da uradim?',
          a: 'To može da se desi u verzijama 1.2.0–1.2.2. Pritisnite Option-Command-Esc, izaberite MacDiskCleaner i kliknite na Force Quit (prinudno zatvori). Ažuriranje se zatim samo završi.',
        },
        {
          q: 'Kako da deinstaliram MacDiskCleaner?',
          a: 'Zatvorite ga i prevucite iz foldera Applications u korpu. Podešavanja i istorija skeniranja su u ~/Library/Application Support/MacStorageOptimizer, ako želite da uklonite i njih.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privatnost',
      summary: 'Šta ostaje na vašem Macu.',
      items: [
        {
          q: 'Da li MacDiskCleaner šalje moje fajlove?',
          a: 'Ne. Skeniranje i provera duplikata odvijaju se na vašem Macu. Nazivi fajlova, putanje i sadržaj ne šalju se nikuda.',
        },
        {
          q: 'Šta šalje anonimna statistika korišćenja?',
          a: 'Jednom dnevno: anonimni ID instalacije, verziju aplikacije i macOS-a, jezik aplikacije i to da li koristite besplatnu verziju ili Pro. Isključite je u Settings → Privacy → „Share anonymous usage count” (podešavanja → privatnost → deli anonimnu statistiku korišćenja).',
        },
      ],
    },
  ],
  contactTitle: 'I dalje vam treba pomoć?',
  contactText: 'Pišite nam i odgovoriće vam stvarna osoba, obično u roku od jednog radnog dana.',
  contactButton: 'Kontaktirajte podršku',
  guidesLink: 'Čitajte vodiče o prostoru na disku',
}
