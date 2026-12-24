import type { ToolCopy } from '@/content/pages/tools/types'

export const macStorageCleanerCopy: ToolCopy = {
  metaTitle: 'Mac 儲存空間清理：為任何 MacBook 釋出空間 | MacDiskCleaner',
  metaDescription: '適用 MacBook Air、MacBook Pro 和 iMac 的免費儲存空間清理工具：找出快取、重複檔案、大檔案和舊備份，再安全移到垃圾桶。',
  keywords: [
    'mac 儲存空間清理',
    'macbook 儲存空間清理',
    'mac 儲存空間清理 免費',
    'macbook 清理空間 免費',
    'mac 儲存空間清理 app',
    'mac 容量清理 工具',
    'mac 清理儲存空間',
    'macbook 釋放空間',
    'macbook air 清理空間',
    'macbook pro 清理空間',
  ],
  breadcrumb: 'Mac 儲存空間清理',
  h1: '清理前先讓你看到一切的',
  h1Accent: 'Mac 儲存空間清理工具。',
  lead: 'MacDiskCleaner 會掃描你的 MacBook、iMac 或 Mac mini，清楚顯示什麼塞滿了磁碟：App 快取、舊下載項目、重複檔案、遺忘的 iPhone 備份、「郵件」附件和超過 1 GB 的檔案。要清掉什麼由你決定，每個項目都會移到垃圾桶，可以還原。',
  heroPoints: ['免費下載', '無限次掃描', '先進垃圾桶，可復原', '無需訂閱'],
  imageAlt: 'MacDiskCleaner 儲存空間清理，顯示 MacBook 上可清理的快取、重複檔案和大型檔案',
  stats: [
    { value: '2 GB', label: '免費清理，沒有時間限制' },
    { value: '$12.99', label: '一次買斷的 Pro，無需訂閱' },
    { value: 'macOS 12+', label: '從 Monterey 到最新的 macOS' },
    { value: 'M1+ 與 Intel', label: '一個通用 App' },
  ],
  whatIsTitle: '什麼是 Mac 儲存空間清理工具？',
  whatIsText: '它是一款能在 Mac 磁碟上找出不再需要的檔案（快取、記錄檔、舊下載項目、重複檔案、遺忘的大型檔案和舊裝置備份），並移除以釋出空間的 App。安全的工具會先列出每個項目、絕不碰 macOS 系統檔案，並把你選擇的內容移到垃圾桶，而不是直接刪除。MacDiskCleaner 全都做到，而且掃描永遠免費。',
  featuresTitle: 'MacBook 儲存空間清理工具該做的一切',
  featuresLead: '一次掃描，找出空間藏身的每個地方，沒有你的同意絕不移除。',
  features: [
    { title: '垃圾與快取清理', text: '需要時會自動重建的 App 快取、記錄檔和暫存檔，並分組顯示每個 App 保留了什麼。' },
    { title: '重複檔案搜尋', text: '比對檔案內容而不只名稱，每個檔案一定保留一份。' },
    { title: '大型與舊檔案', text: '超過 100 MB、500 MB、1 GB 或 5 GB 的檔案，以及幾個月沒打開的檔案。移除大型檔案屬於 Pro 功能。', pro: true },
    { title: 'Space Lens 地圖', text: '檔案夾的彩色地圖，一眼看出什麼最佔空間。' },
    { title: 'iPhone 備份與「郵件」附件', text: '找出舊的 iPhone 和 iPad 備份，以及「郵件」儲存的附件，這是 MacBook 上最大的兩個隱藏空間來源。' },
    { title: 'Auto-Clean（自動清理）', text: '每 7 天或每月將快取、記錄檔和舊暫存檔移到垃圾桶。免費使用者在 2 GB 額度內使用。' },
    {
      title: '開發資料清理',
      text: 'Xcode DerivedData、node_modules 和建置檔案夾，標示為「Safe to rebuild」（可安全重建）或「Review first」（請先檢視）。',
      pro: true,
    },
    { title: '儲存空間通知', text: '啟動磁碟快滿時，在 macOS 發出警告之前先通知你。' },
    { title: '用日常語句找任何檔案', text: '輸入「超過 1 GB 且早於 6 個月的影片」就能看到清單。免費。' },
  ],
  highlights: {
    title: '一般 MacBook 的空間藏在哪裡',
    lead: '每部 Mac 的大小差異很大。這些是我們常見的範圍，掃描會顯示你的實際數字。',
    items: [
      {
        title: 'App 快取',
        size: '通常 2–10 GB',
        text: '瀏覽器、Spotify、Slack、Adobe App 和遊戲的快取會持續增加好幾個月。可以安全清除，App 會重建需要的部分。',
      },
      { title: '「下載項目」檔案夾', size: '通常 5–30 GB', text: '打開過一次就沒再動的安裝程式、ZIP 檔、影片和 PDF。' },
      { title: 'iPhone 與 iPad 備份', size: '可能達數十 GB', text: '舊手機的每份本機備份都會留在 Mac 上，直到你刪除為止。' },
      { title: '重複檔案', size: '通常 1–15 GB', text: '同樣的照片、影片和文件，在不同檔案夾各存了一份。' },
      { title: '遺忘的大型檔案', size: '超過 1 GB 的檔案', text: '不再需要的舊螢幕錄影、磁碟映像檔和輸出的專案。' },
      { title: '開發與 AI 資料', size: '可能達 20–100 GB', text: '用來寫程式的 Mac 上的 Xcode 資料、node_modules、模擬器和下載的 AI 模型。' },
    ],
  },
  stepsTitle: '三個步驟清理 Mac 的儲存空間',
  steps: [
    { title: '掃描', text: '打開 MacDiskCleaner 並按下「Scan」（掃描）。它只在你的 Mac 上讀取磁碟，不會上傳任何內容。' },
    { title: '檢視', text: '每個項目都會列出大小、位置和被找到的原因。勾選你想清掉的。' },
    { title: '清理', text: '選取的檔案會移到垃圾桶。改變心意了嗎？從垃圾桶還原即可。' },
  ],
  guide: {
    title: 'Mac 儲存空間清理指南：如何安全釋出 MacBook 的空間',
    lead: '大多數 Mac 儲存空間問題都來自少數幾個檔案夾。以下說明什麼真正佔用空間、哪些可以安全移除，以及如何選擇值得信賴的清理工具。',
    sections: [
      {
        h: '為什麼 MacBook 的空間這麼快就滿',
        p: [
          '許多 MacBook Air 和 MacBook Pro 機型只有 256 GB 或 512 GB，而 macOS 本身加上更新就佔了不少。其餘的會悄悄被填滿：App 累積快取、「訊息」和「郵件」儲存每個附件、「照片」保留原始檔，每份本機 iPhone 備份可能和手機本身一樣大。',
          'macOS 需要可用空間才能運作。它會使用磁碟來交換記憶體、更新和存放暫存檔，所以磁碟快滿時，Mac 不只空間不足，也會變慢。',
        ],
      },
      {
        h: '儲存空間清理工具該移除什麼、不該碰什麼',
        p: ['好的清理工具只針對可以安全移除，或你顯然不再需要的檔案：'],
        list: [
          'App 會自行重建的快取和記錄檔',
          '同一個檔案的重複副本，一定保留一份',
          '舊的下載項目、安裝程式和磁碟映像檔',
          '不再需要的舊 iPhone 和 iPad 備份',
          '幾個月沒打開的大型檔案，並由你先檢視',
        ],
        after: ['它絕不該刪除 macOS 系統檔案、未經詢問就刪除你的文件，或動到「照片」圖庫裡的任何內容。MacDiskCleaner 會略過受保護的系統檔案夾，並將清理的一切先移到垃圾桶。'],
      },
      {
        h: 'Mac 儲存空間清理工具與內建的「儲存空間」設定',
        p: [
          'macOS 的「系統設定」（「一般」→「儲存空間」）提供儲存在 iCloud、自動清空垃圾桶等建議。這是好的開始，但它不會找出重複檔案、分別顯示每個 App 的快取，也不會列出散落各處、被遺忘的大型檔案。儲存空間清理工具補上這些細節，MacDiskCleaner 還會在移除前說明每個項目。',
        ],
      },
      {
        h: '儲存空間清理還是記憶體清理？',
        p: [
          '儲存空間是存放檔案的磁碟，記憶體（RAM）則是打開的 App 正在使用的部分。儲存空間清理工具釋出磁碟空間；記憶體清理工具顯示哪些 App 在用 RAM，並協助你結束耗資源的 App。MacDiskCleaner 兩者兼具：這裡介紹的儲存空間清理，以及選單列中免費的 Mac 記憶體清理工具。',
        ],
      },
      {
        h: '如何為 MacBook 選擇安全的儲存空間清理工具',
        p: ['安裝任何清理工具之前，請確認以下幾點：'],
        list: [
          '經過簽署並由 Apple 公證，macOS 打開時不會出現警告',
          '移除前顯示每個檔案，沒有付費才看得到的內容',
          '將檔案移到垃圾桶，而不是立刻刪除',
          '在你的 Mac 上掃描，不上傳任何檔案或檔案名稱',
          '價格清楚：有免費版，或事先就看得到的買斷價',
        ],
      },
      {
        h: 'MacBook 應該保留多少可用空間？',
        p: [
          '至少保留 10–15% 的磁碟空間，256 GB 的 MacBook 約為 20 GB。低於這個數字，macOS 更新可能失敗，交換也會拖慢一切。MacDiskCleaner 能在磁碟快滿時提醒你，Auto-Clean 則避免快取再次堆積。',
        ],
      },
    ],
    ctaTitle: '找出什麼塞滿了你的 Mac',
    ctaText: '掃描免費，移除任何內容前都會顯示每個檔案。',
  },
  compareTitle: 'MacDiskCleaner 與其他 Mac 儲存空間清理工具',
  compareLead: '把大家最常比較的儲存空間清理工具放在一起看。',
  rows: [
    { label: '價格', values: ['免費版 + Pro 一次買斷 $12.99', '訂閱（每年約 $39.95 起）', '免費版', '$9.99 一次買斷'] },
    { label: '垃圾與快取清理', values: [true, true, true, false] },
    { label: '重複檔案搜尋', values: [true, true, false, false] },
    { label: '大型與舊檔案搜尋', values: [true, true, false, '透過地圖手動尋找'] },
    { label: '視覺化檔案夾地圖', values: [true, true, false, true] },
    { label: '無需訂閱', values: [true, false, true, true] },
  ],
  faq: [
    {
      q: '最好的 Mac 儲存空間清理工具是哪一個？',
      a: '移除前顯示每個檔案、將檔案移到垃圾桶、略過系統檔案，而且價格清楚的那一個。MacDiskCleaner 全部做到，有免費版，Pro 一次買斷 $12.99。CleanMyMac 是功能更廣的付費套件，DaisyDisk 是視覺化磁碟地圖，OnyX 是免費維護工具。',
    },
    {
      q: '有免費的 MacBook 儲存空間清理工具嗎？',
      a: '有。MacDiskCleaner 可免費下載：掃描不限次數，並可免費清理累計 2 GB，不需帳號也沒有試用期。一次買斷 $12.99 的 Pro 可無限清理，並加入移除大型檔案、開發資料清理和 App 解除安裝。',
    },
    {
      q: '在 Mac 上使用儲存空間清理工具安全嗎？',
      a: '只要 App 會顯示每個項目，並將檔案移到垃圾桶，就很安全。MacDiskCleaner 絕不碰 macOS 系統檔案夾，會說明每個檔案被找到的原因，清理的一切都能從垃圾桶還原。',
    },
    {
      q: 'MacBook 可以釋出多少空間？',
      a: '視使用方式而定。許多 MacBook 能從快取、下載項目、重複檔案和舊 iPhone 備份釋出 10–30 GB，用來寫程式或剪片的 Mac 往往更多。清理前，掃描會顯示你的確切數字。',
    },
    {
      q: '適用於 M1 以上的 MacBook Air 和 MacBook Pro 嗎？',
      a: '適用。MacDiskCleaner 是包含 Apple Silicon 與 Intel 原生程式碼的通用 App，可在 macOS 12 Monterey 或以上版本的 MacBook Air、MacBook Pro、iMac、Mac mini 和 Mac Studio 上執行。',
    },
    {
      q: '儲存空間清理和記憶體清理有什麼差別？',
      a: '儲存空間清理會釋出存放檔案的磁碟空間；記憶體清理處理的是打開的 App 所使用的 RAM。MacDiskCleaner 兩者都有：儲存空間清理，加上選單列中的免費記憶體監視器。',
    },
    {
      q: '為什麼我 Mac 的系統資料這麼大？',
      a: '系統資料包含快取、記錄檔、時光機快照、iPhone 備份和 App 資料。儲存空間清理工具可以清除其中的快取、記錄檔和備份；快照會在 macOS 需要空間時自動縮減。我們的系統資料指南會說明每個部分。',
    },
    {
      q: '使用 iCloud 還需要儲存空間清理工具嗎？',
      a: '通常需要。iCloud 可以只在線上保留檔案，但快取、下載項目、重複檔案、iPhone 備份和 App 資料仍留在 Mac 上。清理工具能找出這些，iCloud 不會。',
    },
  ],
  related: [
    { href: '/blog/macbook-storage-cleaner', label: 'MacBook 儲存空間清理：逐步指南' },
    { href: '/mac-memory-cleaner', label: 'Mac 記憶體清理工具' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 磁碟空間分析' },
    { href: '/clear-system-data-mac', label: '清除 Mac 的系統資料' },
    { href: '/large-file-finder-mac', label: 'Mac 大型檔案搜尋' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 重複檔案搜尋' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '2026 年最佳 Mac 清理 App' },
    { href: '/blog/is-256gb-enough-macbook', label: 'MacBook 256 GB 夠用嗎？' },
  ],
  ctaTitle: '今天就為 Mac 釋出空間',
  ctaText: '下載免費的 Mac 儲存空間清理工具，幾分鐘內完成掃描，移除前先看到每個檔案。',
}
