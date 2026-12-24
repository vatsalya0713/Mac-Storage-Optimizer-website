import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'O MacDiskCleaner é seguro? Como protegemos seus arquivos',
  metaDescription: 'O MacDiskCleaner move tudo para o Lixo, bloqueia caminhos protegidos do sistema, analisa localmente sem enviar nada e publica um checksum de cada versão.',
  breadcrumb: 'Segurança e privacidade',
  h1: 'Feito para',
  h1Accent: 'merecer confiança.',
  lead: 'Um limpador só é útil se você puder confiar seus arquivos a ele. Veja exatamente como o MacDiskCleaner os protege.',
  promises: [
    {
      title: 'Tudo vai primeiro para o Lixo',
      text: 'Nenhum arquivo é apagado diretamente. A limpeza usa o Lixo do macOS, então o que você remover pode ser colocado de volta até esvaziá-lo.',
    },
    {
      title: 'Caminhos protegidos não são tocados',
      text: 'Pastas do sistema, suas Chaves, Preferências e bancos de dados de privacidade ficam em uma lista de bloqueio fixa. Cada exclusão é comparada com ela logo antes de acontecer, seja qual for a tela em que você clicou.',
    },
    {
      title: 'Você aprova cada exclusão',
      text: 'Nada é removido sem você ver. Projetos recentes, arquivos do Xcode Archives e itens parecidos são marcados como “Review first” (revise antes) e ficam sem seleção.',
    },
    {
      title: 'A análise fica no seu Mac',
      text: 'Nomes, caminhos e conteúdos dos arquivos são analisados localmente e nunca enviados. As únicas conexões são a ativação da licença, o pagamento, a verificação de atualizações e, no plano grátis, o total de espaço limpo (um número, sem detalhes dos arquivos).',
    },
    {
      title: 'Você escolhe o que é analisado',
      text: 'Selecione toda a Pasta Pessoal ou só as pastas que quiser. Os resultados ficam apenas no seu Mac e podem ser apagados a qualquer momento.',
    },
    {
      title: 'Atualizações verificadas',
      text: 'Cada versão publica um checksum SHA-256. O atualizador integrado se recusa a instalar um download que não corresponda a ele.',
    },
  ],
  sizeTitle: 'Por que o download tem só {size} MB?',
  sizeText: 'Porque ele é nativo de verdade. O MacDiskCleaner é escrito em Swift e SwiftUI, as linguagens da própria Apple para o macOS, e usa diretamente as APIs integradas de arquivos e do Lixo. Não há motor de navegador nem runtime embutido, então um download pequeno é exatamente o que se espera de um utilitário nativo e focado.',
  verifyTitle: 'Verifique seu download',
  verifyText: 'Versão {version}. Compare este checksum com o seu arquivo usando o comando do Terminal abaixo.',
  notarizedNote: 'O MacDiskCleaner é distribuído diretamente por este site, assinado com um Apple Developer ID e autenticado pela Apple: cada versão passa pelo serviço de autenticação da Apple antes de ser publicada, então o macOS a reconhece como vinda de um desenvolvedor identificado. As atualizações são instaladas pelo próprio app, e cada download é comparado com seu checksum SHA-256.',
  faq: [
    {
      q: 'O MacDiskCleaner pode apagar arquivos do sistema?',
      a: 'Não. Pastas do sistema, Chaves, Preferências e bancos de dados de privacidade ficam em uma lista de bloqueio conferida imediatamente antes de cada exclusão, então nunca podem ser removidos, nem por engano.',
    },
    {
      q: 'Posso desfazer uma limpeza?',
      a: 'Sim. Tudo é movido para o Lixo; abra o Lixo e use Colocar de Volta enquanto não esvaziá-lo.',
    },
    {
      q: 'Precisa de Acesso Total ao Disco?',
      a: 'É opcional. Sem ele, as análises pulam as pastas que o macOS protege (como os dados do Mail e do Safari). Com ele, elas também são vistas. Você pode conceder ou revogar quando quiser em Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco.',
    },
    {
      q: 'Que dados saem do meu Mac?',
      a: 'Só a sua chave de licença e um ID de hardware com hash durante a ativação, o total de espaço limpo no plano grátis (um único número), a página de pagamento quando você compra e uma verificação de versão para atualizações. Nomes, caminhos e conteúdos de arquivos nunca são enviados.',
    },
  ],
}
