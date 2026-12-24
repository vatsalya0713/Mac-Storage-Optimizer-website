import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Descarrega MacDiskCleaner gratis per al Mac: Apple Silicon i Intel',
  metaDescription: "Descarrega l'últim MacDiskCleaner: app universal gratuïta per a Mac amb Apple Silicon i Intel, macOS 12+. Sense compte, amb suma de verificació SHA-256.",
  breadcrumb: 'Descàrregues',
  h1: 'Una descàrrega.',
  h1Accent: 'Per a tots els Mac.',
  lead: 'MacDiskCleaner és una sola app universal, feta de manera nativa per a Apple Silicon i Intel. No has de triar cap versió; és ràpida en qualsevol dels teus Mac.',
  versionLine: 'Versió {version} · {size} MB · publicada: {date}',
  whatsNew: 'Novetats',
  verify: 'Verifica la suma',
  recommended: 'RECOMANAT · SIGNAT I CERTIFICAT PER APPLE',
  dmgTitle: 'Descarrega i instal·la en 3 passos',
  dmgText: "Signat amb Apple Developer ID i certificat per Apple. Obre la descàrrega, arrossega MacDiskCleaner a Aplicacions i obre'l. No cal ni el Terminal ni cap contrasenya d'administrador.",
  dmgButton: 'Descarrega MacDiskCleaner',
  steps: [
    {
      title: 'Descàrregues',
      text: "Fes clic al botó de dalt. L'arxiu universal ocupa uns 8 MB i funciona en Apple Silicon i Intel.",
    },
    {
      title: "Arrossega'l a Aplicacions",
      text: "Obre l'arxiu descarregat i arrossega MacDiskCleaner a la carpeta Aplicacions.",
    },
    {
      title: "Obre'l",
      text: "Obre'l des d'Aplicacions o el Launchpad. El macOS pot demanar una confirmació, una sola vegada, per a les apps d'internet. Fes clic a Obre.",
    },
  ],
  trust: "<b>Certificat per Apple.</b> El servei de certificació d'Apple verifica cada versió abans de publicar-la. Les actualitzacions s'instal·len des de l'app i es comproven amb la suma publicada.",
  terminalTitle: 'Prefereixes el Terminal?',
  terminalText: "Una sola línia descarrega l'última versió, comprova la suma SHA-256 publicada, la instal·la a Aplicacions i l'obre. Pràctic si has de configurar diversos Mac.",
  terminalHint: 'Obre el Terminal (Aplicacions → Utilitats), enganxa-la i prem Retorn.',
  viewScript: "Mira l'script",
  reqTitle: 'Requisits del sistema',
  requirements: [
    'macOS 12 Monterey o posterior',
    'Processador Apple Silicon (M1 i posteriors) o Intel',
    "Uns 50 MB d'espai lliure al disc",
    'Sense compte ni registre',
  ],
  afterTitle: "Després d'instal·lar-lo: la teva primera anàlisi",
  afterSteps: [
    {
      title: "Permet l'accés complet al disc (opcional)",
      text: "El macOS amaga algunes carpetes, com les dades del Safari, el Mail i certes apps, fins que hi dones accés. L'app mostra un avís amb el botó Open Settings (obre la configuració). No es puja res i pots saltar aquest pas.",
    },
    {
      title: 'Inicia una anàlisi',
      text: "El tauler i la pantalla Storage (emmagatzematge) mostren què ocupa el disc per categories. Space Lens (mapa del disc) ordena les carpetes per mida perquè vegis on ha anat l'espai.",
    },
    {
      title: "Revisa el que s'ha trobat",
      text: "Mira els duplicats, els arxius grans i antics, les descàrregues antigues, la brossa i les dades de desenvolupament. Cada ítem mostra la mida i la ubicació, i tu decideixes què se'n va.",
    },
    {
      title: 'Neteja amb seguretat',
      text: "Els arxius eliminats van primer a la paperera. Has canviat d'idea? Recupera'ls des de Recently Deleted (eliminats fa poc). La versió gratuïta neteja fins a 2 GB en total.",
    },
  ],
  faq: [
    {
      q: 'La descàrrega és gratuïta?',
      a: 'Sí. La descàrrega és gratuïta i la versió gratuïta no caduca: analitza-ho tot i neteja fins a 2 GB en total sense cost. Pro és una millora opcional per $12.99, un sol pagament.',
    },
    {
      q: 'Quina versió necessito per a un Mac amb xip M o Intel?',
      a: "Només n'hi ha una. L'app és universal i conté codi natiu per a Apple Silicon i Intel, així que la mateixa descàrrega funciona de manera nativa en tots dos.",
    },
    {
      q: "El macOS m'avisarà quan l'obri?",
      a: "MacDiskCleaner està signat amb Apple Developer ID i certificat per Apple, així que no veuràs avisos de desenvolupador desconegut ni d'app no verificada. La primera vegada, el macOS demana confirmació perquè l'app s'ha descarregat d'internet, cosa habitual fora de l'App Store. Fes clic a Obre.",
    },
    {
      q: 'Com actualitzo MacDiskCleaner?',
      a: "L'app busca actualitzacions sola i les instal·la amb un clic, així que no cal tornar a descarregar-la del web.",
    },
    {
      q: 'Com el desinstal·lo?',
      a: "Tanca l'app i arrossega MacDiskCleaner d'Aplicacions a la paperera. La configuració és a ~/Library/Application Support/MacStorageOptimizer, que pots eliminar de la mateixa manera.",
    },
    {
      q: 'És segur descarregar MacDiskCleaner?',
      a: "Sí. Cada versió està signada amb Apple Developer ID i certificada per Apple, i la suma SHA-256 es publica a la pàgina Seguretat. La descàrrega només conté l'app: ni anuncis, ni programes afegits, ni comptes.",
    },
    {
      q: "Necessita l'accés complet al disc?",
      a: "No, és opcional. Sense aquest permís l'app igualment analitza les teves carpetes, però el macOS n'amaga algunes, com les dades del Safari i el Mail. El pots donar més tard des de l'avís de l'app o a Configuració del Sistema › Privacitat i seguretat › Accés complet al disc.",
    },
    {
      q: "El puc instal·lar en més d'un Mac?",
      a: "Sí. La versió gratuïta es pot instal·lar en tants Mac com vulguis. La llicència Pro ($12.99) s'activa en un Mac i el pla Family ($24.99) en fins a cinc.",
    },
  ],
}
