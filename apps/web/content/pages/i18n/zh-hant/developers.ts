import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: '開發者的 Mac 清理工具：Xcode DerivedData、node_modules 與快取',
  metaDescription: '安全清除 Mac 上的 Xcode DerivedData、node_modules、CocoaPods、Cargo、Gradle 和套件快取。能辨識專案，絕不碰原始碼或 .git。',
  breadcrumb: '開發者專用',
  h1: '把磁碟空間拿回來，',
  h1Accent: '擺脫建置垃圾。',
  lead: 'Xcode、Node、Gradle 等工具會悄悄用數 GB 可重新產生的檔案塞滿 Mac。「Developer」（開發）分頁會找出它們，告訴你哪些可以安全重建，並移到垃圾桶，絕不碰你的原始碼。',
  findsTitle: '它會找到什麼',
  findsLead: '七種工具鏈，都是工具能自行重建的產物。',
  colTool: '工具鏈',
  colItems: '清理的內容',
  colRestore: '如何恢復',
  targets: [
    { tool: 'Xcode', items: 'DerivedData、Archives、iOS/watchOS DeviceSupport、模擬器快取', restore: '下次建置或連接裝置時重建' },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules、.next 建置快取，以及 npm、Yarn 和 pnpm 快取',
      restore: 'npm install、yarn 或 pnpm install',
    },
    {
      tool: 'Swift',
      items: '.build 檔案夾、Swift Package Manager 快取、CocoaPods 的 Pods 與快取',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Cargo target 檔案夾與登錄檔快取', restore: 'cargo build' },
    { tool: 'Python', items: '虛擬環境（.venv、venv）與 pip 快取', restore: '用 python -m venv 重新建立，再安裝 requirements' },
    { tool: 'Java / Gradle / Android', items: 'Gradle 建置輸出與 Gradle 快取', restore: '下次 Gradle 建置' },
    { tool: 'Homebrew 與 Go', items: 'Homebrew 下載檔與 Go 建置快取', restore: '需要時重新取得' },
  ],
  safetyTitle: '為保護你的工作而設計',
  safety: [
    {
      title: '辨識專案，而不是猜路徑',
      text: '只有當資訊清單（package.json、Cargo.toml、Podfile、build.gradle 等）就在旁邊時，才會列出 node_modules、target 或 build 檔案夾。原始碼和 .git 檔案夾絕不會列入。',
    },
    {
      title: '「Safe to rebuild」（可安全重建）與「Review first」（請先檢視）',
      text: '過去兩週內動過的專案、你可能已發布的 Xcode 封存檔，以及 Xcode 打開時的 DerivedData，都會標為「Review first」且不會預先選取。',
    },
    { title: '永遠先進垃圾桶', text: '所有項目都是移到垃圾桶而非抹除，因此可以還原。其餘的由你的工具自動重新產生。' },
    { title: '快速且在本機進行', text: '掃描完全在你的 Mac 上執行，檔名和路徑不會上傳到任何地方。' },
  ],
  safetyLink: 'MacDiskCleaner 如何保護你的檔案',
  guidesTitle: '開發者清理指南',
  pricingTitle: '掃描免費，價格合理',
  pricingPoints: ['掃描全部，永遠免費', '開發資料清理屬於 Pro：一次付款 $12.99，無需訂閱', '每次移除都先進垃圾桶', '通用 App：Apple Silicon 與 Intel'],
  faq: [
    {
      q: '刪除 node_modules 安全嗎？',
      a: '安全。npm、Yarn 或 pnpm 可依鎖定檔完整重建 node_modules。MacDiskCleaner 只在旁邊有 package.json 時列出它，將最近使用的專案標為「Review first」，並移到垃圾桶，因此可以復原。',
    },
    {
      q: '可以刪除 Xcode DerivedData 嗎？',
      a: '可以。DerivedData 存放 Xcode 會重新建立的建置產物和索引；刪除後第一次建置會較慢。請先結束 Xcode；如果它正在執行，MacDiskCleaner 會提醒你。',
    },
    {
      q: '應該刪除 Xcode Archives 嗎？',
      a: '只刪除不再需要的。你需要 Archives 才能將已發布版本的當機記錄符號化，因此 MacDiskCleaner 會標為「Review first」，且絕不預先選取。',
    },
    {
      q: '會清理 Docker 嗎？',
      a: '它會顯示 Docker 映像檔、容器和建置快取佔用的空間（僅供查看），以及用來釋出空間的指令。它不會自行刪除 Docker 資料，因為這必須透過 Docker 進行。',
    },
    { q: '會動到我的原始碼或 git 記錄嗎？', a: '不會。它只處理相依套件檔案夾、建置輸出和工具快取，並逐一以旁邊的資訊清單檔案確認。.git 檔案夾和原始碼檔案絕不會列入。' },
    { q: '「Developer」分頁是免費的嗎？', a: '掃描永遠免費，你可以看到每個快取和建置檔案夾及其大小。移除開發檔案屬於 Pro 功能（一次付款 $12.99，無需訂閱）。' },
  ],
}
