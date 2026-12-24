import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 與 CleanMyMac 比較（2026）：$12.99 買斷還是訂閱',
  metaDescription: 'MacDiskCleaner 與 CleanMyMac 比較，並附 OnyX 參考：訂閱與買斷價格、免費版、功能、惡意軟體工具和安全性。',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner 與 CleanMyMac 比較',
  lead: '兩款熱門的 Mac 清理工具，收費方式大不相同：一個是年度訂閱，一個是 $12.99 一次買斷；另附免費的 OnyX 供參考。以下是誠實的並列比較，幫你選對工具。',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    { label: '價格', values: ['免費版 + Pro 一次買斷 $12.99', '訂閱（每年約 $39.95 起），或較貴的一次性授權', '免費版'] },
    { label: '免費選項', values: ['永久免費：完整掃描 + 2 GB 清理', '7 天試用，之後需付費方案', '完全免費'] },
    { label: '垃圾與快取清理', values: [true, true, true] },
    { label: '重複檔案搜尋', values: [true, true, false] },
    { label: '大型與舊檔案搜尋', values: [true, true, false] },
    { label: 'App 解除安裝（移除殘留）', values: ['Pro', true, false] },
    { label: '開發資料清理（Xcode、node_modules⋯）', values: [true, '部分支援', false] },
    { label: '惡意軟體掃描', values: [false, true, false] },
    { label: '進階系統維護指令碼', values: [false, '部分', true] },
    { label: '有引導、適合新手的介面', values: [true, true, false] },
    { label: '先將檔案移到垃圾桶', values: [true, true, '視作業而定'] },
  ],
  tableNote: '競品價格為概略定價，因地區和促銷而異。最新價格請查看各廠商網站。',
  differencesTitle: '主要差異',
  differences: [
    {
      title: '收費方式',
      text: 'CleanMyMac 主要以年度訂閱販售，一次性授權只涵蓋目前的主要版本。OnyX 免費。MacDiskCleaner 有永不過期的免費版，以及一次買斷 $12.99、含終身更新的 Pro。',
    },
    {
      title: '功能範圍',
      text: 'CleanMyMac 是功能最廣的套件，除了清理，還有惡意軟體掃描、效能工具和 App 更新工具。MacDiskCleaner 專注於儲存空間：垃圾、重複檔案、大型與舊檔案、開發快取、解除安裝和隱私。OnyX 則是給有經驗使用者的維護工具箱。',
    },
    {
      title: '容易上手的程度',
      text: 'CleanMyMac 和 MacDiskCleaner 會引導你，並在移除前說明每個項目是什麼。OnyX 提供強大的系統作業但說明很少，適合已經了解這些作業的人。',
    },
  ],
  verdictTitle: '該選哪一個？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你想要專注於儲存空間、不用訂閱的清理工具，這是最佳選擇：有真正能用的免費版，之後 $12.99 一次買斷。' },
    { name: 'CleanMyMac', text: '如果你想要最廣的全方位功能，包含惡意軟體掃描，也不介意年費，這是最佳選擇。' },
    { name: 'OnyX', text: '適合熟悉技術、想要免費手動維護工具，而且不需要搜尋重複或大型檔案的使用者。' },
  ],
  faq: [
    {
      q: 'CleanMyMac 比 OnyX 好嗎？',
      a: '兩者用途不同。CleanMyMac 是有引導、含惡意軟體掃描的付費全方位清理工具；OnyX 是給進階使用者的免費維護工具。如果你主要想找回磁碟空間，像 MacDiskCleaner 這樣專注的清理工具，一次付款 $12.99 就能做到。',
    },
    {
      q: '有免費的 CleanMyMac 替代品嗎？',
      a: '有。OnyX 完全免費，但偏技術性。MacDiskCleaner 有不限時間的免費版：掃描所有內容並清理最多 2 GB，需要更多時再一次付款 $12.99 升級。',
    },
    { q: 'CleanMyMac 是訂閱制嗎？', a: '大多是。MacPaw 以年度訂閱販售 CleanMyMac，也提供只包含目前主要版本更新的一次性授權。' },
    { q: 'MacDiskCleaner 和 OnyX 可以一起用嗎？', a: '可以。你可以偶爾用 OnyX 執行維護指令碼，再用 MacDiskCleaner 找出並安全移除真正佔用空間的檔案。' },
  ],
  ctaTitle: '決定之前，先試試 MacDiskCleaner',
  ctaText: '免費下載，不需帳號。看看它在你的 Mac 上找到什麼。',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner 與 OnyX 詳細比較' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner 與 DaisyDisk 比較' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '最佳免費 Mac 清理工具' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 與 DaisyDisk 比較（2026）：磁碟地圖還是引導式清理',
  metaDescription: 'DaisyDisk（$9.99）把磁碟畫成地圖，由你手動刪除；MacDiskCleaner 會替你找出垃圾、重複和大型檔案，並有免費版。',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner 與 DaisyDisk 比較',
  lead: 'DaisyDisk 把你的磁碟畫成漂亮的地圖，由你決定要刪除什麼。MacDiskCleaner 則替你找出垃圾、重複檔案和大型檔案，而且有真正免費的版本。',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: '價格', values: ['免費版 + Pro 一次買斷 $12.99', '$9.99 一次買斷'] },
    { label: '免費選項', values: ['掃描所有內容 + 清理最多 2 GB', '試用版可掃描但無法刪除'] },
    { label: '互動式視覺磁碟地圖', values: [false, true] },
    { label: '檔案夾大小瀏覽', values: ['Space Lens', true] },
    { label: '垃圾與快取清理', values: [true, false] },
    { label: '重複檔案搜尋', values: [true, false] },
    { label: '大型與舊檔案搜尋', values: [true, '透過地圖手動尋找'] },
    { label: 'App 解除安裝（移除殘留）', values: ['Pro', false] },
    { label: '開發資料清理（Xcode、node_modules⋯）', values: [true, false] },
    { label: '刪除前先檢視檔案', values: [true, true] },
  ],
  tableNote: 'DaisyDisk 價格取自開發者網站；一組授權最多可用於五部個人 Mac。',
  differencesTitle: '主要差異',
  differences: [
    {
      title: '探索與搜尋',
      text: '想看空間去了哪裡，DaisyDisk 是最好的方式：它的放射狀地圖可以深入任何檔案夾。MacDiskCleaner 則會搜尋特定類型的浪費，例如重複檔案、快取、舊下載項目和開發資料，並替你列出來。',
    },
    {
      title: '清理方式',
      text: '使用 DaisyDisk 時，你收集項目後自行刪除。MacDiskCleaner 會建議安全的項目，把有風險的標為「Review first」（請先檢視），並將一切移到垃圾桶。',
    },
    { title: '免費使用範圍', text: 'DaisyDisk 試用版可以掃描但不能刪除。MacDiskCleaner 免費版可掃描所有內容，並清理累計 2 GB，沒有時間限制。' },
  ],
  deepDive: {
    title: 'DaisyDisk 與 MacDiskCleaner 的實際使用',
    sections: [
      {
        h: 'DaisyDisk 如何運作',
        p: [
          '選好磁碟後，DaisyDisk 會掃描並畫出放射狀地圖。每一圈代表一層檔案夾，每一段的大小代表佔用的空間，過大的檔案夾一眼就能看到。你可以按一下深入查看，把不要的項目拖到底部的收集區，最後一併刪除。',
          '這是很棒的探索方式，但所有決定都由你負責：DaisyDisk 會顯示某個檔案夾有 40 GB，卻不會告訴你裡面的內容能否安全移除。',
        ],
      },
      {
        h: 'MacDiskCleaner 如何運作',
        p: [
          'MacDiskCleaner 從最常塞滿 Mac 的浪費類型著手，直接尋找它們。重複檔案以內容比對，所以改過名稱的副本也找得到。大型與舊檔案、遺忘的下載項目、垃圾與快取，以及 Xcode DerivedData、模擬器和 node_modules 等開發資料，都有各自的清單，並附上大小和位置。',
          '移除的項目會先進垃圾桶，可從「Recently Deleted」（最近刪除）還原。想逐一查看檔案夾，Space Lens 會依大小列出，不過它不是放射狀地圖。',
        ],
      },
      {
        h: '各自的不足',
        p: [
          'DaisyDisk 無法告訴你哪兩張照片相同，或哪些快取會自動重建，所以你必須了解自己在看什麼。MacDiskCleaner 沒有 DaisyDisk 那樣的視覺地圖，免費版清理累計 2 GB 後就會停止；掃描仍然免費。',
        ],
      },
      {
        h: '那「系統資料」呢？',
        p: [
          '兩款 App 都會顯示一大塊無法直接打開的「系統資料」或「隱藏」空間，通常是快取、記錄檔、時光機本機快照和 App 支援檔案。不要用任何一款 App 盲目刪除系統檔案夾；我們的系統資料清除指南會說明哪些可以安全移除，以及怎麼做。',
        ],
      },
    ],
  },
  verdictTitle: '該選哪一個？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你想讓 App 替你找出重複檔案、垃圾和開發快取等浪費，並安全移除，這是最佳選擇。' },
    { name: 'DaisyDisk', text: '如果你喜歡用視覺方式探索磁碟，並想親自決定一切，這是最佳選擇。' },
  ],
  faq: [
    { q: 'DaisyDisk 有什麼不同？', a: 'DaisyDisk 的強項是互動式的放射狀磁碟地圖：以視覺方式探索檔案夾，再手動刪除。它不會自動搜尋重複檔案、垃圾檔案或 App 殘留。' },
    { q: '兩個可以一起用嗎？', a: '當然可以。你可以用 DaisyDisk 探索儲存空間，再用 MacDiskCleaner 自動偵測重複檔案和垃圾，並透過垃圾桶安全移除。' },
    {
      q: 'MacDiskCleaner 有視覺化的分析嗎？',
      a: '有：Storage（儲存空間）畫面依類別顯示用量，Space Lens 依大小列出檔案夾，可以深入查看。它不是 DaisyDisk 那種放射狀地圖。',
    },
    { q: 'DaisyDisk 免費嗎？', a: 'DaisyDisk 有可以掃描磁碟的免費試用版，但刪除檔案需要 $9.99 的授權。' },
    {
      q: 'DaisyDisk 會找出重複檔案嗎？',
      a: '不會。DaisyDisk 會顯示檔案夾和檔案佔用多少空間，但不比對檔案內容。MacDiskCleaner 的重複檔案搜尋以內容比對，名稱不同的副本也抓得到。',
    },
    {
      q: 'DaisyDisk 和 MacDiskCleaner 哪個比較好？',
      a: '看你的使用習慣。如果你想以視覺方式探索磁碟並自己決定一切，DaisyDisk 很棒。如果你想讓 App 替你找出重複檔案、垃圾、舊下載項目和開發資料，MacDiskCleaner 更適合，而且可以免費試用。',
    },
  ],
  ctaTitle: '讓 MacDiskCleaner 替你找出浪費',
  ctaText: '免費下載，一次掃描找出重複檔案、垃圾和大型檔案。',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: '如何在 Mac 上找出大型檔案' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '最佳 Mac 儲存空間清理 App' },
    { href: '/clear-system-data-mac', label: '如何清除 Mac 的系統資料' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner 與 OnyX 比較（2026）：哪款免費 Mac 清理工具適合你？',
  metaDescription: 'OnyX 與 MacDiskCleaner 比較：給進階使用者的免費維護工具箱，還是可找重複與大型檔案、有免費版的引導式清理工具。',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner 與 OnyX 比較',
  lead: 'OnyX 是給熟悉技術的使用者、免費又強大的維護工具。MacDiskCleaner 有引導、適合新手，並能找出 OnyX 不會尋找的重複檔案和大型檔案。',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: '價格', values: ['免費版 + Pro 一次買斷 $12.99', '免費版'] },
    { label: '垃圾與快取清理', values: [true, true] },
    { label: '重複檔案搜尋', values: [true, false] },
    { label: '大型與舊檔案搜尋', values: [true, false] },
    { label: '檔案夾大小瀏覽', values: ['Space Lens', false] },
    { label: 'App 解除安裝（移除殘留）', values: ['Pro', false] },
    { label: '開發資料清理（Xcode、node_modules⋯）', values: [true, false] },
    { label: '啟動項目管理', values: ['Pro', false] },
    { label: '維護指令碼、重建 Spotlight／Launch Services', values: [false, true] },
    { label: 'macOS 隱藏設定', values: [false, true] },
    { label: '一個版本適用所有近期 macOS', values: [true, '每個 macOS 版本各有專用版'] },
    { label: '先顯示要移除的內容', values: [true, '部分支援'] },
  ],
  tableNote: 'OnyX 由 Titanium Software 開發，並針對每個 macOS 主要版本發布專用版。',
  differencesTitle: '主要差異',
  differences: [
    {
      title: '用途',
      text: 'OnyX 是維護工具箱：執行維護指令碼、重建資料庫和索引、清除快取，並提供隱藏設定。MacDiskCleaner 則是為了回答「什麼佔用了我的空間？」並安全移除它而設計。',
    },
    { title: '找出空間', text: 'MacDiskCleaner 會掃描重複檔案、大型與舊檔案、舊下載項目、開發快取和 App 殘留，並顯示各自的大小。OnyX 沒有重複或大型檔案搜尋功能。' },
    { title: '適合誰', text: 'OnyX 假設你知道每項作業的作用。MacDiskCleaner 會說明每個項目，把有風險的標為「Review first」（請先檢視），並將一切移到垃圾桶。' },
  ],
  deepDive: {
    title: 'OnyX 與 MacDiskCleaner 的實際使用',
    sections: [
      {
        h: 'OnyX 擅長什麼',
        p: [
          '當 macOS 本身出問題時，OnyX 最能發揮作用。如果 Spotlight 找不到檔案，可以重建索引；如果「打開檔案的應用程式」選單出現重複的 App，可以重建 Launch Services 資料庫。它也能執行 macOS 維護作業、清除系統與使用者快取，並更改「系統設定」中沒有開關的 Finder、Dock 和截圖隱藏設定。',
          'OnyX 針對每個 macOS 版本分別製作，請下載符合你系統的版本。第一次打開時，它會詢問是否檢查啟動磁碟的結構，有些作業需要管理者密碼或重新開機。',
        ],
      },
      {
        h: 'MacDiskCleaner 擅長什麼',
        p: [
          'MacDiskCleaner 回答的是另一個問題：什麼塞滿了我的磁碟，又有哪些可以安全移除？一次掃描就能依類別顯示用量，Space Lens 則依大小列出檔案夾。另有專屬畫面找出重複檔案（比對內容，不只名稱）、大型與舊檔案、遺忘的下載項目、垃圾與快取，以及 Xcode DerivedData、模擬器和 node_modules 檔案夾等開發資料。',
          '每個項目在移除前都會顯示大小和位置，移除的檔案先進垃圾桶，改變心意時可從「Recently Deleted」（最近刪除）還原。',
        ],
      },
      {
        h: '關於清理快取',
        p: [
          '兩款 App 都能清除快取，但快取會隨著你使用 Mac 重新產生。清除後能暫時釋出空間，之後第一次打開 App 可能會慢一點。在大多數 Mac 上，更大的收穫在別處：重複的照片和影片、舊的安裝程式和磁碟映像檔、大型下載項目，以及開發建置資料。這正是 MacDiskCleaner 最用心的地方。',
        ],
      },
      {
        h: '兩個可以一起用嗎？',
        p: ['可以，兩者不會衝突。合理的做法是空間不足時用 MacDiskCleaner，macOS 某些功能不正常時再用 OnyX 做維護。只要避免同時在兩款 App 中清理快取即可。'],
      },
    ],
  },
  verdictTitle: '該選哪一個？',
  verdicts: [
    { name: 'MacDiskCleaner', text: '如果你的目標是用引導式掃描安全找回磁碟空間，並有永不過期的免費版，這是最佳選擇。' },
    { name: 'OnyX', text: '如果你想免費手動維護和自訂系統，也熟悉技術選項，這是最佳選擇。' },
  ],
  faq: [
    { q: 'OnyX 安全嗎？', a: 'OnyX 是歷史悠久、廣為人知的免費工具。依照用途使用是安全的，但它假設你了解每項作業，沒有「這些可以安全清理」的引導畫面。' },
    { q: 'OnyX 會找出重複或大型檔案嗎？', a: '不會。OnyX 專注於維護、清理快取和設定。要找重複和大型檔案，需要另外的工具，例如 MacDiskCleaner。' },
    { q: 'OnyX 免費嗎？', a: '是的，OnyX 免費。請只從開發者 Titanium Software 下載，並選擇符合你 macOS 版本的檔案。' },
    {
      q: 'OnyX 免費，為什麼還要付費買 MacDiskCleaner Pro？',
      a: '你可能不需要：免費版可以掃描所有內容並清理最多 2 GB。Pro（$12.99 一次買斷）取消上限，並加入有引導的 App 解除安裝、隱私清理、啟動項目管理和排程掃描。',
    },
    {
      q: 'OnyX 能在最新的 macOS 上使用嗎？',
      a: 'OnyX 為每個 macOS 主要版本發布專用版，新版可能會在 Apple 推出新 macOS 一段時間後才出現。請到開發者網站確認符合你 Mac 的版本。MacDiskCleaner 則是一個 App，適用 macOS 12 Monterey 及以上版本。',
    },
    {
      q: '同一部 Mac 可以同時使用 OnyX 和 MacDiskCleaner 嗎？',
      a: '可以，兩者不會衝突：用 MacDiskCleaner 找出並移除佔用空間的內容，偶爾用 OnyX 維護系統。避免同時在兩者中清理快取。',
    },
  ],
  ctaTitle: '看看 OnyX 看不到的內容',
  ctaText: '免費下載，一次掃描找出重複檔案、大型檔案和殘留。',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '最佳免費 Mac 清理工具' },
    { href: '/blog/how-to-clean-junk-files-mac', label: '如何清理 Mac 上的垃圾檔案' },
  ],
}
