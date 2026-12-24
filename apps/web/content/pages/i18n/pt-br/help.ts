import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Ajuda do MacDiskCleaner — Instalação, limpeza, Auto-Clean e licenças',
  metaDescription: 'Como configurar o MacDiskCleaner, limpar com segurança, usar o Auto-Clean, os alertas e o widget da barra de menus, ativar ou mudar a licença Pro e falar com o suporte.',
  breadcrumb: 'Ajuda',
  h1: 'MacDiskCleaner',
  h1Accent: 'Central de ajuda',
  lead: 'Respostas rápidas para começar, limpar com segurança, usar o Auto-Clean, cuidar da licença Pro e resolver problemas comuns.',
  topicsTitle: 'Navegue por assunto',
  topics: [
    {
      id: 'start',
      title: 'Primeiros passos',
      summary: 'Instalação, primeira análise e Acesso Total ao Disco.',
      items: [
        {
          q: 'Como instalo o MacDiskCleaner?',
          a: 'Baixe em macdiskcleaner.com, abra o arquivo e arraste o MacDiskCleaner para a pasta Aplicativos. Abra por ali; se o macOS perguntar se deve abrir um app baixado da internet, clique em Abrir.',
        },
        {
          q: 'Como faço a primeira análise?',
          a: 'Clique em “Scan” (analisar) no Dashboard (painel) e escolha o que procurar. A análise é grátis e ilimitada, e nada é removido até você decidir limpar.',
        },
        {
          q: 'Preciso permitir o Acesso Total ao Disco?',
          a: 'É opcional. Sem ele, o macOS esconde algumas pastas (Mail, Mensagens, Safari e dados de alguns apps), e os resultados ficam menos completos. Para permitir, abra Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco, ative o MacDiskCleaner e depois encerre e reabra o app.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Limpar com segurança',
      summary: 'O que é removido e como desfazer.',
      items: [
        {
          q: 'Para onde vão os arquivos removidos?',
          a: 'Tudo o que o MacDiskCleaner remove vai primeiro para o Lixo. Abra “Recently Deleted” (apagados recentemente) na barra lateral para ver o que foi removido e recuperar itens, desde que o Lixo não tenha sido esvaziado.',
        },
        {
          q: 'Como esvazio o Lixo?',
          a: 'Abra “Trash” (Lixo) na barra lateral para ver quanto espaço ele ocupa e o que contém; depois clique em “Empty Trash” (esvaziar Lixo) e confirme. Esvaziar apaga os arquivos para sempre, então confira “Recently Deleted” antes se puder querer algo de volta.',
        },
        {
          q: 'Posso impedir o MacDiskCleaner de mexer em uma pasta?',
          a: 'Sim. Em Settings (Ajustes), adicione a pasta em “Never touch these folders” (nunca mexer nestas pastas). Ela fica fora dos resultados e o app nunca poderá removê-la.',
        },
        {
          q: 'É seguro limpar caches?',
          a: 'Sim. Os apps recriam os caches quando precisam. O MacDiskCleaner nunca toca nas pastas do sistema do macOS; no máximo, a primeira abertura de um app depois da limpeza fica um pouco mais lenta.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, alertas e barra de menus',
      summary: 'Limpeza automática, notificações e o widget.',
      items: [
        {
          q: 'Como funciona o Auto-Clean?',
          a: 'Ative em Settings → Auto-Clean (Ajustes → Limpeza automática) e escolha a cada 7 dias ou todo mês. Ele move para o Lixo caches de apps, registros e arquivos temporários antigos da sua pasta pessoal. Pula apps abertos e tudo o que mudou no último dia, e nunca toca em documentos, fotos ou backups. No plano grátis, usa sua cota de limpeza grátis; no Pro, não há limite.',
        },
        {
          q: 'O que são os alertas inteligentes?',
          a: 'Avisos curtos quando o disco de inicialização está quase cheio, a memória está baixa, um app ocupa a CPU por minutos ou o Mac está esquentando. Desative todos, ou só um tipo, em Settings → Alerts & Menu Bar (Ajustes → Alertas e barra de menus).',
        },
        {
          q: 'O que o widget da barra de menus mostra e como escondo?',
          a: 'Clique no ícone para ver disco, CPU, memória, bateria, rede e os três apps que mais consomem, além do botão “Clean” (limpar) e do “Scan” (analisar) com um clique. Em Settings → Menu bar (Ajustes → Barra de menus), escolha o que aparece ao lado do ícone (espaço livre, CPU, memória, bateria ou só o ícone) ou desative o widget. Encerrar apps pesados pelo painel faz parte do Pro.',
        },
        {
          q: 'O que é AI Data (dados de IA)?',
          a: 'Encontra modelos de IA, conjuntos de dados e caches baixados por apps como Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan e DiffusionBee, muitas vezes com dezenas de gigabytes. Cada cartão diz como os modelos voltam, apps abertos são pulados e tudo vai primeiro para o Lixo. Os modelos da própria Apple aparecem, mas só o macOS pode removê-los.',
        },
        {
          q: 'Qual é a diferença entre o monitor grátis e o do Pro?',
          a: 'Todos têm leituras em tempo real de CPU, memória, disco, rede e bateria, com o último minuto de histórico e os três principais apps. O Pro acrescenta histórico de 5 e 15 minutos, todos os apps abertos, ordenação por memória ou disco e encerrar apps pesados.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro e licenças',
      summary: 'Comprar, ativar e mudar sua licença.',
      items: [
        {
          q: 'O que o plano grátis inclui?',
          a: 'Análise do Mac inteiro, todas as telas de resultados, Auto-Clean, alertas inteligentes, o widget da barra de menus e o monitor em tempo real, além de até 2 GB de limpeza no total. O Pro custa $12.99 uma única vez, tira o limite e acrescenta o desinstalador de apps, a limpeza de privacidade, o gerenciador de inicialização, o monitor completo e as análises agendadas.',
        },
        {
          q: 'Paguei. Como libero o Pro?',
          a: 'Se você comprou dentro do app, o Pro é liberado sozinho em alguns segundos. A chave de licença também chega por e-mail: clique no ícone de chave na barra lateral (ou Settings → License → Enter Key, ou seja, Ajustes → Licença → Inserir chave) e cole.',
        },
        {
          q: 'Como passo minha licença para um Mac novo?',
          a: 'No Mac antigo, abra Settings → License → Manage… (Ajustes → Licença → Gerenciar) e escolha “Deactivate on This Mac” (desativar neste Mac). Depois, digite a mesma chave no Mac novo. Se o Mac antigo não existe mais, escreva para o suporte e liberamos a chave.',
        },
        {
          q: 'Posso pedir reembolso?',
          a: 'Sim, em até 30 dias após a compra. Envie uma mensagem pela página de contato (macdiskcleaner.com/contact) com o e-mail usado na compra.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Solução de problemas',
      summary: 'Problemas comuns e soluções rápidas.',
      items: [
        {
          q: 'A janela de pagamento não abriu.',
          a: 'Confirme que está na versão mais recente (MacDiskCleaner → Check for Updates…, ou seja, Buscar atualizações). Na janela de pagamento, você também pode clicar em “Open in Browser” (abrir no navegador). Depois de pagar, o Pro é liberado automaticamente, ou você pode digitar a chave recebida por e-mail.',
        },
        {
          q: 'Uma pasta aparece vazia ou os resultados parecem pequenos.',
          a: 'O macOS provavelmente está escondendo pastas protegidas. Permita o Acesso Total ao Disco (veja Primeiros passos) e analise de novo.',
        },
        {
          q: 'Como atualizo o app?',
          a: 'Escolha MacDiskCleaner → Check for Updates… (Buscar atualizações) na barra de menus ou ative a busca automática em Settings → Updates (Ajustes → Atualizações).',
        },
        {
          q: 'Minha atualização fica parada em “Installing”. O que fazer?',
          a: 'Isso pode acontecer nas versões 1.2.0 a 1.2.2. Pressione Option-Command-Esc, escolha MacDiskCleaner e clique em Forçar Encerrar. Depois disso, a atualização termina sozinha.',
        },
        {
          q: 'Como desinstalo o MacDiskCleaner?',
          a: 'Encerre o app e arraste-o de Aplicativos para o Lixo. Os ajustes e o histórico de análises ficam em ~/Library/Application Support/MacStorageOptimizer, se quiser remover também.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacidade',
      summary: 'O que fica no seu Mac.',
      items: [
        {
          q: 'O MacDiskCleaner envia meus arquivos?',
          a: 'Não. A análise e a verificação de duplicados acontecem no seu Mac. Nomes, caminhos e conteúdo nunca são enviados.',
        },
        {
          q: 'O que a estatística anônima de uso envia?',
          a: 'Uma vez por dia: um ID de instalação anônimo, a versão do app e do macOS, o idioma do app e se você usa a versão Grátis ou Pro. Desative em Settings → Privacy → “Share anonymous usage count” (compartilhar estatística anônima de uso).',
        },
      ],
    },
  ],
  contactTitle: 'Ainda precisa de ajuda?',
  contactText: 'Escreva para nós e uma pessoa de verdade responderá, normalmente em um dia útil.',
  contactButton: 'Falar com o suporte',
  guidesLink: 'Ler os guias de armazenamento',
}
