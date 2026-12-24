import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: '如何安全清除 Mac 的系統資料（逐步教學，2026）',
  metaDescription: 'Mac 上的「系統資料」到底包含什麼、如何安全縮小：快照、快取、記錄檔、iPhone 備份、Xcode，附上確切指令。',
  breadcrumb: '清除系統資料',
  h1: '清除 Mac 的「系統資料」，',
  h1Accent: '用安全的方式。',
  lead: '「系統資料」常是 Mac 儲存空間畫面中最大、說明卻最少的一項。這裡說明它實際包含什麼，以及如何在不弄壞任何東西的情況下縮小它。',
  quickTitle: '快速解答',
  quick: '「系統資料」無法整個刪除，但可以縮小：移除舊的時光機本機快照、清除 ~/Library 中的 App 快取和記錄檔、刪除舊的 iPhone/iPad 備份、清除 Xcode 等開發資料，再重新開機以清掉暫時的交換檔。到「系統設定」→「一般」→「儲存空間」查看結果。',
  insideTitle: '系統資料通常包含的內容',
  inside: [
    { name: '時光機本機快照', where: '由 macOS 管理，可用 tmutil 列出' },
    { name: 'App 快取', where: '~/Library/Caches' },
    { name: '記錄檔與診斷報告', where: '~/Library/Logs' },
    { name: 'iPhone 與 iPad 備份', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode、模擬器與其他開發資料', where: '~/Library/Developer' },
    { name: '已刪除 App 的殘留檔案', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: '交換檔與暫存檔', where: 'macOS 執行時建立，重新開機後清除' },
  ],
  manualTitle: '逐步教學：手動縮小系統資料',
  manualLead: '請由上而下進行，前面的步驟通常能釋出最多空間。清除某個 App 的快取之前，請先結束該 App。',
  manual: [
    { title: '1. 查看 macOS 顯示的數字', text: '打開「系統設定」→「一般」→「儲存空間」，等長條圖計算完成。記下系統資料的大小，方便之後比較。' },
    {
      title: '2. 移除舊的時光機本機快照',
      text: '如果你使用時光機，macOS 會在磁碟上保留本機快照，並計入系統資料。先列出快照，再用名稱中的日期部分刪除不需要的（空間不足時 macOS 也會自動移除）。',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. 清除 App 快取',
      text: '在 Finder 選擇「前往」→「前往檔案夾⋯」，輸入 ~/Library/Caches，將你常用的 App（瀏覽器、Spotify、Slack、Adobe 等）的檔案夾移到垃圾桶。App 會重新建立需要的內容。',
    },
    { title: '4. 刪除舊的記錄檔', text: '前往 ~/Library/Logs，移除舊的記錄檔檔案夾和 DiagnosticReports。它們只有在排解問題時才有用。' },
    {
      title: '5. 刪除舊的 iPhone 與 iPad 備份',
      text: '連接 iPhone 或 iPad，在 Finder 側邊欄選取裝置，按一下「管理備份」，刪除不再需要的備份。手邊沒有裝置時，打開 ~/Library/Application Support/MobileSync/Backup，將舊的備份檔案夾移到垃圾桶。完整備份可能有數十 GB。',
    },
    {
      title: '6. 清除 Xcode 與模擬器資料（開發者）',
      text: 'DerivedData 和舊的模擬器可以安全移除，Xcode 會重新建立需要的內容。',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. 移除已刪除 App 的殘留檔案',
      text: '檢查 ~/Library/Application Support 和 ~/Library/Containers，找出以已不存在的 App 命名的檔案夾，移到垃圾桶。',
    },
    { title: '8. 清空垃圾桶並重新開機', text: '清空垃圾桶之前不會釋出任何空間。之後重新開機會清除交換檔和暫存檔。再查看一次「儲存空間」，系統資料的數字可能需要幾分鐘才會更新。' },
  ],
  avoidTitle: '不要刪除這些',
  avoid: [
    '/System、/Library/Apple 或 /private 裡的任何內容。macOS 保護它們是有原因的。',
    '你的鑰匙圈（~/Library/Keychains）與偏好設定（~/Library/Preferences）。',
    '仍在使用的 App 的 Containers，裡面存放著文件和設定。',
  ],
  fastTitle: '更快的方法：讓 MacDiskCleaner 幫你找',
  fast: [
    { title: '看清實際組成', text: '掃描一次，就能列出組成系統資料的快取、記錄檔、開發資料和 App 殘留檔案，並附上大小。' },
    { title: '選擇要移除的項目', text: '安全的項目會有標示；需要再看一眼的會標為「Review first」（請先檢視），並且不會預先選取。' },
    { title: '安全清理', text: '所有項目都會先移到垃圾桶，受保護的系統路徑會被封鎖，不會遺失重要的東西。' },
  ],
  guideLink: '系統資料為什麼這麼大（100 GB 以上）？閱讀完整說明',
  faq: [
    {
      q: 'Mac 上的「系統資料」到底是什麼？',
      a: '這是「儲存空間」中的雜項分類，凡是不屬於應用程式、文件、照片、iCloud Drive 或其他有名稱類別的內容都算在內：快取、記錄檔、時光機本機快照、裝置備份、開發資料、App 支援檔案和暫存檔。',
    },
    {
      q: '可以清除 Mac 上的系統資料嗎？',
      a: '不能整個清除，但可以移除組成它的內容來安全縮小：舊的本機快照、快取、記錄檔、裝置備份、開發資料和 App 殘留檔案。千萬不要刪除 /System 裡的檔案或你的鑰匙圈。',
    },
    { q: '為什麼我的系統資料超過 100 GB？', a: '通常是一兩個原因造成的：未清除的時光機本機快照、多份舊的 iPhone/iPad 備份，或 Xcode 與模擬器資料。請先檢查這三項。' },
    { q: '重新開機會減少系統資料嗎？', a: '會，一點點：重新開機會清除交換檔和部分暫存檔，也讓 macOS 有機會清掉不再需要的快照。但不會移除快取、備份或開發資料。' },
    {
      q: '刪除 ~/Library/Caches 安全嗎？',
      a: '清除個別 App 的快取檔案夾是安全的，它們會自動重建，只是 App 第一次打開可能較慢。請先結束 App，並將檔案夾移到垃圾桶，不要直接抹除。',
    },
    { q: '為什麼系統資料會一直變大？', a: '使用 Mac 時，快取、記錄檔和快照會重新產生，這很正常。每一兩個月清理一次就能控制住，MacDiskCleaner Pro 還能排程掃描。' },
  ],
  ctaTitle: '看看你的系統資料裡到底有什麼',
}
