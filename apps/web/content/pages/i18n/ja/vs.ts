import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleanerとCleanMyMacの比較（2026）：買い切りか、サブスクか',
  metaDescription: 'MacDiskCleanerとCleanMyMacを比較（参考にOnyXも）。サブスクリプションと買い切り、無料版、機能、マルウェア対策、安全性を並べて解説します。',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleanerとCleanMyMacの比較',
  lead: '人気のMacクリーナー2つは、価格の仕組みが大きく違います。年間サブスクリプションと、$12.99の買い切りです。参考として無料のOnyXも加え、公平に比較しました。',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    { label: '価格', values: ['無料版＋Pro $12.99（買い切り）', 'サブスクリプション（年額 約$39.95から）、または高めの買い切りライセンス', '無料版'] },
    { label: '無料で使える範囲', values: ['ずっと無料：フルスキャン＋2 GBの整理', '7日間の体験版、その後は有料プラン', '完全無料'] },
    { label: '不要ファイルとキャッシュの整理', values: [true, true, true] },
    { label: '重複ファイルの検出', values: [true, true, false] },
    { label: '大容量・古いファイルの検出', values: [true, true, false] },
    { label: 'アプリのアンインストール（残りファイルも削除）', values: ['Pro', true, false] },
    { label: '開発データの整理（Xcode、node_modulesなど）', values: [true, '一部のみ', false] },
    { label: 'マルウェアのスキャン', values: [false, true, false] },
    { label: '高度なシステムメンテナンススクリプト', values: [false, '一部', true] },
    { label: '案内付きで初心者にもやさしい画面', values: [true, true, false] },
    { label: 'ファイルをまずゴミ箱へ移動', values: [true, true, '作業による'] },
  ],
  tableNote: '他社の価格はおおよその定価で、地域やキャンペーンによって異なります。最新の価格は各社のサイトでご確認ください。',
  differencesTitle: '主な違い',
  differences: [
    {
      title: '価格の仕組み',
      text: 'CleanMyMacは主に年間サブスクリプションで販売され、買い切りライセンスは現在のメジャーバージョンだけが対象です。OnyXは無料です。MacDiskCleanerには期限のない無料版と、永久アップデート付きの買い切りPro（$12.99）があります。',
    },
    {
      title: 'できることの範囲',
      text: 'CleanMyMacは最も幅広く、整理に加えてマルウェアスキャン、パフォーマンスツール、アプリのアップデータがあります。MacDiskCleanerはストレージに特化し、不要ファイル、重複、大容量・古いファイル、開発キャッシュ、アンインストール、プライバシーを扱います。OnyXは経験者向けのメンテナンスツールです。',
    },
    {
      title: '使いやすさ',
      text: 'CleanMyMacとMacDiskCleanerは操作を案内し、削除前に各項目が何かを示します。OnyXは強力なシステム操作をほとんど説明なしで提供するので、何をするのか理解している人に向いています。',
    },
  ],
  verdictTitle: 'どれを選ぶべき？',
  verdicts: [
    { name: 'MacDiskCleaner', text: 'サブスクリプションなしでストレージ整理に特化したアプリが欲しい人に。実際に使える無料版があり、その先は$12.99の買い切りです。' },
    { name: 'CleanMyMac', text: 'マルウェアスキャンも含む最も幅広い機能が欲しく、年額料金が気にならない人に。' },
    { name: 'OnyX', text: '技術に自信があり、無料で手動のメンテナンスツールが欲しく、重複や大容量ファイルの検出は不要な人に。' },
  ],
  faq: [
    {
      q: 'CleanMyMacはOnyXより優れていますか？',
      a: '役割が違います。CleanMyMacはマルウェアスキャン付きの案内型有料オールインワン、OnyXは上級者向けの無料メンテナンスツールです。主に空き容量を取り戻したいなら、MacDiskCleanerのような特化型クリーナーが$12.99の買い切りで足ります。',
    },
    {
      q: 'CleanMyMacの無料の代わりはありますか？',
      a: 'あります。OnyXは完全無料ですが上級者向けです。MacDiskCleanerには期限のない無料版があり、すべてをスキャンして2 GBまで整理できます。もっと必要なら$12.99を1回払うだけです。',
    },
    {
      q: 'CleanMyMacはサブスクリプションですか？',
      a: '主にそうです。MacPawはCleanMyMacを年間サブスクリプションで販売していますが、現在のメジャーバージョンのアップデートだけを含む買い切りライセンスもあります。',
    },
    {
      q: 'MacDiskCleanerとOnyXは一緒に使えますか？',
      a: 'はい。たまのメンテナンスにはOnyX、実際に容量を使っているファイルを見つけて安全に削除するにはMacDiskCleaner、と使い分けられます。',
    },
  ],
  ctaTitle: '決める前にMacDiskCleanerを試す',
  ctaText: '無料ダウンロード、アカウント不要。あなたのMacで何が見つかるか確かめてください。',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleanerとOnyXの詳しい比較' },
    { href: '/vs/daisydisk', label: 'MacDiskCleanerとDaisyDiskの比較' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '無料Macクリーナーのおすすめ' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleanerとDaisyDiskの比較（2026）：マップか、案内型か',
  metaDescription: 'DaisyDisk（$9.99）はディスクをマップで表示し、削除は手動。MacDiskCleanerは不要ファイル、重複、大容量ファイルを自動で見つけ、無料版もあります。',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleanerとDaisyDiskの比較',
  lead: 'DaisyDiskは美しいディスクマップを描き、何を削除するかはあなたが決めます。MacDiskCleanerは不要ファイル、重複、大容量ファイルを代わりに探し、本当に無料の無料版があります。',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: '価格', values: ['無料版＋Pro $12.99（買い切り）', '$9.99（買い切り）'] },
    { label: '無料で使える範囲', values: ['すべてをスキャン＋2 GBまで整理', '体験版はスキャンのみ、削除は不可'] },
    { label: '操作できるディスクマップ', values: [false, true] },
    { label: 'フォルダサイズの一覧', values: ['Space Lens', true] },
    { label: '不要ファイルとキャッシュの整理', values: [true, false] },
    { label: '重複ファイルの検出', values: [true, false] },
    { label: '大容量・古いファイルの検出', values: [true, 'マップを見て手動で'] },
    { label: 'アプリのアンインストール（残りファイルも削除）', values: ['Pro', false] },
    { label: '開発データの整理（Xcode、node_modulesなど）', values: [true, false] },
    { label: '削除前にファイルを確認', values: [true, true] },
  ],
  tableNote: 'DaisyDiskの価格は開発元のサイトによります。1ライセンスで個人のMac最大5台まで使えます。',
  differencesTitle: '主な違い',
  differences: [
    {
      title: '見て回るか、見つけてもらうか',
      text: 'DaisyDiskは容量がどこに消えたかを見るのに最適です。放射状のマップで、どのフォルダにも入っていけます。MacDiskCleanerは、重複、キャッシュ、古いダウンロード、開発データなど特定の無駄を探し、一覧にします。',
    },
    {
      title: '整理のしかた',
      text: 'DaisyDiskでは項目を集めて自分で削除します。MacDiskCleanerは安全なものを提案し、注意が必要なものには「Review first」（要確認）と表示し、すべてをゴミ箱に移動します。',
    },
    {
      title: '無料で使える範囲',
      text: 'DaisyDiskの体験版はスキャンできますが削除はできません。MacDiskCleanerの無料版はすべてをスキャンし、期限なしで合計2 GBまで整理できます。',
    },
  ],
  deepDive: {
    title: 'DaisyDiskとMacDiskCleanerを実際に使うと',
    sections: [
      {
        h: 'DaisyDiskの仕組み',
        p: [
          'ディスクを選ぶとDaisyDiskがスキャンし、放射状のマップを描きます。輪はフォルダの階層、各部分の大きさは使用容量を表すので、大きすぎるフォルダが一目でわかります。クリックで中に入り、不要なものを下のコレクタにドラッグし、最後にまとめて削除します。',
          '調べるにはとても優れた方法です。ただし判断はすべてあなた次第です。DaisyDiskはフォルダが40 GBだと示しますが、中身を削除して安全かどうかは教えてくれません。',
        ],
      },
      {
        h: 'MacDiskCleanerの仕組み',
        p: [
          'MacDiskCleanerは、Macを圧迫しがちな無駄の種類から出発し、それを直接探します。重複は中身で照合するので、名前を変えたコピーも見つかります。大容量・古いファイル、忘れていたダウンロード、不要ファイルとキャッシュ、XcodeのDerivedData、シミュレータ、node_modulesなどの開発データは、それぞれサイズと場所付きの一覧で表示されます。',
          '削除したものはまずゴミ箱に入り、「Recently Deleted」（最近削除した項目）から戻せます。フォルダごとに見たいときは、Space Lensがフォルダをサイズ順に表示します。ただし放射状のマップではありません。',
        ],
      },
      {
        h: 'それぞれの弱点',
        p: [
          'DaisyDiskは、どの2枚の写真が同じか、どのキャッシュが再作成されるかは教えてくれないので、見ているものの知識が必要です。MacDiskCleanerにはDaisyDiskのようなマップがなく、無料版は合計2 GBの整理で止まります。スキャンはその後も無料です。',
        ],
      },
      {
        h: 'システムデータはどうなりますか？',
        p: [
          'どちらのアプリでも、そのまま開けない大きな「システムデータ」や「非表示」の容量が見えます。中身はたいてい、キャッシュ、ログ、Time Machineのローカルスナップショット、アプリのサポートファイルです。どちらのアプリでもシステムフォルダをむやみに削除しないでください。何をどう消せば安全かは、システムデータを減らすガイドで説明しています。',
        ],
      },
    ],
  },
  verdictTitle: 'どれを選ぶべき？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '重複、不要ファイル、開発キャッシュなどの無駄をアプリに見つけてもらい、安全に削除したい人に。' },
    { name: 'DaisyDisk', text: 'ディスクを目で見て調べるのが好きで、すべて自分で決めたい人に。' },
  ],
  faq: [
    {
      q: 'DaisyDiskは何が違いますか？',
      a: 'DaisyDiskの強みは、操作できる放射状のディスクマップです。フォルダを目で見て調べ、手動で削除します。重複、不要ファイル、アプリの残りを自動で探すことはありません。',
    },
    { q: '両方使えますか？', a: 'もちろんです。DaisyDiskで容量を調べ、重複や不要ファイルの自動検出と、ゴミ箱を使う安全な削除はMacDiskCleanerに任せる、という使い方もできます。' },
    {
      q: 'MacDiskCleanerにも視覚的な内訳はありますか？',
      a: 'はい。Storage（ストレージ）画面で分類ごとの使用量を、Space Lensでサイズ順のフォルダを確認し、中へ進めます。DaisyDiskのような放射状のマップではありません。',
    },
    { q: 'DaisyDiskは無料ですか？', a: '無料体験版でディスクをスキャンできますが、ファイルの削除には$9.99のライセンスが必要です。' },
    {
      q: 'DaisyDiskは重複ファイルを見つけますか？',
      a: 'いいえ。フォルダやファイルの使用容量は表示しますが、中身は比較しません。MacDiskCleanerは中身で照合するので、名前の違うコピーも見つかります。',
    },
    {
      q: 'DaisyDiskとMacDiskCleaner、どちらが良いですか？',
      a: '作業の好みによります。ディスクを目で見て、すべて自分で決めたいならDaisyDiskが優れています。重複、不要ファイル、古いダウンロード、開発データをアプリに見つけてほしいならMacDiskCleanerが合っていて、無料で試せます。',
    },
  ],
  ctaTitle: '無駄探しはMacDiskCleanerに',
  ctaText: '無料ダウンロード。重複、不要ファイル、大容量ファイルを1回のスキャンで。',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Macの大容量ファイルを見つける方法' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: 'Macストレージ整理アプリのおすすめ' },
    { href: '/clear-system-data-mac', label: 'Macのシステムデータを減らす方法' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleanerとOnyXの比較（2026）：無料で使うならどっち？',
  metaDescription: 'OnyXとMacDiskCleanerを比較。上級者向けの無料メンテナンスツールか、重複・大容量ファイルの検出と無料版がある案内型クリーナーか。',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleanerとOnyXの比較',
  lead: 'OnyXは技術に自信のある人向けの、無料で強力なメンテナンスツールです。MacDiskCleanerは初心者にもわかりやすい案内型で、OnyXが探さない重複ファイルと大容量ファイルを見つけます。',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: '価格', values: ['無料版＋Pro $12.99（買い切り）', '無料版'] },
    { label: '不要ファイルとキャッシュの整理', values: [true, true] },
    { label: '重複ファイルの検出', values: [true, false] },
    { label: '大容量・古いファイルの検出', values: [true, false] },
    { label: 'フォルダサイズの一覧', values: ['Space Lens', false] },
    { label: 'アプリのアンインストール（残りファイルも削除）', values: ['Pro', false] },
    { label: '開発データの整理（Xcode、node_modulesなど）', values: [true, false] },
    { label: '起動項目の管理', values: ['Pro', false] },
    { label: 'メンテナンススクリプト、SpotlightやLaunch Servicesの再構築', values: [false, true] },
    { label: 'macOSの隠し設定', values: [false, true] },
    { label: '最近のすべてのmacOSに1つのアプリで対応', values: [true, 'macOSのバージョンごとに別のアプリ'] },
    { label: '削除するものを先に表示', values: [true, '一部のみ'] },
  ],
  tableNote: 'OnyXはTitanium Softwareが開発し、macOSのメジャーバージョンごとに専用版を公開しています。',
  differencesTitle: '主な違い',
  differences: [
    {
      title: '目的',
      text: 'OnyXはメンテナンスツールです。スクリプトの実行、データベースや索引の再構築、キャッシュの消去、隠し設定の変更ができます。MacDiskCleanerは「何が容量を使っているのか」に答え、それを安全に削除するために作られています。',
    },
    {
      title: '容量を見つける',
      text: 'MacDiskCleanerは重複、大容量・古いファイル、古いダウンロード、開発キャッシュ、アプリの残りを探し、それぞれのサイズを表示します。OnyXに重複や大容量ファイルの検出はありません。',
    },
    {
      title: '向いている人',
      text: 'OnyXは、各作業の意味を理解していることが前提です。MacDiskCleanerは各項目を説明し、注意が必要なものに「Review first」（要確認）と表示し、すべてをゴミ箱に移動します。',
    },
  ],
  deepDive: {
    title: 'OnyXとMacDiskCleanerを実際に使うと',
    sections: [
      {
        h: 'OnyXが得意なこと',
        p: [
          'OnyXが力を発揮するのは、macOS自体の調子が悪いときです。Spotlightがファイルを見つけなくなったら索引を再構築できます。「このアプリケーションで開く」にアプリが重複して出るなら、Launch Servicesのデータベースを再構築できます。macOSのメンテナンス、システムとユーザのキャッシュの消去、システム設定にはないFinder、Dock、スクリーンショットの隠し設定の変更も可能です。',
          'OnyXはmacOSのバージョンごとに作られているので、自分のシステムに合う版をダウンロードしてください。初回起動時に起動ディスクの構造の確認を提案し、作業によっては管理者パスワードや再起動が必要です。',
        ],
      },
      {
        h: 'MacDiskCleanerが得意なこと',
        p: [
          'MacDiskCleanerは別の質問に答えます。何がディスクを埋めていて、何を安全に削除できるのか。1回のスキャンで分類ごとの使用量がわかり、Space Lensがフォルダをサイズ順に表示します。重複ファイル（名前だけでなく中身で照合）、大容量・古いファイル、忘れていたダウンロード、不要ファイルとキャッシュ、XcodeのDerivedData、シミュレータ、node_modulesなどの開発データには専用の画面があります。',
          'どの項目も削除前にサイズと場所が表示されます。削除したファイルはまずゴミ箱に入るので、気が変われば「Recently Deleted」（最近削除した項目）から戻せます。',
        ],
      },
      {
        h: 'キャッシュの整理について',
        p: [
          'どちらのアプリもキャッシュを消せますが、キャッシュはMacを使ううちに再び作られます。消すと一時的に空きが増え、直後はアプリの初回起動が少し遅くなることがあります。多くのMacでは、もっと大きな効果は別の場所にあります。重複した写真やビデオ、古いインストーラとディスクイメージ、大きなダウンロード、開発のビルドデータです。MacDiskCleanerはそこに最も力を入れています。',
        ],
      },
      {
        h: '両方使えますか？',
        p: [
          'はい、競合しません。空き容量が少なくなったらMacDiskCleanerを使い、macOSの何かが正しく動かないときのためにOnyXを残しておくのがおすすめです。ただし、両方で同時にキャッシュを消すのは避けてください。',
        ],
      },
    ],
  },
  verdictTitle: 'どれを選ぶべき？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '案内付きのスキャンと期限のない無料版で、安全に空き容量を取り戻したい人に。' },
    { name: 'OnyX', text: '無料で手動のシステムメンテナンスやカスタマイズをしたく、技術的な設定に慣れている人に。' },
  ],
  faq: [
    { q: 'OnyXは安全ですか？', a: 'OnyXは長い歴史のある有名な無料ツールです。意図どおりに使えば安全ですが、各作業を理解していることが前提で、「これは消しても安全です」と案内する画面はありません。' },
    {
      q: 'OnyXは重複や大容量ファイルを見つけますか？',
      a: 'いいえ。OnyXはメンテナンス、キャッシュの消去、設定が中心です。重複や大容量ファイルを見つけるには、MacDiskCleanerのような別のツールが必要です。',
    },
    { q: 'OnyXは無料ですか？', a: 'はい、無料です。必ず開発元のTitanium Softwareからダウンロードし、macOSのバージョンに合うものを選んでください。' },
    {
      q: 'OnyXが無料なのに、なぜMacDiskCleaner Proにお金を払うのですか？',
      a: '払う必要がないこともあります。無料版ですべてをスキャンし、2 GBまで整理できます。Pro（$12.99の買い切り）は上限をなくし、案内付きのアンインストール、プライバシークリーナー、起動項目の管理、スケジュールスキャンを加えます。',
    },
    {
      q: 'OnyXは最新のmacOSで動きますか？',
      a: 'OnyXはmacOSのメジャーバージョンごとに別の版を公開しており、新しいmacOSの登場からしばらくして対応版が出ることもあります。開発元のサイトで、お使いのMacに合う版を確認してください。MacDiskCleanerはmacOS 12 Monterey以降で使える1つのアプリです。',
    },
    {
      q: 'OnyXとMacDiskCleanerを同じMacで使えますか？',
      a: 'はい、競合しません。容量を使っているものを見つけて削除するのはMacDiskCleaner、たまのシステムメンテナンスはOnyXと使い分けてください。両方で同時にキャッシュを消すのは避けましょう。',
    },
  ],
  ctaTitle: 'OnyXでは見えないものを見つける',
  ctaText: '無料ダウンロード。重複、大容量ファイル、アプリの残りを1回のスキャンで。',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '無料Macクリーナーのおすすめ' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Macの不要ファイルを削除する方法' },
  ],
}
