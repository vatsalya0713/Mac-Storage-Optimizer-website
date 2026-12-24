import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Macアンインストーラ：アプリと残りファイルを削除 | MacDiskCleaner',
  metaDescription: 'Macのアプリを完全にアンインストール。アプリが残すキャッシュ、環境設定、コンテナ、サポートファイルを見つけて、一緒に削除します。',
  keywords: [
    'mac アンインストーラー',
    'mac アプリ 完全 削除',
    'mac アプリ アンインストール',
    'mac アプリ 残りファイル 削除',
    'mac アプリ 完全 アンインストール 方法',
    'mac application support 削除',
    'mac アプリ 削除 ツール',
  ],
  breadcrumb: 'Macアンインストーラ',
  h1: 'Macのアプリを、',
  h1Accent: '残していくものごと削除。',
  lead: 'アプリをゴミ箱にドラッグしても、キャッシュ、環境設定、サポートファイルはMacに残ります。MacDiskCleanerはその残りを見つけ、1つずつサイズ付きで表示し、アプリと一緒に削除します。',
  heroPoints: ['残りファイルを検出', '先にすべてのファイルを表示', 'まずゴミ箱へ', 'Apple SiliconとIntel'],
  imageAlt: 'アプリのバージョン、最後に開いた日、残りファイルをApplication Support、Caches、Preferences、Logsに分けて表示するMacDiskCleanerのアンインストーラ',
  whatIsTitle: 'Macアンインストーラとは？',
  whatIsText: 'アプリを、アプリ本体の外に作られたファイル（Application Support、Caches、Preferences、Containers、Group Containers、Logs）と一緒に削除するツールです。ゴミ箱にドラッグすると消えるのはアプリ本体だけなので、残りは時間とともに数GBになることもあります。',
  featuresTitle: 'ファイル単位の、きれいなアンインストール',
  featuresLead: '削除する前に、アプリが本当に使っている容量がわかります。',
  features: [
    { title: 'アプリの実際のサイズ', text: '「アプリ＋データ」の合計サイズを表示するので、実際に戻る容量がわかります。' },
    {
      title: '残りファイルの検出',
      text: 'Application Support、Caches、Preferences、Containers、Group Containers、Logsの中のファイルを、アプリ名とバンドル識別子で照合します。',
    },
    {
      title: '削除するものを選ぶ',
      text: '残りファイルは種類ごとに、場所とサイズ付きで表示されます。残したいものはチェックを外せます。残りファイルだけを削除して、アプリを初期状態に戻すこともできます。',
    },
    { title: '使っていないアプリを見つける', text: '「Unused」（90日間開いていない）や「Large」（1 GB以上）で絞り込み、名前やサイズで並べ替え、最後に開いた日を確認できます。' },
    { title: 'まずゴミ箱へ', text: 'アプリとそのファイルはゴミ箱に入るので、空にするまでは元に戻せます。' },
    { title: 'Appleのアプリは保護', text: 'Appleの内蔵アプリは一覧に出ないので、間違えて削除することはありません。すべてのファイルは、アプリのほかの機能と同じ安全チェックを通ります。' },
  ],
  stepsTitle: '3ステップでアプリを完全にアンインストール',
  steps: [
    { title: 'アプリを選ぶ', text: '「Uninstaller」（アンインストーラ）を開いてアプリを選びます。「Unused」「Large」や検索欄で、削除する価値のあるアプリを探せます。' },
    { title: '残りファイルを確認', text: 'アプリのバージョン、場所、最後に開いた日と、保存しているサポートファイル、キャッシュ、環境設定を種類ごとに確認します。' },
    { title: 'アンインストール', text: '「Uninstall…」（アンインストール）をクリックして確認します。アプリと選んだファイルが一緒にゴミ箱に移動します。' },
  ],
  compareTitle: 'MacDiskCleanerと、ほかのアンインストール方法',
  compareLead: 'よく比較されるアプリのアンインストール機能を比べました。',
  rows: [
    { label: '価格', values: ['無料版＋Pro $12.99（買い切り）', 'サブスクリプション（年額 約$39.95から）', '無料版', '$9.99（買い切り）'] },
    { label: 'アプリのアンインストール（残りファイルも削除）', values: ['Pro', true, false, false] },
    { label: '削除前に残りファイルを1つずつ表示', values: [true, true, false, false] },
    { label: '不要ファイルとキャッシュの整理', values: [true, true, true, false] },
    { label: '重複ファイルの検出', values: [true, true, false, false] },
    { label: 'マルウェアのスキャン', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Macでアプリを完全にアンインストールするには？',
      a: 'アプリを終了し、「アプリケーション」からゴミ箱にドラッグしたあと、~/LibraryのApplication Support、Caches、Preferences、Containers、Group Containers、Logsから残りを削除します。MacDiskCleanerのアンインストーラなら、これらのファイルを見つけて、アプリと一度に削除できます。',
    },
    {
      q: 'アプリをゴミ箱にドラッグすればアンインストールされますか？',
      a: 'アプリは消えますが、ライブラリフォルダに作られたファイルは消えません。キャッシュ、環境設定、サポートファイルは、削除するまでMacに残ります。',
    },
    { q: 'アンインストーラは無料ですか？', a: 'アンインストーラはPro（$12.99の買い切り）の機能です。無料版でもダッシュボードで、アプリの数と、データを含めた使用容量を確認できます。' },
    { q: 'Appleの内蔵アプリをアンインストールできますか？', a: 'いいえ。Safariのような、macOSの一部であるアプリはシステムに保護されており、MacDiskCleanerも削除しません。' },
    {
      q: 'アンインストーラはどのアプリを見つけますか？',
      a: '「アプリケーション」フォルダと、個人用の「アプリケーション」フォルダのアプリです。1階層下のフォルダも含みます。Apple製のアプリは対象外で、MacDiskCleanerは実行中の自分自身をアンインストールできません。',
    },
    {
      q: 'アンインストールせずにアプリを初期化できますか？',
      a: 'はい。アプリ本体のチェックを外し、残りファイルだけを選択したまま「Remove Selected…」（選択した項目を削除）をクリックします。アプリは残り、初めて開いたときの状態に戻ります。',
    },
    { q: '間違えて削除してしまったら？', a: 'すべてまずゴミ箱に入ります。Finderでゴミ箱を開き、項目を選んで「戻す」を選んでください。' },
    {
      q: '残りファイルは削除しても安全ですか？',
      a: 'すでに削除したアプリのものなら安全です。中身はそのアプリのキャッシュ、設定、データです。また使うかもしれず設定を残したいなら、アンインストールの前にPreferencesとApplication Supportのチェックを外してください。',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Macで削除できないファイル' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Macでアプリをアンインストールする方法' },
    { href: '/mac-cleaner', label: 'Macクリーナーアプリ' },
    { href: '/mac-optimizer', label: 'Macストレージの最適化' },
  ],
  ctaTitle: 'アプリを完全に削除する',
  ctaText: '無料でダウンロードし、各アプリと残りファイルが本当に使っている容量を確認してください。',
}
