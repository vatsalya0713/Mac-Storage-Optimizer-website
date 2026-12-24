import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: '開発者向けMacクリーナー：Xcode DerivedData、node_modules、キャッシュ',
  metaDescription: 'MacのXcode DerivedData、node_modules、CocoaPods、Cargo、Gradle、パッケージのキャッシュを安全に整理。プロジェクトを認識し、ソースコードや.gitには触れません。',
  breadcrumb: '開発者向け',
  h1: 'ディスクを取り戻そう。',
  h1Accent: 'ビルドの残骸から。',
  lead: 'Xcode、Node、Gradleなどは、再生成できるファイルを気づかないうちに何GBもためこみます。「Developer」（開発）タブはそれらを見つけ、安全に作り直せるものを示し、ゴミ箱に移動します。ソースコードには一切触れません。',
  findsTitle: '見つかるもの',
  findsLead: '7種類のツールチェーン。どれもツールが自動で作り直せるものです。',
  colTool: 'ツールチェーン',
  colItems: '整理されるもの',
  colRestore: '元に戻る方法',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData、Archives、iOS/watchOSのDeviceSupport、シミュレータのキャッシュ',
      restore: '次のビルドまたはデバイス接続時に再作成',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules、.nextのビルドキャッシュ、npm・Yarn・pnpmのキャッシュ',
      restore: 'npm install、yarn、またはpnpm install',
    },
    {
      tool: 'Swift',
      items: '.buildフォルダ、Swift Package Managerのキャッシュ、CocoaPodsのPodsとキャッシュ',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargoのtargetフォルダとレジストリのキャッシュ', restore: 'cargo build' },
    { tool: 'Python', items: '仮想環境（.venv、venv）とpipのキャッシュ', restore: 'python -m venvで作り直し、requirementsを再インストール' },
    { tool: 'Java / Gradle / Android', items: 'Gradleのビルド出力とGradleのキャッシュ', restore: '次のGradleビルド' },
    { tool: 'HomebrewとGo', items: 'HomebrewのダウンロードとGoのビルドキャッシュ', restore: '必要になったときに再取得' },
  ],
  safetyTitle: '作業を守るための設計',
  safety: [
    {
      title: 'パスの推測ではなく、プロジェクトを認識',
      text: 'node_modules、target、buildの各フォルダは、マニフェスト（package.json、Cargo.toml、Podfile、build.gradleなど）がすぐ隣にある場合だけ表示されます。ソースコードと.gitフォルダは対象になりません。',
    },
    {
      title: '「Safe to rebuild」（再作成可能）と「Review first」（要確認）',
      text: '過去2週間以内に触ったプロジェクトのもの、配布した可能性のあるXcodeのアーカイブ、Xcodeを開いている間のDerivedDataには「Review first」と表示され、選択されません。',
    },
    { title: 'いつもまずゴミ箱へ', text: 'すべて消去ではなくゴミ箱に移動するので、元に戻せます。残りはツールが自動で再生成します。' },
    { title: '高速で、Mac内で完結', text: 'スキャンはすべてMac内で実行されます。ファイル名や場所がアップロードされることはありません。' },
  ],
  safetyLink: 'MacDiskCleanerがファイルを守る仕組み',
  guidesTitle: '開発者向けの整理ガイド',
  pricingTitle: 'スキャンは無料、価格は良心的',
  pricingPoints: ['すべてをスキャン。いつでも無料', '開発データの整理はPro：$12.99の買い切り、サブスクリプションなし', '削除はすべてまずゴミ箱へ', 'ユニバーサルアプリ：Apple SiliconとIntel'],
  faq: [
    {
      q: 'node_modulesを削除しても安全ですか？',
      a: 'はい。node_modulesは、npm、Yarn、pnpmがロックファイルから完全に作り直せます。MacDiskCleanerは隣にpackage.jsonがある場合だけ表示し、最近使ったプロジェクトには「Review first」と付け、ゴミ箱に移動するので復元できます。',
    },
    {
      q: 'XcodeのDerivedDataを削除できますか？',
      a: 'はい。DerivedDataにはXcodeが作り直せるビルド成果物とインデックスが入っています。削除後の最初のビルドは遅くなります。先にXcodeを終了してください。起動中の場合はMacDiskCleanerが警告します。',
    },
    {
      q: 'XcodeのArchivesは削除すべきですか？',
      a: '不要なものだけにしてください。配布したビルドのクラッシュログをシンボル化するときに必要なため、MacDiskCleanerは「Review first」と表示し、自動で選択しません。',
    },
    {
      q: 'Dockerも整理しますか？',
      a: 'Dockerのイメージ、コンテナ、ビルドキャッシュが使っている容量（表示のみ）と、空けるためのコマンドを表示します。Dockerのデータの削除はDocker側で行う必要があるため、アプリが削除することはありません。',
    },
    {
      q: 'ソースコードやgitの履歴に影響しますか？',
      a: 'いいえ。対象は依存関係のフォルダ、ビルド出力、ツールのキャッシュだけで、それぞれ隣のマニフェストファイルで確認しています。.gitフォルダとソースファイルは対象になりません。',
    },
    {
      q: '「Developer」タブは無料ですか？',
      a: 'スキャンはいつでも無料なので、すべてのキャッシュとビルドフォルダ、そのサイズを確認できます。開発ファイルの削除はPro（$12.99の買い切り、サブスクリプションなし）の機能です。',
    },
  ],
}
