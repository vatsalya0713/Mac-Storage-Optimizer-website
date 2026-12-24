import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Limpador de armazenamento para Mac e MacBook | MacDiskCleaner',
  metaDescription: 'Limpador de armazenamento grátis para MacBook Air, MacBook Pro e iMac: ache caches, duplicados, arquivos grandes e backups antigos e limpe com segurança.',
  keywords: [
    'limpador de armazenamento mac',
    'limpador de armazenamento macbook',
    'limpar armazenamento mac grátis',
    'limpar armazenamento macbook grátis',
    'app para limpar armazenamento mac',
    'programa para limpar mac',
    'limpar armazenamento do mac',
    'liberar espaço no macbook',
    'liberar espaço macbook air',
    'liberar espaço macbook pro',
  ],
  breadcrumb: 'Limpeza de armazenamento',
  h1: 'O limpador de armazenamento para Mac',
  h1Accent: 'que mostra tudo antes de limpar.',
  lead: 'O MacDiskCleaner analisa seu MacBook, iMac ou Mac mini e mostra exatamente o que enche o disco: caches de apps, downloads antigos, arquivos duplicados, backups de iPhone esquecidos, anexos do Mail e arquivos com mais de 1 GB. Você escolhe o que sai, e cada item vai para o Lixo, de onde pode voltar.',
  heroPoints: ['Download grátis', 'Análises ilimitadas', 'Primeiro o Lixo, dá para desfazer', 'Sem assinatura'],
  imageAlt: 'MacDiskCleaner mostrando caches, duplicados e arquivos grandes que podem ser limpos em um MacBook',
  stats: [
    { value: '2 GB', label: 'de limpeza grátis, sem limite de tempo' },
    { value: '$12.99', label: 'Pro com pagamento único, sem assinatura' },
    { value: 'macOS 12+', label: 'Do Monterey ao macOS mais recente' },
    { value: 'M1+ e Intel', label: 'um só app universal' },
  ],
  whatIsTitle: 'O que é um limpador de armazenamento para Mac?',
  whatIsText: 'É um app que encontra no disco do Mac arquivos de que você não precisa mais (caches, registros, downloads antigos, duplicados, arquivos grandes esquecidos e backups antigos de dispositivos) e os remove para liberar espaço. Um app seguro lista cada item antes, nunca toca nos arquivos de sistema do macOS e move o que você escolher para o Lixo em vez de apagar diretamente. O MacDiskCleaner faz tudo isso, e a análise é sempre grátis.',
  featuresTitle: 'Tudo o que um limpador de armazenamento para MacBook deve fazer',
  featuresLead: 'Uma análise, todos os lugares onde o espaço se esconde, e nada removido sem o seu OK.',
  features: [
    {
      title: 'Limpeza de arquivos inúteis e cache',
      text: 'Caches de apps, registros e arquivos temporários que se recriam quando necessário, agrupados para mostrar o que cada app guarda.',
    },
    {
      title: 'Localizador de duplicados',
      text: 'Compara o conteúdo dos arquivos, não só os nomes, e sempre mantém uma cópia de cada um.',
    },
    {
      title: 'Arquivos grandes e antigos',
      text: 'Arquivos com mais de 100 MB, 500 MB, 1 GB ou 5 GB e arquivos que você não abre há meses. Remover os grandes é um recurso do Pro.',
      pro: true,
    },
    {
      title: 'Mapa do Space Lens',
      text: 'Um mapa colorido das suas pastas para ver de relance o que ocupa mais espaço.',
    },
    {
      title: 'Backups de iPhone e anexos do Mail',
      text: 'Encontra backups antigos de iPhone e iPad e anexos salvos pelo Mail, dois dos maiores consumidores ocultos de espaço em um MacBook.',
    },
    {
      title: 'Auto-Clean (limpeza automática)',
      text: 'Move caches, registros e arquivos temporários antigos para o Lixo a cada 7 dias ou todo mês. Na versão grátis, dentro dos 2 GB.',
    },
    {
      title: 'Limpeza para desenvolvedores',
      text: 'DerivedData do Xcode, node_modules e pastas de compilação, marcados como “Safe to rebuild” (pode recriar) ou “Review first” (revise antes).',
      pro: true,
    },
    {
      title: 'Alerta de armazenamento',
      text: 'Uma notificação quando o disco de inicialização está quase cheio, antes que o macOS comece a reclamar.',
    },
    {
      title: 'Encontre qualquer arquivo em palavras comuns',
      text: 'Digite “vídeos com mais de 1 GB e mais de 6 meses” e veja a lista. Grátis.',
    },
  ],
  highlights: {
    title: 'Onde o espaço se esconde em um MacBook típico',
    lead: 'Os tamanhos variam muito de um Mac para outro. Estas são faixas comuns que vemos; a análise mostra os seus números reais.',
    items: [
      {
        title: 'Caches de apps',
        size: 'Muitas vezes 2–10 GB',
        text: 'Navegadores, Spotify, Slack, apps da Adobe e jogos guardam caches que crescem por meses. É seguro limpá-los; os apps recriam o que precisam.',
      },
      {
        title: 'Pasta Downloads',
        size: 'Muitas vezes 5–30 GB',
        text: 'Instaladores, arquivos ZIP, vídeos e PDFs que você abriu uma vez e nunca moveu.',
      },
      {
        title: 'Backups de iPhone e iPad',
        size: 'Pode chegar a dezenas de GB',
        text: 'Cada backup local de um celular antigo fica no Mac até você apagá-lo.',
      },
      {
        title: 'Arquivos duplicados',
        size: 'Muitas vezes 1–15 GB',
        text: 'As mesmas fotos, vídeos e documentos salvos duas vezes em pastas diferentes.',
      },
      {
        title: 'Arquivos grandes e esquecidos',
        size: 'Arquivos com mais de 1 GB',
        text: 'Gravações de tela antigas, imagens de disco e exportações de projetos de que você não precisa mais.',
      },
      {
        title: 'Dados de desenvolvimento e IA',
        size: 'Pode chegar a 20–100 GB',
        text: 'Dados do Xcode, node_modules, simuladores e modelos de IA baixados, em Macs usados para programar.',
      },
    ],
  },
  stepsTitle: 'Limpe o armazenamento do Mac em três passos',
  steps: [
    {
      title: 'Analise',
      text: 'Abra o MacDiskCleaner e pressione “Scan” (analisar). Ele lê o disco no próprio Mac e não envia nada.',
    },
    {
      title: 'Revise',
      text: 'Cada item aparece com tamanho, local e o motivo de ter sido encontrado. Marque o que quer tirar.',
    },
    {
      title: 'Limpe',
      text: 'Os arquivos selecionados vão para o Lixo. Mudou de ideia? Coloque-os de volta a partir de lá.',
    },
  ],
  guide: {
    title: 'Guia do limpador de armazenamento: como liberar espaço no MacBook com segurança',
    lead: 'A maioria dos problemas de espaço no Mac vem de poucas pastas. Veja o que realmente ocupa espaço, o que é seguro remover e como escolher um limpador confiável.',
    sections: [
      {
        h: 'Por que o armazenamento do MacBook enche tão rápido',
        p: [
          'Muitos modelos de MacBook Air e MacBook Pro vêm com 256 GB ou 512 GB, e o próprio macOS e suas atualizações levam uma boa parte. O resto enche em silêncio: os apps guardam caches, Mensagens e Mail armazenam cada anexo, o Fotos mantém os originais e cada backup local de iPhone pode ser tão grande quanto o próprio aparelho.',
          'O macOS precisa de espaço livre para funcionar. Ele usa o disco para swap, atualizações e arquivos temporários, então um disco quase cheio deixa o Mac lento, não só sem espaço.',
        ],
      },
      {
        h: 'O que um limpador de armazenamento deve remover e o que deve deixar em paz',
        p: ['Um bom limpador mira em arquivos seguros para remover ou de que você claramente não precisa mais:'],
        list: [
          'Caches e registros que os apps recriam sozinhos',
          'Cópias duplicadas do mesmo arquivo, sempre mantendo uma',
          'Downloads, instaladores e imagens de disco antigos',
          'Backups antigos de iPhone e iPad de que você não precisa mais',
          'Arquivos grandes que você não abre há meses, depois de revisá-los',
        ],
        after: [
          'Ele nunca deve apagar arquivos do sistema do macOS, seus documentos sem perguntar ou qualquer coisa dentro da fototeca do Fotos. O MacDiskCleaner pula as pastas protegidas do sistema e move primeiro para o Lixo tudo o que você limpa.',
        ],
      },
      {
        h: 'Limpador de armazenamento ou os ajustes de Armazenamento do macOS',
        p: [
          'O macOS tem uma página Armazenamento nos Ajustes do Sistema (Geral → Armazenamento) com dicas como armazenar no iCloud e esvaziar o Lixo automaticamente. É um bom começo, mas ela não encontra duplicados, não mostra os caches de cada app nem lista os arquivos grandes esquecidos pelas suas pastas. Um limpador acrescenta esses detalhes, e o MacDiskCleaner ainda explica cada item antes de você removê-lo.',
        ],
      },
      {
        h: 'Limpador de armazenamento ou de memória?',
        p: [
          'Armazenamento é o disco onde ficam seus arquivos. Memória (RAM) é o que os apps abertos usam agora. Um limpador de armazenamento libera espaço em disco; um limpador de memória mostra quais apps usam a RAM e ajuda a encerrar os pesados. O MacDiskCleaner faz os dois: a limpeza de armazenamento descrita aqui e um limpador de memória grátis na barra de menus.',
        ],
      },
      {
        h: 'Como escolher um limpador de armazenamento seguro para o MacBook',
        p: ['Antes de instalar qualquer limpador, confira estes pontos:'],
        list: [
          'Assinado e autenticado pela Apple, para o macOS abri-lo sem avisos',
          'Mostra cada arquivo antes de remover, sem esconder nada atrás de um pagamento',
          'Move os arquivos para o Lixo em vez de apagá-los na hora',
          'Analisa no seu Mac e não envia seus arquivos nem os nomes deles',
          'Um preço claro: uma versão grátis ou um preço único visível desde o início',
        ],
      },
      {
        h: 'Quanto espaço livre um MacBook deve ter?',
        p: [
          'Mantenha pelo menos 10–15% do disco livre, ou cerca de 20 GB em um MacBook de 256 GB. Abaixo disso, atualizações do macOS podem falhar e o swap deixa tudo lento. O MacDiskCleaner pode avisar quando o disco está quase cheio, e o Auto-Clean evita que os caches se acumulem de novo.',
        ],
      },
    ],
    ctaTitle: 'Descubra o que está enchendo seu Mac',
    ctaText: 'A análise é grátis e mostra cada arquivo antes de qualquer remoção.',
  },
  compareTitle: 'MacDiskCleaner x outros limpadores de armazenamento para Mac',
  compareLead: 'Os limpadores de armazenamento mais comparados, lado a lado.',
  rows: [
    {
      label: 'Preço',
      values: [
        'Versão grátis + Pro por $12.99, uma vez',
        'Assinatura (a partir de cerca de $39.95/ano)',
        'Grátis',
        '$9.99, uma vez',
      ],
    },
    { label: 'Limpeza de lixo e cache', values: [true, true, true, false] },
    { label: 'Localizador de duplicados', values: [true, true, false, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, true, false, 'Manualmente, pelo mapa'] },
    { label: 'Mapa visual das pastas', values: [true, true, false, true] },
    { label: 'Sem assinatura', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Qual é o melhor limpador de armazenamento para Mac?',
      a: 'O que mostra cada arquivo antes de remover, move os arquivos para o Lixo, pula os arquivos do sistema e tem um preço claro. O MacDiskCleaner faz tudo isso, com uma versão grátis e o Pro por $12.99, pagos uma vez. O CleanMyMac é um pacote pago mais amplo, o DaisyDisk é um mapa visual do disco e o OnyX é uma ferramenta de manutenção grátis.',
    },
    {
      q: 'Existe um limpador de armazenamento grátis para MacBook?',
      a: 'Sim. O MacDiskCleaner é grátis para baixar: a análise é ilimitada e você pode limpar até 2 GB no total de graça, sem conta nem período de teste. O Pro, $12.99 uma vez, torna a limpeza ilimitada e adiciona a remoção de arquivos grandes, a limpeza para desenvolvedores e o desinstalador de apps.',
    },
    {
      q: 'É seguro usar um limpador de armazenamento no Mac?',
      a: 'É, quando o app mostra cada item e move os arquivos para o Lixo. O MacDiskCleaner nunca toca nas pastas de sistema do macOS, explica por que cada arquivo foi encontrado, e tudo o que você limpa pode ser colocado de volta a partir do Lixo.',
    },
    {
      q: 'Quanto espaço posso liberar no meu MacBook?',
      a: 'Depende de como você usa o Mac. Muitos MacBooks liberam 10–30 GB de caches, downloads, duplicados e backups antigos de iPhone, e Macs usados para programar ou editar vídeo costumam liberar bem mais. A análise mostra os números exatos antes da limpeza.',
    },
    {
      q: 'Funciona no MacBook Air e no MacBook Pro com M1 ou mais novo?',
      a: 'Sim. O MacDiskCleaner é um único app universal, com código nativo para Apple Silicon e Intel, e roda no macOS 12 Monterey ou posterior em MacBook Air, MacBook Pro, iMac, Mac mini e Mac Studio.',
    },
    {
      q: 'Qual é a diferença entre limpador de armazenamento e de memória?',
      a: 'O de armazenamento libera espaço no disco onde os arquivos são salvos. O de memória cuida da RAM, a memória que os apps abertos usam. O MacDiskCleaner tem os dois: limpeza de armazenamento e um monitor de memória grátis na barra de menus.',
    },
    {
      q: 'Por que os Dados do Sistema são tão grandes no meu Mac?',
      a: 'Eles incluem caches, registros, instantâneos do Time Machine, backups de iPhone e dados de apps. Um limpador pode remover os caches, registros e backups que estão ali; os instantâneos diminuem sozinhos quando o macOS precisa de espaço. Nosso guia sobre Dados do Sistema explica cada parte.',
    },
    {
      q: 'Preciso de um limpador de armazenamento se uso o iCloud?',
      a: 'Muitas vezes, sim. O iCloud pode manter arquivos só on-line, mas caches, downloads, duplicados, backups de iPhone e dados de apps continuam no Mac. Um limpador os encontra; o iCloud, não.',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'Liberar espaço no MacBook: guia passo a passo' },
    { href: '/mac-memory-cleaner', label: 'Limpador de memória para Mac' },
    { href: '/disk-space-analyzer-mac', label: 'Analisador de espaço em disco para Mac' },
    { href: '/clear-system-data-mac', label: 'Limpar os Dados do Sistema no Mac' },
    { href: '/large-file-finder-mac', label: 'Localizador de arquivos grandes para Mac' },
    { href: '/duplicate-file-finder-mac', label: 'Localizador de arquivos duplicados para Mac' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Melhores limpadores de Mac em 2026' },
    { href: '/blog/is-256gb-enough-macbook', label: '256 GB são suficientes para um MacBook?' },
  ],
  ctaTitle: 'Libere espaço no seu Mac hoje',
  ctaText: 'Baixe grátis o limpador de armazenamento para Mac, analise em minutos e veja cada arquivo antes de qualquer remoção.',
}
