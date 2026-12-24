import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Macの「システムデータ」を安全に減らす方法（手順ガイド 2026年版）',
  metaDescription: 'Macの「システムデータ」の中身と安全な減らし方を解説。スナップショット、キャッシュ、ログ、iPhoneのバックアップ、Xcodeを、実際のコマンド付きで紹介します。',
  breadcrumb: 'システムデータを減らす',
  h1: 'Macの「システムデータ」を',
  h1Accent: '安全に減らす方法。',
  lead: '「システムデータ」は、Macのストレージ表示の中でいちばん大きく、いちばん説明が少ない項目です。実際の中身と、何も壊さずに減らす方法を説明します。',
  quickTitle: '要点',
  quick: '「システムデータ」をまとめて削除することはできませんが、減らすことはできます。Time Machineの古いローカルスナップショットを削除し、~/Library内のアプリのキャッシュとログを消し、iPhone/iPadの古いバックアップを削除し、Xcodeなどの開発データを整理してから、再起動して一時的なスワップファイルを消します。結果は「システム設定」→「一般」→「ストレージ」で確認できます。',
  insideTitle: 'システムデータの主な中身',
  inside: [
    { name: 'Time Machineのローカルスナップショット', where: 'macOSが管理。tmutilで一覧表示できます' },
    { name: 'アプリのキャッシュ', where: '~/Library/Caches' },
    { name: 'ログと診断レポート', where: '~/Library/Logs' },
    { name: 'iPhoneとiPadのバックアップ', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode、シミュレータなどの開発データ', where: '~/Library/Developer' },
    { name: '削除したアプリの残りファイル', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: 'スワップと一時ファイル', where: 'macOSが動作中に作成。再起動すると消えます' },
  ],
  manualTitle: '手順：システムデータを手動で減らす',
  manualLead: '上から順に進めてください。最初の手順ほど多くの容量が空くことが多いです。キャッシュを消す前に、そのアプリを終了してください。',
  manual: [
    {
      title: '1. macOSの表示を確認する',
      text: '「システム設定」→「一般」→「ストレージ」を開き、バーの計算が終わるまで待ちます。あとで比べられるように、システムデータのサイズを控えておきましょう。',
    },
    {
      title: '2. Time Machineの古いローカルスナップショットを削除する',
      text: 'Time Machineを使っていると、macOSはディスク内にローカルスナップショットを保存し、システムデータとして数えます。一覧を表示し、名前の日付部分を使って不要なものを削除します（空き容量が少なくなると、macOSが自動でも削除します）。',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. アプリのキャッシュを消す',
      text: 'Finderで「移動」→「フォルダへ移動…」を選び、~/Library/Cachesと入力して、よく使うアプリ（ブラウザ、Spotify、Slack、Adobeなど）のフォルダをゴミ箱に入れます。必要なものはアプリが作り直します。',
    },
    { title: '4. 古いログを削除する', text: '~/Library/Logsを開き、古いログのフォルダとDiagnosticReportsを削除します。トラブルの原因を調べるときにしか使いません。' },
    {
      title: '5. iPhoneとiPadの古いバックアップを削除する',
      text: 'iPhoneまたはiPadを接続し、Finderのサイドバーで選んで「バックアップを管理」をクリックし、不要なバックアップを削除します。デバイスが手元にない場合は、~/Library/Application Support/MobileSync/Backupを開き、古いバックアップのフォルダをゴミ箱に入れます。フルバックアップは数十GBになることもあります。',
    },
    {
      title: '6. Xcodeとシミュレータのデータを消す（開発者向け）',
      text: 'DerivedDataと古いシミュレータは削除しても安全です。必要なものはXcodeが作り直します。',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. 削除したアプリの残りファイルを消す',
      text: '~/Library/Application Supportと~/Library/Containersで、もう使っていないアプリの名前が付いたフォルダを探し、ゴミ箱に入れます。',
    },
    {
      title: '8. ゴミ箱を空にして再起動する',
      text: 'ゴミ箱を空にするまで容量は空きません。その後に再起動すると、スワップと一時ファイルが消えます。「ストレージ」をもう一度確認してください。システムデータの数値が更新されるまで数分かかることがあります。',
    },
  ],
  avoidTitle: '削除してはいけないもの',
  avoid: [
    '/System、/Library/Apple、/privateの中にあるもの。macOSが保護しているのには理由があります。',
    'キーチェーン（~/Library/Keychains）と環境設定（~/Library/Preferences）。',
    '今も使っているアプリのContainers。書類や設定が保存されています。',
  ],
  fastTitle: 'もっと早い方法：MacDiskCleanerに任せる',
  fast: [
    { title: '本当の内訳を見る', text: '1回のスキャンで、システムデータを構成するキャッシュ、ログ、開発データ、アプリの残りファイルをサイズ付きで一覧表示します。' },
    { title: '削除するものを選ぶ', text: '安全な項目にはラベルが付きます。確認が必要なものには「Review first」（要確認）と表示され、選択されません。' },
    { title: '安全に整理する', text: 'すべてまずゴミ箱に移動し、保護されたシステムの場所はブロックされるので、大切なものを失いません。' },
  ],
  guideLink: 'システムデータが100 GB以上もあるのはなぜ？詳しい解説を読む',
  faq: [
    {
      q: 'Macの「システムデータ」とは何ですか？',
      a: '「ストレージ」で、アプリケーション、書類、写真、iCloud Driveなど名前の付いた項目に当てはまらないものをまとめた分類です。キャッシュ、ログ、Time Machineのローカルスナップショット、デバイスのバックアップ、開発データ、アプリのサポートファイル、一時ファイルが含まれます。',
    },
    {
      q: 'Macのシステムデータは消せますか？',
      a: 'まとめて消すことはできませんが、中身を削除して安全に減らせます。古いローカルスナップショット、キャッシュ、ログ、デバイスのバックアップ、開発データ、アプリの残りファイルが対象です。/Systemの中のファイルやキーチェーンは絶対に削除しないでください。',
    },
    {
      q: 'システムデータが100 GBを超えるのはなぜですか？',
      a: 'たいていは1つか2つの原因です。削除されていないTime Machineのローカルスナップショット、複数の古いiPhone/iPadバックアップ、またはXcodeとシミュレータのデータ。まずこの3つを確認してください。',
    },
    {
      q: '再起動するとシステムデータは減りますか？',
      a: '少し減ります。再起動するとスワップと一部の一時ファイルが消え、macOSが不要なスナップショットを削除する機会にもなります。キャッシュ、バックアップ、開発データは消えません。',
    },
    {
      q: '~/Library/Cachesを削除しても安全ですか？',
      a: 'アプリごとのキャッシュフォルダを消すのは安全です。自動で作り直されますが、次に開くときは少し遅くなることがあります。先にアプリを終了し、すぐに消去せずゴミ箱に入れてください。',
    },
    {
      q: 'システムデータがまた増えるのはなぜですか？',
      a: 'キャッシュ、ログ、スナップショットは、Macを使ううちに再び作られます。これは正常です。1〜2か月に一度整理すれば抑えられ、MacDiskCleaner Proならスケジュールでスキャンできます。',
    },
  ],
  ctaTitle: 'システムデータの本当の中身を見てみましょう',
}
