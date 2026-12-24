import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i CleanMyMac (2026): $12.99 una vegada o subscripció',
  metaDescription: 'MacDiskCleaner i CleanMyMac, amb OnyX com a referència: subscripció o preu únic, versió gratuïta, funcions, protecció contra programari maliciós i seguretat.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner i CleanMyMac',
  lead: "Dos netejadors populars per al Mac amb preus molt diferents: una subscripció anual o $12.99 una vegada, amb l'OnyX gratuït com a referència. Aquí tens una comparativa honesta per triar el que et convé.",
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Preu',
      values: [
        'Versió gratuïta + Pro $12.99 una vegada',
        "Subscripció (des d'uns $39.95 l'any) o llicència única més cara",
        'Gratuït',
      ],
    },
    {
      label: 'Opció gratuïta',
      values: [
        'Gratuït per sempre: anàlisi completa + 2 GB de neteja',
        'Prova de 7 dies, després pla de pagament',
        'Totalment gratuït',
      ],
    },
    { label: 'Neteja de brossa i memòria cau', values: [true, true, true] },
    { label: "Cercador d'arxius duplicats", values: [true, true, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, true, false] },
    { label: "Desinstal·lador d'apps (elimina les restes)", values: ['Pro', true, false] },
    { label: 'Neteja per a desenvolupadors (Xcode, node_modules…)', values: [true, 'Parcial', false] },
    { label: 'Anàlisi de programari maliciós', values: [false, true, false] },
    { label: 'Scripts avançats de manteniment del sistema', values: [false, 'Alguns', true] },
    { label: 'Interfície guiada per a principiants', values: [true, true, false] },
    { label: 'Trasllada els arxius primer a la paperera', values: [true, true, 'Depèn de la tasca'] },
  ],
  tableNote: 'Els preus de la competència són orientatius i varien segons la regió i les promocions. Consulta el preu actual al web de cada fabricant.',
  differencesTitle: 'Diferències principals',
  differences: [
    {
      title: 'Model de preus',
      text: 'CleanMyMac es ven sobretot com a subscripció anual; la llicència única només cobreix la versió principal actual. OnyX és gratuït. MacDiskCleaner té una versió gratuïta que no caduca i una millora a Pro per $12.99, amb actualitzacions per sempre.',
    },
    {
      title: 'Abast',
      text: "CleanMyMac és el paquet més ampli: neteja, anàlisi de programari maliciós, eines de rendiment i actualització d'apps. MacDiskCleaner se centra en l'emmagatzematge: brossa, duplicats, arxius grans i antics, memòria cau de desenvolupament, desinstal·lació i privacitat. OnyX és una eina de manteniment per a usuaris experts.",
    },
    {
      title: "Facilitat d'ús",
      text: "CleanMyMac i MacDiskCleaner et guien i mostren què és cada ítem abans d'eliminar-lo. OnyX ofereix operacions potents del sistema amb poques explicacions, i va bé a qui ja sap el que fa.",
    },
  ],
  verdictTitle: 'Quin has de triar?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: "Bona opció si vols una app d'emmagatzematge sense subscripció: una versió gratuïta que serveix de debò i després $12.99 una vegada.",
    },
    {
      name: 'CleanMyMac',
      text: "Bona opció si vols el conjunt de funcions més ampli, inclosa l'anàlisi de programari maliciós, i no et fa res pagar cada any.",
    },
    {
      name: 'OnyX',
      text: 'Bona opció per a usuaris tècnics que volen eines de manteniment manuals i gratuïtes i no necessiten buscar duplicats ni arxius grans.',
    },
  ],
  faq: [
    {
      q: 'És millor CleanMyMac que OnyX?',
      a: "Fan coses diferents. CleanMyMac és una app de pagament, completa i guiada, amb anàlisi de programari maliciós; OnyX és una eina gratuïta de manteniment per a usuaris avançats. Si sobretot necessites espai al disc, n'hi ha prou amb una app especialitzada com MacDiskCleaner per $12.99 una vegada.",
    },
    {
      q: 'Hi ha una alternativa gratuïta a CleanMyMac?',
      a: 'Sí. OnyX és totalment gratuït, però tècnic. MacDiskCleaner té una versió gratuïta sense límit de temps: analitza-ho tot i neteja fins a 2 GB, i millora una sola vegada per $12.99 si necessites més.',
    },
    {
      q: 'CleanMyMac és una subscripció?',
      a: 'Majoritàriament sí. MacPaw ven CleanMyMac com a subscripció anual i també ofereix una llicència única amb actualitzacions només de la versió principal actual.',
    },
    {
      q: 'Puc fer servir MacDiskCleaner i OnyX alhora?',
      a: 'Sí. Molta gent fa servir OnyX per al manteniment ocasional i MacDiskCleaner per trobar i eliminar amb seguretat els arxius que realment ocupen espai.',
    },
  ],
  ctaTitle: 'Prova MacDiskCleaner abans de decidir',
  ctaText: 'Descàrrega gratuïta, sense compte. Mira exactament què troba al teu Mac.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner i OnyX en detall' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner i DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Els millors netejadors gratuïts per al Mac' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i DaisyDisk (2026): mapa del disc o netejador',
  metaDescription: 'DaisyDisk ($9.99) dibuixa un mapa del disc i elimines tu mateix; MacDiskCleaner et troba la brossa, els duplicats i els arxius grans, amb versió gratuïta.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner i DaisyDisk',
  lead: 'DaisyDisk dibuixa un mapa preciós del disc i tu decideixes què elimines. MacDiskCleaner troba per tu la brossa, els duplicats i els arxius grans, i té una versió gratuïta de debò.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Preu', values: ['Versió gratuïta + Pro $12.99 una vegada', '$9.99 una vegada'] },
    {
      label: 'Opció gratuïta',
      values: ['Analitza-ho tot + neteja fins a 2 GB', 'La prova analitza, però no elimina'],
    },
    { label: 'Mapa visual interactiu del disc', values: [false, true] },
    { label: 'Explorar carpetes per mida', values: ['Space Lens', true] },
    { label: 'Neteja de brossa i memòria cau', values: [true, false] },
    { label: "Cercador d'arxius duplicats", values: [true, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, 'Manualment, amb el mapa'] },
    { label: "Desinstal·lador d'apps (elimina les restes)", values: ['Pro', false] },
    { label: 'Neteja per a desenvolupadors (Xcode, node_modules…)', values: [true, false] },
    { label: "Revisar els arxius abans d'eliminar-los", values: [true, true] },
  ],
  tableNote: 'El preu de DaisyDisk prové del web del seu desenvolupador; una llicència cobreix fins a cinc Mac personals.',
  differencesTitle: 'Diferències principals',
  differences: [
    {
      title: 'Explorar o trobar',
      text: "DaisyDisk és el millor per mostrar on ha anat l'espai: el mapa rodó et porta a qualsevol carpeta. MacDiskCleaner, en canvi, busca tipus concrets de brossa (duplicats, memòria cau, descàrregues antigues, dades de desenvolupament) i te'ls llista.",
    },
    {
      title: 'Neteja',
      text: 'A DaisyDisk reculls els ítems tu mateix i els elimines. MacDiskCleaner et proposa el que és segur, marca el que és arriscat com a Review first (revisa-ho abans) i ho trasllada tot a la paperera.',
    },
    {
      title: 'Ús gratuït',
      text: 'La prova de DaisyDisk analitza, però no elimina. La versió gratuïta de MacDiskCleaner ho analitza tot i neteja fins a 2 GB en total, sense límit de temps.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk i MacDiskCleaner a la pràctica',
    sections: [
      {
        h: 'Com funciona DaisyDisk',
        p: [
          "Tries un disc, DaisyDisk l'analitza i en dibuixa un mapa rodó. Cada anell és un nivell de carpetes i la mida del segment mostra quant espai ocupa, de manera que una carpeta massa gran salta a la vista. Fas clic per anar més endins, arrossegues el que no vols al col·lector de baix i al final ho elimines tot de cop.",
          "És una manera excel·lent d'explorar. Però totes les decisions són teves: DaisyDisk et mostra que una carpeta ocupa 40 GB, no si es pot eliminar amb seguretat el que hi ha dins.",
        ],
      },
      {
        h: 'Com funciona MacDiskCleaner',
        p: [
          'MacDiskCleaner comença pels tipus de brossa que solen omplir un Mac i els busca directament. Els duplicats es comparen pel contingut, així que també troba còpies amb un altre nom. Els arxius grans i antics, les descàrregues oblidades, la brossa i la memòria cau, i les dades de desenvolupament com Xcode DerivedData, els simuladors i node_modules tenen cadascun la seva llista amb la mida i la ubicació.',
          'Quan elimines alguna cosa, va primer a la paperera i la pots recuperar des de Recently Deleted (eliminats fa poc). Si vols anar per carpetes, Space Lens les ordena per mida, tot i que no és un mapa rodó.',
        ],
      },
      {
        h: 'On es queda curt cadascun',
        p: [
          "DaisyDisk no et pot dir quines dues fotos són iguals o quina memòria cau es tornarà a crear, així que has de saber què estàs mirant. MacDiskCleaner no té un mapa visual com el de DaisyDisk, i la neteja gratuïta s'atura després de 2 GB en total; l'anàlisi continua sent gratuïta.",
        ],
      },
      {
        h: 'I les dades del sistema?',
        p: [
          'Totes dues apps mostraran moltes dades del sistema o espai “ocult” que no es pot obrir sense més. Normalment són memòria cau, registres, instantànies locals del Time Machine i arxius de suport. No eliminis carpetes del sistema a cegues amb cap app; la nostra guia sobre les dades del sistema explica què es pot eliminar amb seguretat i com.',
        ],
      },
    ],
  },
  verdictTitle: 'Quin has de triar?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: "Bona opció si vols que l'app et trobi la brossa (duplicats, arxius innecessaris, memòria cau de desenvolupament) i l'elimini amb seguretat.",
    },
    { name: 'DaisyDisk', text: "Bona opció si t'agrada explorar el disc visualment i decidir-ho tot tu mateix." },
  ],
  faq: [
    {
      q: 'Què fa diferent DaisyDisk?',
      a: "El punt fort de DaisyDisk és el mapa rodó interactiu del disc: explores les carpetes visualment i elimines tu mateix. No busca automàticament duplicats, brossa ni restes d'apps.",
    },
    {
      q: 'Puc fer servir totes dues?',
      a: "És clar. Hi ha qui explora l'emmagatzematge amb DaisyDisk i fa servir MacDiskCleaner per detectar automàticament duplicats i brossa i eliminar-los amb seguretat a través de la paperera.",
    },
    {
      q: 'MacDiskCleaner té una vista visual?',
      a: "Sí: la pantalla Storage (emmagatzematge) mostra l'ús per categories, i Space Lens ordena les carpetes per mida perquè hi puguis entrar. No és un mapa rodó com el de DaisyDisk.",
    },
    {
      q: 'DaisyDisk és gratuït?',
      a: 'DaisyDisk té una prova gratuïta que analitza el disc, però per eliminar arxius cal una llicència de $9.99.',
    },
    {
      q: 'DaisyDisk troba arxius duplicats?',
      a: 'No. DaisyDisk mostra la mida de les carpetes i els arxius, però no en compara el contingut. El cercador de duplicats de MacDiskCleaner compara el contingut, així que també troba còpies amb un altre nom.',
    },
    {
      q: 'Què és millor, DaisyDisk o MacDiskCleaner?',
      a: "Depèn de com t'agrada treballar. Si vols explorar el disc visualment i decidir tu mateix, DaisyDisk és excel·lent. Si vols que l'app et trobi duplicats, brossa, descàrregues antigues i dades de desenvolupament, et va millor MacDiskCleaner, i el pots provar gratis.",
    },
  ],
  ctaTitle: 'Deixa que MacDiskCleaner trobi la brossa',
  ctaText: 'Descàrrega gratuïta: duplicats, brossa i arxius grans en una sola anàlisi.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Com trobar arxius grans al Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: "Les millors apps per netejar l'emmagatzematge del Mac",
    },
    { href: '/clear-system-data-mac', label: 'Com eliminar les dades del sistema al Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner i OnyX (2026): quina app gratuïta et convé?',
  metaDescription: 'OnyX i MacDiskCleaner: una eina gratuïta de manteniment per a usuaris avançats o un netejador guiat que troba duplicats i arxius grans, amb versió gratuïta.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner i OnyX',
  lead: 'OnyX és una eina de manteniment gratuïta i potent per a usuaris tècnics. MacDiskCleaner guia els principiants i troba duplicats i arxius grans que OnyX no busca.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Preu', values: ['Versió gratuïta + Pro $12.99 una vegada', 'Gratuït'] },
    { label: 'Neteja de brossa i memòria cau', values: [true, true] },
    { label: "Cercador d'arxius duplicats", values: [true, false] },
    { label: "Cercador d'arxius grans i antics", values: [true, false] },
    { label: 'Explorar carpetes per mida', values: ['Space Lens', false] },
    { label: "Desinstal·lador d'apps (elimina les restes)", values: ['Pro', false] },
    { label: 'Neteja per a desenvolupadors (Xcode, node_modules…)', values: [true, false] },
    { label: "Gestor d'ítems d'inici", values: ['Pro', false] },
    {
      label: "Scripts de manteniment, reconstrucció de l'Spotlight i del Launch Services",
      values: [false, true],
    },
    { label: 'Opcions ocultes del macOS', values: [false, true] },
    { label: 'Una versió per a tots els macOS recents', values: [true, 'Una versió diferent per a cada macOS'] },
    { label: "Mostra abans què s'eliminarà", values: [true, 'Parcial'] },
  ],
  tableNote: 'OnyX el desenvolupa Titanium Software, que publica una versió diferent per a cada macOS principal.',
  differencesTitle: 'Diferències principals',
  differences: [
    {
      title: 'Finalitat',
      text: "OnyX és una eina de manteniment: executa scripts, reconstrueix bases de dades i índexs, buida la memòria cau i mostra opcions ocultes. MacDiskCleaner respon a “què m'ocupa l'espai?” i l'allibera amb seguretat.",
    },
    {
      title: 'Trobar espai',
      text: "MacDiskCleaner troba duplicats, arxius grans i antics, descàrregues antigues, memòria cau de desenvolupament i restes d'apps, amb la mida de cadascun. OnyX no té cercador de duplicats ni d'arxius grans.",
    },
    {
      title: 'Per a qui és',
      text: 'OnyX dona per fet que saps què fa cada operació. MacDiskCleaner explica cada ítem, marca el que és arriscat com a Review first (revisa-ho abans) i ho trasllada tot a la paperera.',
    },
  ],
  deepDive: {
    title: 'OnyX i MacDiskCleaner a la pràctica',
    sections: [
      {
        h: 'En què és bo OnyX',
        p: [
          "OnyX és més útil quan el que falla és el mateix macOS. Si l'Spotlight ja no troba arxius, en pots reconstruir l'índex. Si el menú “Obre amb” mostra apps repetides, pots reconstruir la base de dades del Launch Services. També executa les tasques de manteniment del macOS, buida la memòria cau del sistema i de l'usuari i canvia opcions ocultes del Finder, el Dock i les captures de pantalla que no tenen cap interruptor a Configuració del Sistema.",
          "OnyX està fet per a una versió concreta del macOS, així que descarrega la que correspon al teu sistema. La primera vegada proposa comprovar l'estructura del disc d'arrencada, i algunes operacions demanen la contrasenya d'administrador o reiniciar.",
        ],
      },
      {
        h: 'En què és bo MacDiskCleaner',
        p: [
          "MacDiskCleaner respon una altra pregunta: què omple el disc i què es pot eliminar amb seguretat? Una sola anàlisi mostra l'ús per categories, i Space Lens (mapa del disc) ordena les carpetes per mida. Pantalles separades troben duplicats (pel contingut, no només pel nom), arxius grans i antics, descàrregues oblidades, brossa i memòria cau, i dades de desenvolupament com Xcode DerivedData, els simuladors i les carpetes node_modules.",
          "Cada ítem mostra la mida i la ubicació abans d'eliminar-lo, i els arxius eliminats van primer a la paperera, així que els pots recuperar des de Recently Deleted (eliminats fa poc) si canvies d'idea.",
        ],
      },
      {
        h: 'Una nota sobre buidar la memòria cau',
        p: [
          'Totes dues apps poden buidar la memòria cau, però es torna a omplir mentre fas servir el Mac. Buidar-la allibera espai temporalment i pot alentir una mica la primera obertura de les apps. A la majoria de Mac, el guany més gran és en un altre lloc: fotos i vídeos duplicats, instal·ladors i imatges de disc antics, descàrregues grans i dades de compilació. En això se centra sobretot MacDiskCleaner.',
        ],
      },
      {
        h: 'Es poden fer servir totes dues?',
        p: [
          'Sí, no es fan nosa. Una rutina raonable és MacDiskCleaner quan et quedes sense espai i OnyX per al manteniment ocasional quan alguna cosa del macOS falla. Només evita buidar la memòria cau amb totes dues alhora.',
        ],
      },
    ],
  },
  verdictTitle: 'Quin has de triar?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Bona opció si vols recuperar espai al disc amb seguretat, amb una anàlisi guiada i una versió gratuïta que no caduca.',
    },
    {
      name: 'OnyX',
      text: 'Bona opció si vols manteniment manual i ajustos del sistema gratis i et sents còmode amb opcions tècniques.',
    },
  ],
  faq: [
    {
      q: 'És segur OnyX?',
      a: "OnyX és una eina gratuïta coneguda i amb molts anys d'història. És segura si es fa servir bé, però dona per fet que entens cada operació; no té una vista guiada que digui “això es pot netejar”.",
    },
    {
      q: 'OnyX troba duplicats o arxius grans?',
      a: 'No. OnyX se centra en el manteniment, la memòria cau i les opcions. Per trobar duplicats i arxius grans necessites una altra eina, per exemple MacDiskCleaner.',
    },
    {
      q: 'OnyX és gratuït?',
      a: "Sí, OnyX és gratuït. Descarrega'l només del seu desenvolupador, Titanium Software, i tria la versió per al teu macOS.",
    },
    {
      q: 'Per què pagar MacDiskCleaner Pro si OnyX és gratuït?',
      a: "Potser no et cal: la versió gratuïta ho analitza tot i neteja fins a 2 GB. Pro ($12.99 una vegada) treu el límit i afegeix el desinstal·lador guiat, la neteja de privacitat, el gestor d'inici i les anàlisis programades.",
    },
    {
      q: "OnyX funciona amb l'últim macOS?",
      a: "OnyX publica una versió diferent per a cada macOS principal, i la nova pot sortir un temps després de la d'Apple. Consulta el web del desenvolupador per trobar la que correspon al teu Mac. MacDiskCleaner és una sola app per a macOS 12 Monterey i posteriors.",
    },
    {
      q: 'Puc fer servir OnyX i MacDiskCleaner al mateix Mac?',
      a: 'Sí. No xoquen: MacDiskCleaner troba i elimina el que ocupa espai, i OnyX és per al manteniment ocasional. Evita buidar la memòria cau amb totes dues alhora.',
    },
  ],
  ctaTitle: 'Mira el que OnyX no et pot mostrar',
  ctaText: 'Descàrrega gratuïta: duplicats, arxius grans i restes en una sola anàlisi.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Els millors netejadors gratuïts per al Mac' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Com eliminar arxius brossa del Mac' },
  ],
}
