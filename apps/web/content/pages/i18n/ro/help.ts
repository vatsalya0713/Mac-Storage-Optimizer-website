import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Ajutor MacDiskCleaner: configurare, curățare, Auto-Clean, licențe',
  metaDescription: 'Cum configurezi MacDiskCleaner, cureți în siguranță, folosești Auto-Clean, alertele și widgetul, activezi sau muți o licență Pro și primești asistență.',
  breadcrumb: 'Ajutor',
  h1: 'MacDiskCleaner',
  h1Accent: 'Centru de ajutor',
  lead: 'Răspunsuri scurte despre primii pași, curățare sigură, Auto-Clean, licența Pro și rezolvarea problemelor frecvente.',
  topicsTitle: 'Caută după subiect',
  topics: [
    {
      id: 'start',
      title: 'Primii pași',
      summary: 'Instalare, prima scanare și Acces complet la disc.',
      items: [
        {
          q: 'Cum instalez MacDiskCleaner?',
          a: 'Descarcă-l de pe macdiskcleaner.com, deschide fișierul descărcat și trage MacDiskCleaner în dosarul Aplicații. Deschide-l de acolo; dacă macOS întreabă dacă deschizi o aplicație descărcată de pe internet, dă clic pe Deschide.',
        },
        {
          q: 'Cum fac prima scanare?',
          a: 'Dă clic pe Scan (Scanează) în panoul principal și alege ce să caute. Scanarea este gratuită și nelimitată și nu se elimină nimic până nu alegi tu să cureți.',
        },
        {
          q: 'Trebuie să permit Acces complet la disc?',
          a: 'Este opțional. Fără el, macOS ascunde unele dosare (Mail, Mesaje, Safari și datele unor aplicații), deci rezultatele sunt mai puțin complete. Ca să îl permiți, deschide Configurări sistem → Intimitate și securitate → Acces complet la disc, activează MacDiskCleaner, apoi închide și redeschide aplicația.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Curățare în siguranță',
      summary: 'Ce se elimină și cum anulezi.',
      items: [
        {
          q: 'Unde ajung fișierele eliminate?',
          a: 'Tot ce elimină MacDiskCleaner ajunge întâi la Coș. Deschide Recently Deleted (Șterse recent) din bara laterală ca să vezi ce s-a eliminat și să pui elemente la loc, cât timp coșul nu a fost golit.',
        },
        {
          q: 'Cum golesc coșul?',
          a: 'Deschide Trash (Coș) din bara laterală ca să vezi cât spațiu ocupă și ce conține, apoi dă clic pe Empty Trash (Golește coșul) și confirmă. Golirea șterge fișierele definitiv, așa că verifică întâi Recently Deleted dacă s-ar putea să vrei ceva înapoi.',
        },
        {
          q: 'Pot să îi interzic lui MacDiskCleaner un dosar?',
          a: 'Da. În Settings (Configurări), adaugă dosarul la „Never touch these folders” (Nu atinge niciodată aceste dosare). Nu mai apare în rezultate și aplicația nu îl poate elimina.',
        },
        {
          q: 'Este sigur să curăț cache-ul?',
          a: 'Da. Aplicațiile își refac cache-ul la nevoie. MacDiskCleaner nu atinge niciodată dosarele de sistem macOS, iar prima lansare a unei aplicații după curățare poate fi doar puțin mai lentă.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, alerte și bara de meniu',
      summary: 'Curățare automată, notificări și widgetul.',
      items: [
        {
          q: 'Cum funcționează Auto-Clean?',
          a: 'Activează-l din Settings → Auto-Clean (Configurări → Curățare automată) și alege la fiecare 7 zile sau lunar. Mută la Coș cache-ul aplicațiilor, jurnalele și fișierele temporare vechi din dosarul tău personal. Sare peste aplicațiile deschise și peste tot ce s-a modificat în ultima zi și nu atinge niciodată documentele, pozele sau backupurile. În planul gratuit folosește limita de curățare gratuită; în Pro nu are limită.',
        },
        {
          q: 'Ce sunt alertele inteligente?',
          a: 'Notificări scurte când discul de pornire e aproape plin, memoria e pe terminate, o aplicație ține procesorul ocupat minute în șir sau Mac-ul se încinge. Le poți opri pe toate sau doar un tip din Settings → Alerts & Menu Bar (Configurări → Alerte și bara de meniu).',
        },
        {
          q: 'Ce arată widgetul din bara de meniu și cum îl ascund?',
          a: 'Dă clic pe pictogramă ca să vezi discul, procesorul, memoria, bateria, rețeaua și cele trei aplicații care consumă cel mai mult, plus butoanele Clean (Curăță) și Scan (Scanează). În Settings → Menu bar (Configurări → Bara de meniu) alegi ce apare lângă pictogramă (spațiu liber, procesor, memorie, baterie sau doar pictograma) sau oprești widgetul. Închiderea aplicațiilor solicitante din panou face parte din Pro.',
        },
        {
          q: 'Ce este AI Data (Date AI)?',
          a: 'Găsește modele AI, seturi de date și cache descărcate de aplicații precum Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan și DiffusionBee, adesea zeci de gigaocteți. Fiecare card spune cum revin modelele, aplicațiile deschise sunt omise și totul ajunge întâi la Coș. Modelele Apple sunt afișate, dar numai macOS le poate elimina.',
        },
        {
          q: 'Care e diferența dintre monitorul gratuit și cel Pro?',
          a: 'Toți primesc în timp real procesorul, memoria, discul, rețeaua și bateria, cu istoricul ultimului minut și primele trei aplicații. Pro adaugă istoric de 5 și 15 minute, toate aplicațiile deschise, sortare după memorie sau disc și închiderea aplicațiilor solicitante.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro și licențe',
      summary: 'Cumpărarea, activarea și mutarea licenței.',
      items: [
        {
          q: 'Ce include planul gratuit?',
          a: 'Scanarea întregului Mac, toate ecranele de rezultate, Auto-Clean, alerte inteligente, widgetul din bara de meniu și monitorul în timp real, plus până la 2 GB de curățare în total. Pro costă $12.99 o singură dată, elimină limita și adaugă dezinstalarea aplicațiilor, curățarea confidențialității, managerul de pornire, monitorul complet și scanările programate.',
        },
        {
          q: 'Am plătit. Cum deblochez Pro?',
          a: 'Dacă ai cumpărat din aplicație, Pro se deblochează singur în câteva secunde. Cheia de licență îți vine și pe e-mail: dă clic pe pictograma cu cheie din bara laterală (sau Settings → License → Enter Key, adică Configurări → Licență → Introdu cheia) și lipește-o.',
        },
        {
          q: 'Cum îmi mut licența pe un Mac nou?',
          a: 'Pe Mac-ul vechi, deschide Settings → License → Manage… (Configurări → Licență → Gestionează) și alege Deactivate on This Mac (Dezactivează pe acest Mac). Apoi introdu aceeași cheie pe Mac-ul nou. Dacă nu mai ai Mac-ul vechi, scrie echipei de asistență și eliberăm cheia.',
        },
        {
          q: 'Pot primi banii înapoi?',
          a: 'Da, în 30 de zile de la cumpărare. Trimite-ne un mesaj de pe pagina de contact (macdiskcleaner.com/contact), de la adresa de e-mail folosită la cumpărare.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Depanare',
      summary: 'Probleme frecvente și soluții rapide.',
      items: [
        {
          q: 'Fereastra de plată nu s-a deschis.',
          a: 'Asigură-te că ai cea mai nouă versiune (MacDiskCleaner → Check for Updates…, adică Caută actualizări). În fereastra de plată poți da clic și pe Open in Browser (Deschide în browser). După plată, Pro se deblochează automat sau poți introduce cheia din e-mail.',
        },
        {
          q: 'Un dosar apare gol sau sunt puține rezultate.',
          a: 'Probabil macOS ascunde dosarele protejate. Permite Acces complet la disc (vezi Primii pași) și scanează din nou.',
        },
        {
          q: 'Cum actualizez aplicația?',
          a: 'Alege MacDiskCleaner → Check for Updates… (Caută actualizări) din bara de meniu sau activează verificarea automată în Settings → Updates (Configurări → Actualizări).',
        },
        {
          q: 'Actualizarea rămâne la „Installing”. Ce pot face?',
          a: 'Se poate întâmpla la versiunile 1.2.0–1.2.2. Apasă Option-Command-Esc, alege MacDiskCleaner și dă clic pe Închide forțat aplicația. Actualizarea se termină apoi singură.',
        },
        {
          q: 'Cum dezinstalez MacDiskCleaner?',
          a: 'Închide-l, apoi trage-l din Aplicații la Coș. Configurările și istoricul scanărilor sunt în ~/Library/Application Support/MacStorageOptimizer, dacă vrei să le elimini și pe ele.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Confidențialitate',
      summary: 'Ce rămâne pe Mac-ul tău.',
      items: [
        {
          q: 'MacDiskCleaner îmi încarcă fișierele undeva?',
          a: 'Nu. Scanarea și verificarea duplicatelor au loc pe Mac-ul tău. Numele fișierelor, căile și conținutul nu sunt trimise nicăieri.',
        },
        {
          q: 'Ce trimite statistica anonimă de utilizare?',
          a: 'O dată pe zi: un ID anonim de instalare, versiunea aplicației și a macOS, limba aplicației și dacă folosești versiunea gratuită sau Pro. O dezactivezi din Settings → Privacy → „Share anonymous usage count” (Configurări → Confidențialitate → Partajează statistica anonimă de utilizare).',
        },
      ],
    },
  ],
  contactTitle: 'Tot ai nevoie de ajutor?',
  contactText: 'Scrie-ne și îți răspunde un om real, de obicei într-o zi lucrătoare.',
  contactButton: 'Contactează asistența',
  guidesLink: 'Citește ghidurile de stocare',
}
