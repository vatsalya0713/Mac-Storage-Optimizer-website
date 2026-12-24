import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: '免費下載 Mac 版 MacDiskCleaner — Apple Silicon 與 Intel',
  metaDescription: '下載最新的 MacDiskCleaner：一個免費的通用 App，適用於 macOS 12 以上的 Apple Silicon 與 Intel Mac。無需帳號，附 SHA-256 檢查碼可供驗證。',
  breadcrumb: '下載',
  h1: '一個下載檔，',
  h1Accent: '適用每部 Mac。',
  lead: 'MacDiskCleaner 是一個通用 App，為 Apple Silicon 和 Intel 分別原生編譯。不用挑選版本，在你的 Mac 上就是快。',
  versionLine: '版本 {version} · {size} MB · {date} 發布',
  whatsNew: '新功能',
  verify: '驗證檢查碼',
  recommended: '推薦 · 由 APPLE 簽署並公證',
  dmgTitle: '3 個步驟下載並安裝',
  dmgText: '以 Apple Developer ID 簽署，並經 Apple 公證。打開下載的檔案，將 MacDiskCleaner 拖到「應用程式」再打開即可，不需要終端機或管理者密碼。',
  dmgButton: '下載 MacDiskCleaner',
  steps: [
    { title: '下載', text: '按一下上方的按鈕。通用檔案約 8 MB，適用於 Apple Silicon 與 Intel。' },
    { title: '拖到「應用程式」', text: '打開下載的檔案，將 MacDiskCleaner 拖到「應用程式」檔案夾。' },
    { title: '打開', text: '從「應用程式」或「啟動台」打開。macOS 可能會請你確認一次是否打開來自網際網路的 App，請按一下「打開」。' },
  ],
  trust: '<b>經 Apple 公證。</b>每個版本發布前都經過 Apple 公證服務檢查。更新會在 App 內安裝，並與公開的檢查碼比對驗證。',
  terminalTitle: '偏好使用終端機？',
  terminalText: '一行指令就能下載最新版本、核對公開的 SHA-256 檢查碼、安裝到「應用程式」並打開。設定多部 Mac 時很方便。',
  terminalHint: '打開終端機（「應用程式」→「工具程式」），貼上後按 Return 鍵。',
  viewScript: '查看指令碼',
  reqTitle: '系統需求',
  requirements: ['macOS 12 Monterey 以上', 'Apple Silicon（M1 以上）或 Intel 處理器', '約 50 MB 的可用磁碟空間', '不需要帳號或註冊'],
  afterTitle: '安裝之後：第一次掃描',
  afterSteps: [
    {
      title: '允許「完全取用磁碟」（選用）',
      text: '在你允許之前，macOS 會隱藏部分檔案夾，例如 Safari、「郵件」和某些 App 的資料。App 會顯示帶有「Open Settings」（打開設定）按鈕的橫幅。不會上傳任何內容，這個步驟也可以略過。',
    },
    { title: '執行掃描', text: 'Dashboard（儀表板）和 Storage（儲存空間）畫面會依類別顯示磁碟的使用情況。Space Lens 依大小列出檔案夾，讓你看到空間用在哪裡。' },
    { title: '檢視找到的項目', text: '查看重複檔案、大型與舊檔案、舊下載項目、垃圾檔案和開發資料。每個項目都會顯示大小和位置，由你決定要移除什麼。' },
    { title: '安全清理', text: '移除的檔案會先進垃圾桶。改變心意了嗎？可從「Recently Deleted」（最近刪除）還原。免費版累計可清理 2 GB。' },
  ],
  faq: [
    { q: '下載是免費的嗎？', a: '是的。下載免費，免費版永不到期：可掃描所有內容並免費清理累計 2 GB。Pro 是選購的升級，一次付款 $12.99。' },
    { q: 'M 系列或 Intel Mac 該選哪個版本？', a: '只有一個版本。這是通用 App，內含 Apple Silicon 與 Intel 的原生程式碼，同一個下載檔在兩者上都能原生執行。' },
    {
      q: '打開時 macOS 會跳出警告嗎？',
      a: 'MacDiskCleaner 以 Apple Developer ID 簽署並經 Apple 公證，因此不會出現「未識別的開發者」或「無法檢查」的警告。第一次打開時，macOS 會請你確認是否打開從網際網路下載的 App，這是 App Store 以外 App 的標準流程。按一下「打開」即可。',
    },
    { q: '如何更新 MacDiskCleaner？', a: 'App 會自動檢查更新，並在 App 內按一下就能安裝，不需要再從網站下載。' },
    {
      q: '如何解除安裝？',
      a: '結束 App，將 MacDiskCleaner 從「應用程式」拖到垃圾桶。設定存放在 ~/Library/Application Support/MacStorageOptimizer，可用同樣方式移除。',
    },
    {
      q: '下載 MacDiskCleaner 安全嗎？',
      a: '安全。每個版本都以 Apple Developer ID 簽署並經 Apple 公證，SHA-256 檢查碼公布在安全性頁面。下載檔只包含 App 本身：沒有廣告、沒有綑綁軟體，也不需要帳號。',
    },
    {
      q: '需要「完全取用磁碟」嗎？',
      a: '不需要，這是選用的。沒有它，App 仍會掃描你的使用者檔案夾，但 macOS 會隱藏 Safari 和「郵件」資料等部分位置。之後可從 App 內的橫幅，或「系統設定」›「隱私權與安全性」›「完全取用磁碟」允許。',
    },
    { q: '可以安裝在多部 Mac 上嗎？', a: '可以。免費版可安裝在任意數量的 Mac 上。Pro 授權（$12.99）可在一部 Mac 啟用，家庭版（$24.99）最多五部。' },
  ],
}
