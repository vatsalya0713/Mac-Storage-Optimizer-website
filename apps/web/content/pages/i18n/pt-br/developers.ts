import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Limpeza do Mac para devs: Xcode DerivedData, node_modules e caches',
  metaDescription: 'Limpe com segurança DerivedData do Xcode, node_modules, CocoaPods, Cargo, Gradle e caches de pacotes no Mac. Reconhece projetos e nunca toca no código-fonte nem no .git.',
  breadcrumb: 'Para desenvolvedores',
  h1: 'Recupere seu disco',
  h1Accent: 'do lixo de compilação.',
  lead: 'Xcode, Node, Gradle e companhia enchem o Mac aos poucos com gigabytes de arquivos que podem ser gerados de novo. A aba Developer (desenvolvedor) os encontra, diz quais podem ser recriados com segurança e os move para o Lixo, sem nunca tocar no seu código-fonte.',
  findsTitle: 'O que ela encontra',
  findsLead: 'Sete conjuntos de ferramentas, só com arquivos que elas recriam sozinhas.',
  colTool: 'Ferramentas',
  colItems: 'O que é limpo',
  colRestore: 'Como volta',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, DeviceSupport do iOS/watchOS, caches de simuladores',
      restore: 'Recriados na próxima compilação ou ao conectar o aparelho',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, cache de build .next, caches do npm, Yarn e pnpm',
      restore: 'npm install, yarn ou pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Pastas .build, cache do Swift Package Manager, Pods e cache do CocoaPods',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Pastas target do Cargo e o cache do registro', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Ambientes virtuais (.venv, venv) e o cache do pip',
      restore: 'Recrie com python -m venv e reinstale os requirements',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Arquivos de build e cache do Gradle',
      restore: 'A próxima compilação do Gradle',
    },
    {
      tool: 'Homebrew e Go',
      items: 'Downloads do Homebrew e cache de build do Go',
      restore: 'Baixados de novo quando preciso',
    },
  ],
  safetyTitle: 'Feita para proteger seu trabalho',
  safety: [
    {
      title: 'Reconhece projetos, não adivinha caminhos',
      text: 'Uma pasta node_modules, target ou build só aparece quando o manifesto dela (package.json, Cargo.toml, Podfile, build.gradle…) está bem ao lado. Código-fonte e pastas .git nunca entram na lista.',
    },
    {
      title: '“Safe to rebuild” (pode recriar) e “Review first” (revise antes)',
      text: 'Tudo de projetos em que você mexeu nas últimas duas semanas, arquivos do Xcode que você pode ter publicado e o DerivedData enquanto o Xcode está aberto aparece como “Review first” e não vem selecionado.',
    },
    {
      title: 'Sempre primeiro no Lixo',
      text: 'Tudo é movido para o Lixo em vez de apagado, então dá para recuperar. O resto é gerado de novo pelas suas ferramentas.',
    },
    {
      title: 'Rápida e local',
      text: 'A análise roda inteiramente no seu Mac. Nenhum nome ou caminho de arquivo é enviado.',
    },
  ],
  safetyLink: 'Como o MacDiskCleaner protege seus arquivos',
  guidesTitle: 'Guias de limpeza para desenvolvedores',
  pricingTitle: 'Análise grátis, preço justo',
  pricingPoints: [
    'Analise tudo, sempre grátis',
    'A limpeza de desenvolvimento é Pro: $12.99 uma vez, sem assinatura',
    'Toda remoção passa primeiro pelo Lixo',
    'App universal: Apple Silicon e Intel',
  ],
  faq: [
    {
      q: 'É seguro apagar node_modules?',
      a: 'Sim. npm, Yarn ou pnpm recriam node_modules por completo a partir do lockfile. O MacDiskCleaner só mostra a pasta quando há um package.json ao lado, marca projetos recentes como “Review first” e a move para o Lixo, então dá para recuperar.',
    },
    {
      q: 'Posso apagar o DerivedData do Xcode?',
      a: 'Sim. O DerivedData guarda resultados de compilação e índices que o Xcode recria; a primeira compilação depois fica mais lenta. Encerre o Xcode antes: o MacDiskCleaner avisa se ele estiver aberto.',
    },
    {
      q: 'Devo apagar os Archives do Xcode?',
      a: 'Só os que não precisa mais. Os Archives são necessários para simbolizar registros de falhas de versões publicadas, por isso o MacDiskCleaner os marca como “Review first” e nunca os seleciona sozinho.',
    },
    {
      q: 'Ele limpa o Docker?',
      a: 'Mostra quanto espaço imagens, contêineres e cache de build do Docker usam (só leitura) e o comando para recuperar. Nunca apaga dados do Docker, porque isso precisa ser feito pelo próprio Docker.',
    },
    {
      q: 'Ele mexe no meu código-fonte ou no histórico do git?',
      a: 'Não. Só trata pastas de dependências, resultados de build e caches de ferramentas, cada um conferido pelo manifesto ao lado. Pastas .git e arquivos-fonte nunca entram na lista.',
    },
    {
      q: 'A aba Developer é grátis?',
      a: 'A análise é sempre grátis, então você vê cada cache e pasta de build com o tamanho. Remover arquivos de desenvolvimento faz parte do Pro ($12.99 uma vez, sem assinatura).',
    },
  ],
}
