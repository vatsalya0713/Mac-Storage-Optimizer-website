import type { ToolCopy } from '@/content/pages/tools/types'

export const macMemoryCleanerCopy: ToolCopy = {
  metaTitle: 'Limpador de memória para Mac e MacBook (grátis): veja o que usa a RAM',
  metaDescription: 'Limpador de memória grátis para MacBook Air e MacBook Pro: veja a pressão de memória, os apps que mais usam RAM e receba alertas. Sem assinatura.',
  keywords: [
    'limpador de memória macbook',
    'limpador de memória macbook grátis',
    'limpar memória ram macbook',
    'limpador de memória macbook air',
    'limpador de memória macbook pro',
    'limpador de memória mac',
    'limpador de memória mac grátis',
    'limpador de memória mac download',
    'liberar memória ram mac',
    'limpar memória ram mac',
    'app para limpar memória mac',
    'programa para limpar mac',
    'melhor programa de limpeza mac grátis',
  ],
  breadcrumb: 'Limpeza de memória',
  h1: 'Um limpador de memória para Mac',
  h1Accent: 'que mostra quem realmente usa a RAM.',
  lead: 'O MacDiskCleaner mostra a pressão de memória como o macOS a mede, ordena os apps que mais usam memória e avisa antes que o Mac comece a se arrastar. Encerre o app certo com um clique na barra de menus e mantenha espaço livre em disco para o macOS fazer swap.',
  heroPoints: ['Download grátis', 'Pressão de memória ao vivo', 'Alertas de memória baixa', 'Sem assinatura'],
  imageAlt: 'MacDiskCleaner mostrando o uso e a pressão de memória e os apps que mais usam RAM em um Mac',
  whatIsTitle: 'O que faz um limpador de memória para Mac?',
  whatIsText: 'O macOS usa a RAM livre de propósito, para guardar arquivos em cache e manter os apps rápidos, então é normal um Mac ter pouca memória “livre”. O que deixa o Mac lento é a pressão de memória: quando os apps precisam de mais RAM do que há, o macOS comprime a memória e a passa para o disco (swap). Um bom limpador mostra essa pressão, aponta o app que a causa e permite encerrá-lo. Ferramentas que “esvaziam” a RAM só jogam fora caches que o macOS carrega de novo logo depois.',
  featuresTitle: 'Tudo o que você precisa para manter a memória sob controle',
  featuresLead: 'Números ao vivo, os apps por trás deles e um aviso antes de incomodar.',
  features: [
    {
      title: 'Pressão de memória, ao vivo',
      text: 'Memória usada, comprimida e em swap, com os mesmos níveis verde, amarelo e vermelho do Monitor de Atividade.',
    },
    {
      title: 'Apps que mais usam RAM',
      text: 'Veja, já em ordem, quais apps e processos auxiliares ocupam mais memória agora.',
    },
    {
      title: 'Alerta de memória baixa',
      text: 'Uma notificação curta quando a memória está acabando, para você fechar algo antes que o Mac trave.',
    },
    {
      title: 'Widget da barra de menus',
      text: 'Memória, CPU, bateria e rede a um clique, e a % de memória ao lado do ícone, se quiser.',
    },
    {
      title: 'Encerre apps pesados com um clique',
      text: 'Encerre o app que mais usa memória direto do painel da barra de menus.',
      pro: true,
    },
    {
      title: 'Espaço livre em disco para o swap',
      text: 'O macOS precisa de espaço livre em disco para o swap de memória. Limpe arquivos inúteis, duplicados e grandes para que sempre haja espaço.',
    },
  ],
  stepsTitle: 'Libere memória no Mac em três passos',
  steps: [
    {
      title: 'Veja',
      text: 'Abra o monitor ou clique no ícone da barra de menus para ver a pressão de memória e os apps que mais usam.',
    },
    {
      title: 'Encerre',
      text: 'Feche o app ou as abas do navegador que mais ocupam memória. Se houver trabalho não salvo, você é avisado antes.',
    },
    {
      title: 'Abra espaço',
      text: 'Se o swap está alto e o disco quase cheio, libere espaço para o macOS usá-lo sem ficar lento.',
    },
  ],
  compareTitle: 'Memória: MacDiskCleaner x outros limpadores de Mac',
  compareLead: 'Um olhar honesto sobre os apps mais comparados.',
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
    { label: 'Pressão de memória ao vivo', values: [true, true, false, false] },
    { label: 'Apps que mais usam memória', values: [true, true, false, false] },
    { label: 'Alertas de memória baixa', values: [true, true, false, false] },
    { label: 'Libera espaço em disco para o swap', values: [true, true, 'Em parte', true] },
    { label: 'Sem assinatura', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: 'Existe um limpador de memória grátis para Mac?',
      a: 'Sim. O MacDiskCleaner tem download grátis: o monitor de memória ao vivo, o widget da barra de menus e os alertas de memória baixa são grátis. O Pro, $12.99 pagos uma vez, adiciona encerrar apps pesados pela barra de menus, o histórico completo do monitor e limpeza ilimitada.',
    },
    {
      q: 'Como libero RAM no meu Mac?',
      a: 'Encerre os apps que mais usam memória (muitas vezes um navegador com muitas abas), reinicie os que estão abertos há dias e remova itens de início de que não precisa. Se a pressão de memória fica alta todos os dias, talvez o Mac precise de mais RAM para o seu trabalho.',
    },
    {
      q: 'Limpadores de RAM para Mac funcionam mesmo?',
      a: 'Não como prometem. “Esvaziar” a RAM elimina caches que o macOS enche de novo em minutos e pode deixar o Mac mais lento por um momento. O que ajuda é ver qual app causa a pressão de memória e encerrá-lo.',
    },
    {
      q: 'Por que meu Mac diz que tem pouca memória livre?',
      a: 'O macOS mantém a RAM cheia de arquivos em cache de propósito, porque memória sem uso é memória desperdiçada. Olhe a pressão de memória: verde está bem, amarelo significa que ela está trabalhando bastante, vermelho que os apps precisam de mais do que há.',
    },
    {
      q: 'Pouco espaço em disco deixa o Mac lento?',
      a: 'Sim. Quando falta memória, o macOS usa o disco de inicialização para o swap. Com pouco espaço livre, isso deixa tudo lento. Mantenha pelo menos 10–15% do disco livre.',
    },
    {
      q: 'É seguro baixar o MacDiskCleaner?',
      a: 'Sim. Ele é assinado com um Apple Developer ID e autenticado pela Apple, funciona só no seu Mac e move o que limpa para o Lixo, de onde você pode colocar de volta.',
    },
    {
      q: 'Qual é o melhor limpador de memória para MacBook?',
      a: 'O que mostra a pressão de memória e os apps que mais usam memória, em vez de esvaziar a RAM. O MacDiskCleaner faz isso de graça em um widget na barra de menus e avisa quando a memória está acabando. O Pro, $12.99 uma vez, adiciona encerrar apps pesados pela barra de menus e um histórico maior.',
    },
    {
      q: 'Um MacBook Air com 8 GB precisa de um limpador de memória?',
      a: 'Ele se beneficia de um monitor de memória. Com 8 GB, um navegador e alguns apps de chat podem encher a memória; ver a pressão e o app mais pesado ajuda a decidir o que fechar antes que o Mac fique lento.',
    },
  ],
  related: [
    { href: '/blog/macbook-memory-cleaner', label: 'Limpador de memória para MacBook: guia passo a passo' },
    { href: '/mac-storage-cleaner', label: 'Limpador de armazenamento para Mac' },
    { href: '/mac-system-monitor', label: 'Monitor do sistema para Mac' },
    { href: '/blog/how-to-free-up-memory-on-mac', label: 'Como liberar memória no Mac' },
    { href: '/blog/mac-memory-pressure-explained', label: 'Pressão de memória no Mac, explicada' },
    { href: '/blog/best-mac-memory-cleaner-free', label: 'Os melhores limpadores de memória grátis para Mac' },
    { href: '/blog/run-out-of-application-memory-mac', label: '“Seu sistema ficou sem memória de aplicativo”' },
    { href: '/blog/speed-up-mac', label: 'Como acelerar um Mac lento' },
  ],
  ctaTitle: 'Veja o que realmente usa a memória do seu Mac',
  ctaText: 'Baixe grátis, clique no ícone da barra de menus e descubra o app que deixa o Mac lento, sem criar conta.',
  stats: [
    { value: 'Grátis', label: 'monitor e alertas de memória' },
    { value: 'Ao vivo', label: 'pressão de memória, como no Monitor de Atividade' },
    { value: '$12.99', label: 'Pro com pagamento único, sem assinatura' },
    { value: 'M1+ e Intel', label: 'macOS 12 ou posterior' },
  ],
  highlights: {
    title: 'O que usa memória em um MacBook',
    lead: 'Quantidades típicas que vemos. O monitor mostra os números reais do seu Mac, ao vivo.',
    items: [
      {
        title: 'Abas do navegador',
        size: 'Muitas vezes 2–8 GB',
        text: 'Cada aba funciona como um pequeno app. Vídeos, apps web e dezenas de abas abertas somam rápido.',
      },
      {
        title: 'Apps de chat e reuniões',
        size: 'Muitas vezes 0,5–2 GB cada',
        text: 'Slack, Teams, Discord e Zoom ficam abertos o dia todo e crescem com o tempo.',
      },
      {
        title: 'Apps de foto, vídeo e design',
        size: 'Muitas vezes 4–16 GB',
        text: 'Photoshop, Lightroom, Final Cut e Premiere usam toda a memória que conseguem.',
      },
      {
        title: 'Ferramentas de desenvolvimento',
        size: 'Muitas vezes 4–20 GB',
        text: 'Xcode, simuladores, Docker e modelos de IA locais estão entre os que mais usam memória.',
      },
      {
        title: 'Processos auxiliares em segundo plano',
        size: 'Muitas vezes 0,5–3 GB',
        text: 'Atualizadores, ferramentas de sincronização e itens de início que abrem com o Mac e nunca encerram.',
      },
      {
        title: 'Um app que não para de crescer',
        size: 'Varia',
        text: 'Um app aberto há dias que usa cada vez mais memória. Reiniciá-lo costuma resolver.',
      },
    ],
  },
  guide: {
    title: 'Guia do limpador de memória para MacBook: o jeito certo de liberar RAM',
    lead: 'Limpar a memória de um MacBook não é fazer subir um número de “RAM livre”. É encontrar o app que causa a pressão de memória e dar espaço para o macOS trabalhar.',
    sections: [
      {
        h: 'Por que um MacBook fica sem memória',
        p: [
          'MacBooks com Apple Silicon usam memória unificada: a mesma RAM atende os apps e os gráficos. Muitos modelos de MacBook Air e MacBook Pro têm 8 GB, e os mais novos começam em 16 GB. Navegadores, apps de chat e ferramentas criativas podem usar a maior parte disso sozinhos.',
          'Não dá para adicionar RAM a esses MacBooks depois, então ficar de olho no que a usa é a forma prática de mantê-los rápidos.',
        ],
      },
      {
        h: 'Observe a pressão de memória, não a memória livre',
        p: [
          'O macOS enche a RAM que sobra com caches de propósito, então “quase nenhuma memória livre” é normal. A pressão de memória conta a história real: verde está bem, amarelo significa que o macOS está comprimindo memória, e vermelho que os apps precisam de mais do que há e o Mac está usando o disco para swap.',
        ],
      },
      {
        h: 'O que faz um bom limpador de memória para MacBook',
        p: ['Ele deve explicar a memória, não escondê-la:'],
        list: [
          'Mostra ao vivo a pressão, o swap e a memória comprimida',
          'Lista os apps que mais usam memória agora',
          'Avisa quando a memória está acabando',
          'Permite encerrar um app pesado com segurança, pedindo antes para salvar o trabalho',
          'Nunca promete “turbinar” a velocidade esvaziando a RAM',
        ],
        after: [
          'Apps que esvaziam a RAM só jogam fora caches que o macOS carrega de novo logo depois. O MacDiskCleaner mostra a causa e deixa você decidir o que encerrar.',
        ],
      },
      {
        h: 'Libere RAM em um MacBook sem nenhum app',
        p: ['Estes passos funcionam em qualquer Mac:'],
        list: [
          'Encerre os apps que não está usando, começando pelo maior no Monitor de Atividade',
          'Feche as abas do navegador de que não precisa, principalmente vídeos e apps web',
          'Reinicie apps que estão abertos há dias',
          'Remova itens de início desnecessários em Ajustes do Sistema → Geral → Itens de Início',
          'Reinicie o Mac de vez em quando para limpar tudo',
        ],
      },
      {
        h: 'Memória e armazenamento trabalham juntos',
        p: [
          'Quando falta memória, o macOS usa o disco de inicialização para o swap. Se o disco está quase cheio, isso fica lento e o Mac inteiro trava. Mantenha pelo menos 10–15% do disco livre; o limpador de armazenamento do MacDiskCleaner encontra caches, duplicados e arquivos grandes para abrir espaço.',
        ],
      },
      {
        h: 'Quando um MacBook simplesmente precisa de mais memória',
        p: [
          'Se a pressão de memória fica amarela ou vermelha todos os dias só com seus apps normais abertos, falta RAM para o seu trabalho. Fechar apps ajuda por um tempo, mas para vídeo, design ou desenvolvimento pesados, a solução duradoura é um MacBook com 16 GB ou mais.',
        ],
      },
    ],
    ctaTitle: 'Veja qual app deixa seu MacBook lento',
    ctaText: 'Download grátis. O monitor de memória, o widget da barra de menus e o alerta de memória baixa são grátis.',
  },
}
