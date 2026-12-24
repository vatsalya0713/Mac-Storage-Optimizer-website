import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner x CleanMyMac (2026): $12.99 uma vez ou assinatura',
  metaDescription: 'MacDiskCleaner x CleanMyMac, com o OnyX como referência: assinatura ou preço único, versões grátis, recursos, ferramentas contra malware e segurança comparados.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner ou CleanMyMac',
  lead: 'Dois limpadores de Mac populares com modelos de preço bem diferentes, uma assinatura anual e $12.99 uma única vez, além do OnyX, grátis, como referência. Aqui está uma comparação honesta para você escolher o certo.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    {
      label: 'Preço',
      values: [
        'Versão grátis + Pro por $12.99, uma vez',
        'Assinatura (a partir de cerca de $39.95/ano) ou uma licença única mais cara',
        'Grátis',
      ],
    },
    {
      label: 'Opção grátis',
      values: [
        'Grátis para sempre: análise completa + 2 GB de limpeza',
        'Teste de 7 dias, depois plano pago',
        'Totalmente grátis',
      ],
    },
    { label: 'Limpeza de lixo e cache', values: [true, true, true] },
    { label: 'Localizador de duplicados', values: [true, true, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, true, false] },
    { label: 'Desinstalador de apps (remove restos)', values: ['Pro', true, false] },
    { label: 'Limpeza de desenvolvimento (Xcode, node_modules…)', values: [true, 'Em parte', false] },
    { label: 'Verificação de malware', values: [false, true, false] },
    { label: 'Scripts avançados de manutenção do sistema', values: [false, 'Alguns', true] },
    { label: 'Interface guiada, boa para iniciantes', values: [true, true, false] },
    { label: 'Move os arquivos primeiro para o Lixo', values: [true, true, 'Depende da tarefa'] },
  ],
  tableNote: 'Os preços dos concorrentes são valores de tabela aproximados e variam por região e promoção. Veja o preço atual no site de cada empresa.',
  differencesTitle: 'As principais diferenças',
  differences: [
    {
      title: 'Modelo de preço',
      text: 'O CleanMyMac é vendido principalmente por assinatura anual; a licença única cobre só a versão principal atual. O OnyX é grátis. O MacDiskCleaner tem uma versão grátis que nunca expira e um único upgrade Pro de $12.99 com atualizações vitalícias.',
    },
    {
      title: 'Abrangência',
      text: 'O CleanMyMac é o pacote mais amplo: limpeza, verificação de malware, ferramentas de desempenho e atualizador de apps. O MacDiskCleaner foca no armazenamento: arquivos inúteis, duplicados, arquivos grandes e antigos, caches de desenvolvimento, desinstalação e privacidade. O OnyX é uma caixa de ferramentas de manutenção para usuários experientes.',
    },
    {
      title: 'Facilidade de uso',
      text: 'O CleanMyMac e o MacDiskCleaner guiam você e mostram o que é cada item antes de remover. O OnyX dá acesso a tarefas poderosas do sistema com pouca explicação, então é melhor para quem já sabe o que elas fazem.',
    },
  ],
  verdictTitle: 'Qual você deve escolher?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Melhor se você quer um limpador focado em armazenamento e sem assinatura: uma versão grátis que dá para usar de verdade e depois $12.99 uma vez.',
    },
    {
      name: 'CleanMyMac',
      text: 'Melhor se você quer o conjunto de recursos mais amplo, com verificação de malware, e não se importa com uma taxa anual.',
    },
    {
      name: 'OnyX',
      text: 'Melhor para usuários técnicos que querem ferramentas de manutenção manuais e grátis e não precisam localizar duplicados nem arquivos grandes.',
    },
  ],
  faq: [
    {
      q: 'O CleanMyMac é melhor que o OnyX?',
      a: 'Eles fazem coisas diferentes. O CleanMyMac é um limpador completo, guiado e pago, com verificação de malware; o OnyX é um utilitário de manutenção grátis para usuários avançados. Se você quer principalmente recuperar espaço em disco, um limpador focado como o MacDiskCleaner resolve por $12.99, pagos uma vez.',
    },
    {
      q: 'Existe uma alternativa grátis ao CleanMyMac?',
      a: 'Sim. O OnyX é totalmente grátis, mas técnico. O MacDiskCleaner tem uma versão grátis sem limite de tempo: analise tudo e limpe até 2 GB, e pague $12.99 uma vez se precisar de mais.',
    },
    {
      q: 'O CleanMyMac é por assinatura?',
      a: 'Na maior parte, sim. A MacPaw vende o CleanMyMac por assinatura anual e também oferece uma licença única que inclui atualizações só da versão principal atual.',
    },
    {
      q: 'Posso usar o MacDiskCleaner e o OnyX juntos?',
      a: 'Sim. Você pode usar o OnyX para scripts de manutenção de vez em quando e o MacDiskCleaner para encontrar e remover com segurança os arquivos que realmente ocupam espaço.',
    },
  ],
  ctaTitle: 'Teste o MacDiskCleaner antes de decidir',
  ctaText: 'Download grátis, sem conta. Veja exatamente o que ele encontra no seu Mac.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner x OnyX em detalhes' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner ou DaisyDisk' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Os melhores limpadores de Mac grátis' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner x DaisyDisk (2026): mapa do disco ou limpeza guiada',
  metaDescription: 'O DaisyDisk ($9.99) mapeia o disco e você apaga manualmente; o MacDiskCleaner encontra arquivos inúteis, duplicados e grandes para você, com uma versão grátis.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner ou DaisyDisk',
  lead: 'O DaisyDisk desenha um belo mapa do disco e você decide o que apagar. O MacDiskCleaner procura arquivos inúteis, duplicados e grandes para você, e tem uma versão grátis de verdade.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: 'Preço', values: ['Versão grátis + Pro por $12.99, uma vez', '$9.99, uma vez'] },
    { label: 'Opção grátis', values: ['Analise tudo + limpe até 2 GB', 'O teste analisa, mas não apaga'] },
    { label: 'Mapa visual interativo do disco', values: [false, true] },
    { label: 'Navegador de pastas por tamanho', values: ['Space Lens', true] },
    { label: 'Limpeza de lixo e cache', values: [true, false] },
    { label: 'Localizador de duplicados', values: [true, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, 'Manualmente, pelo mapa'] },
    { label: 'Desinstalador de apps (remove restos)', values: ['Pro', false] },
    { label: 'Limpeza de desenvolvimento (Xcode, node_modules…)', values: [true, false] },
    { label: 'Arquivos revisados antes da exclusão', values: [true, true] },
  ],
  tableNote: 'Preço do DaisyDisk conforme o site do desenvolvedor; uma licença cobre até cinco Macs pessoais.',
  differencesTitle: 'As principais diferenças',
  differences: [
    {
      title: 'Explorar ou encontrar',
      text: 'O DaisyDisk é a melhor forma de ver para onde foi o espaço: o mapa em anéis permite entrar em qualquer pasta. O MacDiskCleaner, por sua vez, procura tipos específicos de desperdício (duplicados, caches, downloads antigos, dados de desenvolvimento) e os lista para você.',
    },
    {
      title: 'Limpeza',
      text: 'No DaisyDisk você reúne os itens e os apaga por conta própria. O MacDiskCleaner sugere o que é seguro, marca o que tem risco como “Review first” (revise antes) e move tudo para o Lixo.',
    },
    {
      title: 'Uso grátis',
      text: 'O teste do DaisyDisk analisa, mas não apaga. A versão grátis do MacDiskCleaner analisa tudo e limpa até 2 GB no total, sem limite de tempo.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk e MacDiskCleaner na prática',
    sections: [
      {
        h: 'Como o DaisyDisk funciona',
        p: [
          'Você escolhe um disco, e o DaisyDisk o analisa e desenha um mapa em anéis. Cada anel é um nível de pastas, e o tamanho de cada segmento mostra quanto espaço ele ocupa, então uma pasta enorme salta aos olhos. Você clica para entrar, arrasta o que não quer mais para o coletor na parte de baixo e apaga os itens reunidos quando terminar.',
          'É um ótimo jeito de explorar. Mas as decisões são todas suas: o DaisyDisk mostra que uma pasta tem 40 GB, não se o conteúdo dela pode ser removido com segurança.',
        ],
      },
      {
        h: 'Como o MacDiskCleaner funciona',
        p: [
          'O MacDiskCleaner parte dos tipos de desperdício que costumam encher um Mac e procura diretamente por eles. Os duplicados são comparados pelo conteúdo, então cópias renomeadas também aparecem. Arquivos grandes e antigos, downloads esquecidos, arquivos inúteis e caches, e dados de desenvolvimento como o DerivedData do Xcode, simuladores e node_modules têm cada um sua própria lista, com tamanhos e locais.',
          'O que você remove vai primeiro para o Lixo e pode ser restaurado em “Recently Deleted” (apagados recentemente). Para ver pasta por pasta, o Space Lens lista as pastas por tamanho, embora não seja um mapa em anéis.',
        ],
      },
      {
        h: 'Onde cada um deixa a desejar',
        p: [
          'O DaisyDisk não consegue dizer quais duas fotos são idênticas nem quais caches serão recriados, então você precisa saber o que está vendo. O MacDiskCleaner não tem o mapa visual do DaisyDisk, e a versão grátis para depois de 2 GB de limpeza no total; a análise continua grátis.',
        ],
      },
      {
        h: 'E os Dados do Sistema?',
        p: [
          'Os dois apps mostram uma grande quantidade de Dados do Sistema ou espaço “oculto” que não dá para simplesmente abrir. Em geral são caches, registros, instantâneos locais do Time Machine e arquivos de suporte de apps. Nenhum dos dois deve ser usado para apagar pastas do sistema às cegas; nosso guia sobre Dados do Sistema explica o que é seguro remover e como.',
        ],
      },
    ],
  },
  verdictTitle: 'Qual você deve escolher?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Melhor se você quer que o app encontre o desperdício (duplicados, arquivos inúteis, caches de desenvolvimento) e o remova com segurança.',
    },
    {
      name: 'DaisyDisk',
      text: 'Melhor se você gosta de explorar o disco visualmente e prefere decidir tudo manualmente.',
    },
  ],
  faq: [
    {
      q: 'O que o DaisyDisk faz de diferente?',
      a: 'O ponto forte do DaisyDisk é o mapa interativo do disco em anéis: você explora as pastas visualmente e apaga manualmente. Ele não procura sozinho duplicados, arquivos inúteis nem restos de apps.',
    },
    {
      q: 'Posso usar os dois?',
      a: 'Claro. Você pode explorar o armazenamento com o DaisyDisk e usar o MacDiskCleaner para detectar duplicados e arquivos inúteis automaticamente, removendo tudo com segurança pelo Lixo.',
    },
    {
      q: 'O MacDiskCleaner tem uma visão gráfica do uso?',
      a: 'Sim: a tela Storage (armazenamento) mostra o uso por categoria, e o Space Lens lista as pastas por tamanho para você entrar nelas. Não é um mapa em anéis como o do DaisyDisk.',
    },
    {
      q: 'O DaisyDisk é grátis?',
      a: 'O DaisyDisk tem um teste grátis que analisa o disco, mas apagar arquivos exige a licença de $9.99.',
    },
    {
      q: 'O DaisyDisk encontra arquivos duplicados?',
      a: 'Não. Ele mostra quanto espaço pastas e arquivos ocupam, mas não compara o conteúdo. O localizador do MacDiskCleaner compara o conteúdo, então também pega cópias com nomes diferentes.',
    },
    {
      q: 'Qual é melhor, DaisyDisk ou MacDiskCleaner?',
      a: 'Depende de como você gosta de trabalhar. Se quer explorar o disco visualmente e decidir tudo, o DaisyDisk é ótimo. Se quer que o app encontre duplicados, arquivos inúteis, downloads antigos e dados de desenvolvimento, o MacDiskCleaner combina mais, e você pode testá-lo grátis.',
    },
  ],
  ctaTitle: 'Deixe o MacDiskCleaner encontrar o desperdício',
  ctaText: 'Download grátis: duplicados, arquivos inúteis e arquivos grandes em uma só análise.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Como encontrar arquivos grandes no Mac' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    {
      href: '/blog/best-mac-storage-cleaner-apps-2026',
      label: 'Os melhores apps para limpar o armazenamento do Mac',
    },
    { href: '/clear-system-data-mac', label: 'Como limpar os Dados do Sistema no Mac' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner x OnyX (2026): qual limpador de Mac grátis é para você?',
  metaDescription: 'OnyX x MacDiskCleaner: ferramentas de manutenção grátis para usuários avançados ou um limpador guiado que acha duplicados e arquivos grandes, com versão grátis.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner ou OnyX',
  lead: 'O OnyX é um utilitário de manutenção grátis e poderoso para usuários técnicos. O MacDiskCleaner é guiado, bom para iniciantes, e encontra os duplicados e arquivos grandes que o OnyX não procura.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: 'Preço', values: ['Versão grátis + Pro por $12.99, uma vez', 'Grátis'] },
    { label: 'Limpeza de lixo e cache', values: [true, true] },
    { label: 'Localizador de duplicados', values: [true, false] },
    { label: 'Localizador de arquivos grandes e antigos', values: [true, false] },
    { label: 'Navegador de pastas por tamanho', values: ['Space Lens', false] },
    { label: 'Desinstalador de apps (remove restos)', values: ['Pro', false] },
    { label: 'Limpeza de desenvolvimento (Xcode, node_modules…)', values: [true, false] },
    { label: 'Gerenciador de itens de início', values: ['Pro', false] },
    { label: 'Scripts de manutenção, reconstrução do Spotlight/Launch Services', values: [false, true] },
    { label: 'Ajustes ocultos do macOS', values: [false, true] },
    { label: 'Um só app para todos os macOS recentes', values: [true, 'Uma versão separada para cada macOS'] },
    { label: 'Mostra antes o que será removido', values: [true, 'Em parte'] },
  ],
  tableNote: 'O OnyX é desenvolvido pela Titanium Software, que publica uma versão específica para cada versão principal do macOS.',
  differencesTitle: 'As principais diferenças',
  differences: [
    {
      title: 'Finalidade',
      text: 'O OnyX é uma caixa de ferramentas de manutenção: executa scripts, reconstrói bancos de dados e índices, limpa caches e dá acesso a ajustes ocultos. O MacDiskCleaner foi feito para responder “o que está usando meu espaço?” e remover com segurança.',
    },
    {
      title: 'Encontrar espaço',
      text: 'O MacDiskCleaner procura duplicados, arquivos grandes e antigos, downloads antigos, caches de desenvolvimento e restos de apps, com o tamanho de cada um. O OnyX não localiza duplicados nem arquivos grandes.',
    },
    {
      title: 'Para quem é',
      text: 'O OnyX parte do princípio de que você sabe o que cada tarefa faz. O MacDiskCleaner explica cada item, marca o que tem risco como “Review first” (revise antes) e move tudo para o Lixo.',
    },
  ],
  deepDive: {
    title: 'OnyX e MacDiskCleaner na prática',
    sections: [
      {
        h: 'No que o OnyX é bom',
        p: [
          'O OnyX brilha quando o próprio macOS se comporta mal. Se o Spotlight para de encontrar arquivos, você pode reconstruir o índice. Se o menu “Abrir Com” mostra apps repetidos, pode reconstruir o banco de dados do Launch Services. Ele também executa tarefas de manutenção do macOS, limpa caches do sistema e do usuário e muda ajustes ocultos do Finder, do Dock e das capturas de tela que não têm botão nos Ajustes do Sistema.',
          'Como o OnyX é feito para uma versão do macOS por vez, baixe a que corresponde ao seu sistema. Na primeira abertura, ele oferece verificar a estrutura do disco de inicialização, e algumas tarefas pedem a senha de administrador ou uma reinicialização.',
        ],
      },
      {
        h: 'No que o MacDiskCleaner é bom',
        p: [
          'O MacDiskCleaner responde a outra pergunta: o que está enchendo meu disco e o que posso remover com segurança? Uma análise mostra o uso por categoria, e o Space Lens lista as pastas por tamanho. Telas separadas encontram arquivos duplicados (comparados pelo conteúdo, não só pelo nome), arquivos grandes e antigos, downloads esquecidos, arquivos inúteis e caches, e dados de desenvolvimento como o DerivedData do Xcode, simuladores e pastas node_modules.',
          'Cada item mostra tamanho e local antes da remoção, e os arquivos removidos vão primeiro para o Lixo: se mudar de ideia, restaure-os em “Recently Deleted” (apagados recentemente).',
        ],
      },
      {
        h: 'Uma observação sobre limpar caches',
        p: [
          'Os dois apps podem limpar caches, mas eles são recriados conforme você usa o Mac. Limpá-los libera espaço por um tempo e pode deixar os apps um pouco mais lentos na primeira abertura depois disso. Na maioria dos Macs, os maiores ganhos estão em outro lugar: fotos e vídeos duplicados, instaladores e imagens de disco antigos, downloads grandes e dados de compilação. É aí que o MacDiskCleaner mais se concentra.',
        ],
      },
      {
        h: 'Dá para usar os dois?',
        p: [
          'Sim, eles não entram em conflito. Uma boa rotina é usar o MacDiskCleaner quando o espaço está acabando e deixar o OnyX para a manutenção ocasional, quando algo no macOS para de funcionar direito. Só evite limpar caches nos dois apps ao mesmo tempo.',
        ],
      },
    ],
  },
  verdictTitle: 'Qual você deve escolher?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: 'Melhor se o seu objetivo é recuperar espaço em disco com segurança, com uma análise guiada e uma versão grátis que nunca expira.',
    },
    {
      name: 'OnyX',
      text: 'Melhor se você quer manutenção e personalização manuais e grátis do sistema e fica à vontade com opções técnicas.',
    },
  ],
  faq: [
    {
      q: 'É seguro usar o OnyX?',
      a: 'O OnyX é um utilitário grátis conhecido há muitos anos. É seguro quando usado como previsto, mas supõe que você entende cada tarefa: não há uma tela guiada dizendo “isto é seguro limpar”.',
    },
    {
      q: 'O OnyX encontra arquivos duplicados ou grandes?',
      a: 'Não. O OnyX foca em manutenção, limpeza de caches e ajustes. Para encontrar duplicados e arquivos grandes, você precisa de outra ferramenta, como o MacDiskCleaner.',
    },
    {
      q: 'O OnyX é grátis?',
      a: 'Sim, o OnyX é grátis. Baixe-o apenas do desenvolvedor, a Titanium Software, e escolha a versão que corresponde ao seu macOS.',
    },
    {
      q: 'Por que pagar o MacDiskCleaner Pro se o OnyX é grátis?',
      a: 'Talvez você não precise: a versão grátis analisa tudo e limpa até 2 GB. O Pro ($12.99 uma vez) tira o limite e adiciona um desinstalador guiado, limpeza de privacidade, gerenciador de inicialização e análises agendadas.',
    },
    {
      q: 'O OnyX funciona no macOS mais recente?',
      a: 'O OnyX publica uma versão separada para cada macOS principal, e a nova pode chegar algum tempo depois de a Apple lançar o sistema. Confira no site do desenvolvedor qual versão corresponde ao seu Mac. O MacDiskCleaner é um único app para o macOS 12 Monterey e posteriores.',
    },
    {
      q: 'Posso usar o OnyX e o MacDiskCleaner no mesmo Mac?',
      a: 'Sim. Eles não entram em conflito: use o MacDiskCleaner para encontrar e remover o que ocupa espaço e o OnyX para a manutenção ocasional do sistema. Evite limpar caches nos dois ao mesmo tempo.',
    },
  ],
  ctaTitle: 'Veja o que o OnyX não mostra',
  ctaText: 'Download grátis: encontre duplicados, arquivos grandes e restos de apps em uma só análise.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: 'Os melhores limpadores de Mac grátis' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Como limpar arquivos inúteis no Mac' },
  ],
}
