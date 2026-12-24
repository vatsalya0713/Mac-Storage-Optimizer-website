import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'És segur MacDiskCleaner? Com protegeix els teus arxius',
  metaDescription: 'MacDiskCleaner ho trasllada tot a la paperera, bloqueja les rutes protegides del sistema, analitza localment sense pujar res i publica la suma de cada versió.',
  breadcrumb: 'Seguretat i privacitat',
  h1: 'Fet per',
  h1Accent: 'confiar-hi.',
  lead: 'Una app de neteja només és útil si li pots confiar els teus arxius. Així és com MacDiskCleaner els protegeix.',
  promises: [
    {
      title: 'Tot va primer a la paperera',
      text: "Els arxius no s'eliminen mai directament. La neteja fa servir la paperera del macOS, així que pots recuperar el que has eliminat fins que la buidis.",
    },
    {
      title: 'Les rutes protegides no es toquen',
      text: 'Les carpetes del sistema, els clauers, les preferències i les bases de dades de privacitat són en una llista de bloqueig estricta. Cada eliminació es comprova just abans de fer-se, vingui de la pantalla que vingui.',
    },
    {
      title: 'Tu aproves cada eliminació',
      text: "No s'elimina res en silenci. Els projectes recents, els arxius de l'Xcode i ítems semblants es marquen com a “Review first” (revisa-ho abans) i no se seleccionen.",
    },
    {
      title: "L'anàlisi es queda al teu Mac",
      text: "Els noms, les rutes i el contingut dels arxius s'analitzen localment i no es pugen mai. Les úniques connexions són l'activació de la llicència, el pagament, la cerca d'actualitzacions i, en la versió gratuïta, el total netejat (un sol número, sense dades dels arxius).",
    },
    {
      title: "Tu tries què s'analitza",
      text: "Tria tota la carpeta d'inici o només les carpetes que vulguis. Els resultats es desen només al teu Mac i els pots eliminar quan vulguis.",
    },
    {
      title: 'Actualitzacions verificades',
      text: "Cada versió té una suma SHA-256 publicada. L'actualitzador integrat es nega a instal·lar una descàrrega que no hi coincideixi.",
    },
  ],
  sizeTitle: 'Per què la descàrrega només ocupa {size} MB?',
  sizeText: "Perquè és una app nativa de debò. MacDiskCleaner està escrit en Swift i SwiftUI, les eines d'Apple per al macOS, i fa servir directament les API integrades d'arxius i de paperera. No porta cap motor de navegador ni entorn d'execució addicional, així que una descàrrega petita és el que has d'esperar d'una eina nativa i ben enfocada.",
  verifyTitle: 'Verifica la descàrrega',
  verifyText: "Versió {version}. Compara aquesta suma amb el teu arxiu fent servir l'ordre del Terminal de sota.",
  notarizedNote: "MacDiskCleaner es distribueix directament des d'aquest web, signat amb Apple Developer ID i certificat per Apple. El servei de certificació d'Apple verifica cada versió abans de publicar-la, i per això el macOS la reconeix com a app d'un desenvolupador conegut. Les actualitzacions s'instal·len des de l'app i cada descàrrega es comprova amb la suma SHA-256.",
  faq: [
    {
      q: 'MacDiskCleaner pot eliminar arxius del sistema?',
      a: 'No. Les carpetes del sistema, els clauers, les preferències i les bases de dades de privacitat són en una llista que es comprova just abans de cada eliminació, així que no es poden eliminar ni per accident.',
    },
    {
      q: 'Puc desfer una neteja?',
      a: 'Sí. Tot es trasllada a la paperera, així que obre-la i fes servir Treu de la paperera, mentre no la buidis.',
    },
    {
      q: "Necessita l'accés complet al disc?",
      a: "És opcional. Sense aquest permís, l'anàlisi se salta les carpetes que el macOS protegeix (com les dades del Mail i el Safari). Amb el permís també les veu. El pots donar o retirar quan vulguis a Configuració del Sistema → Privacitat i seguretat → Accés complet al disc.",
    },
    {
      q: 'Quines dades surten del meu Mac?',
      a: "Només la clau de llicència i un identificador del dispositiu xifrat (hash) en activar-la, el total netejat en la versió gratuïta (un número), la pàgina de pagament quan compres i la comprovació de versió per a les actualitzacions. Els noms, les rutes i el contingut dels arxius no s'envien.",
    },
  ],
}
