import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'MacDiskCleaner 說明 — 設定、清理、Auto-Clean、授權與支援',
  metaDescription: '如何設定 MacDiskCleaner、安全清理、使用 Auto-Clean、智慧通知與選單列小工具、啟用或移轉 Pro 授權，以及取得支援。',
  breadcrumb: '說明',
  h1: 'MacDiskCleaner',
  h1Accent: '說明中心',
  lead: '快速解答：開始使用、安全清理、Auto-Clean、Pro 授權和常見問題排解。',
  topicsTitle: '依主題瀏覽',
  topics: [
    {
      id: 'start',
      title: '開始使用',
      summary: '安裝、第一次掃描與「完全取用磁碟」。',
      items: [
        {
          q: '如何安裝 MacDiskCleaner？',
          a: '從 macdiskcleaner.com 下載，打開下載的檔案，將 MacDiskCleaner 拖到「應用程式」檔案夾。從「應用程式」打開；如果 macOS 詢問是否打開從網際網路下載的 App，請按一下「打開」。',
        },
        { q: '如何進行第一次掃描？', a: '在 Dashboard（儀表板）按一下「Scan」（掃描），選擇要尋找的內容。掃描免費且無次數限制，在你選擇清理之前不會移除任何東西。' },
        {
          q: '需要允許「完全取用磁碟」嗎？',
          a: '這是選用的。沒有允許時，macOS 會隱藏部分檔案夾（「郵件」、「訊息」、Safari 和某些 App 的資料），結果會較不完整。若要允許，請打開「系統設定」→「隱私權與安全性」→「完全取用磁碟」，開啟 MacDiskCleaner，然後結束並重新打開 App。',
        },
      ],
    },
    {
      id: 'cleaning',
      title: '安全清理',
      summary: '會移除什麼，以及如何還原。',
      items: [
        {
          q: '移除的檔案去哪裡了？',
          a: 'MacDiskCleaner 移除的所有項目都會先進垃圾桶。打開側邊欄的「Recently Deleted」（最近刪除），可查看移除了什麼並還原，前提是尚未清空垃圾桶。',
        },
        {
          q: '如何清空垃圾桶？',
          a: '打開側邊欄的「Trash」（垃圾桶），查看它佔用的空間和內容，再按一下「Empty Trash」（清空垃圾桶）並確認。清空後檔案會永久抹除，如果可能想還原什麼，請先查看「Recently Deleted」。',
        },
        {
          q: '可以讓 MacDiskCleaner 不碰某個檔案夾嗎？',
          a: '可以。在 Settings（設定）中，將檔案夾加入「Never touch these folders」（絕不碰這些檔案夾）。它不會出現在結果中，App 也無法移除它。',
        },
        { q: '清除快取安全嗎？', a: '安全。App 需要時會重建快取。MacDiskCleaner 絕不碰 macOS 系統檔案夾，清理後 App 第一次打開可能只是稍慢一些。' },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean、通知與選單列',
      summary: '自動清理、通知與小工具。',
      items: [
        {
          q: 'Auto-Clean 如何運作？',
          a: '在 Settings → Auto-Clean（設定 → 自動清理）中開啟，並選擇每 7 天或每月一次。它會將個人專屬檔案夾中的 App 快取、記錄檔和舊的暫存檔移到垃圾桶，略過正在開啟的 App 和過去一天內變更的內容，且絕不碰文件、照片或備份。免費版會使用你的免費清理額度，Pro 沒有限制。',
        },
        {
          q: '什麼是智慧通知？',
          a: '當啟動磁碟快滿、記憶體不足、某個 App 連續數分鐘佔用 CPU，或 Mac 過熱時的簡短通知。可在 Settings → Alerts & Menu Bar（設定 → 通知與選單列）中全部關閉，或只關閉其中一種。',
        },
        {
          q: '選單列小工具會顯示什麼？如何隱藏？',
          a: '按一下圖像，就能看到磁碟、CPU、記憶體、電池、網路和用量最高的三個 App，還有「Clean」（清理）按鈕和一鍵「Scan」（掃描）。在 Settings → Menu bar（設定 → 選單列）中選擇圖像旁要顯示的內容（可用空間、CPU、記憶體、電池或只顯示圖像），或關閉小工具。從面板結束耗資源的 App 屬於 Pro 功能。',
        },
        {
          q: '什麼是 AI Data（AI 資料）？',
          a: '它會找出 Hugging Face、Ollama、LM Studio、Whisper、GPT4All、Jan 和 DiffusionBee 等 App 下載的 AI 模型、資料集和快取，常有數十 GB。每張卡片都會說明模型如何重新取得，正在開啟的 App 會略過，所有項目都先進垃圾桶。Apple 自己的模型也會顯示，但只有 macOS 能移除。',
        },
        {
          q: '免費版和 Pro 的監視器有什麼差別？',
          a: '所有人都能看到 CPU、記憶體、磁碟、網路和電池的即時讀數、最近一分鐘的歷史記錄和前三名 App。Pro 增加 5 分鐘和 15 分鐘的歷史記錄、所有開啟中的 App、依記憶體或磁碟排序，以及結束耗資源的 App。',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro 與授權',
      summary: '購買、啟用和移轉授權。',
      items: [
        {
          q: '免費版包含什麼？',
          a: '掃描整部 Mac、所有結果畫面、Auto-Clean、智慧通知、選單列小工具和即時監視器，加上累計最多 2 GB 的清理。Pro 一次付款 $12.99，取消上限並加入 App 解除安裝、隱私清理、啟動項目管理、完整監視器和排程掃描。',
        },
        {
          q: '我已付款，如何解鎖 Pro？',
          a: '如果是在 App 內購買，Pro 會在幾秒內自動解鎖。授權金鑰也會寄到你的電子郵件：按一下側邊欄的鑰匙圖像（或 Settings → License → Enter Key，即「設定 → 授權 → 輸入金鑰」）並貼上。',
        },
        {
          q: '如何將授權移到新的 Mac？',
          a: '在舊 Mac 上打開 Settings → License → Manage…（設定 → 授權 → 管理），選擇「Deactivate on This Mac」（在這部 Mac 上停用），再到新 Mac 輸入同一組金鑰。如果舊 Mac 已不在，請寫信給客服，我們會釋出金鑰。',
        },
        { q: '可以退款嗎？', a: '可以，購買後 30 天內皆可。請用購買時的電子郵件地址，從聯絡頁面（macdiskcleaner.com/contact）傳訊息給我們。' },
      ],
    },
    {
      id: 'trouble',
      title: '疑難排解',
      summary: '常見問題與快速解法。',
      items: [
        {
          q: '結帳視窗沒有打開。',
          a: '請確認使用的是最新版本（MacDiskCleaner → Check for Updates…，即「檢查更新」）。在結帳視窗中也可以按一下「Open in Browser」（在瀏覽器中打開）。付款後 Pro 會自動解鎖，你也可以輸入電子郵件中的金鑰。',
        },
        { q: '檔案夾顯示為空，或結果看起來很少。', a: '可能是 macOS 隱藏了受保護的檔案夾。請允許「完全取用磁碟」（見「開始使用」）後再掃描一次。' },
        {
          q: '如何更新 App？',
          a: '在選單列選擇 MacDiskCleaner → Check for Updates…（檢查更新），或在 Settings → Updates（設定 → 更新）中開啟自動檢查更新。',
        },
        {
          q: '更新一直停在「Installing」，該怎麼辦？',
          a: '1.2.0 至 1.2.2 版可能會發生這種情況。按 Option-Command-Esc，選擇 MacDiskCleaner，然後按一下「強制結束」。之後更新會自動完成。',
        },
        {
          q: '如何解除安裝 MacDiskCleaner？',
          a: '結束 App，再從「應用程式」拖到垃圾桶。如果也想移除設定和掃描記錄，它們位於 ~/Library/Application Support/MacStorageOptimizer。',
        },
      ],
    },
    {
      id: 'privacy',
      title: '隱私',
      summary: '哪些資料只留在你的 Mac。',
      items: [
        { q: 'MacDiskCleaner 會上傳我的檔案嗎？', a: '不會。掃描和重複檔案檢查都在你的 Mac 上進行。檔名、路徑和內容絕不會傳送到任何地方。' },
        {
          q: '匿名使用統計會傳送什麼？',
          a: '每天一次：匿名安裝 ID、App 與 macOS 版本、App 語言，以及使用的是免費版或 Pro。可在 Settings → Privacy →「Share anonymous usage count」（設定 → 隱私 → 分享匿名使用統計）中關閉。',
        },
      ],
    },
  ],
  contactTitle: '還需要協助嗎？',
  contactText: '寫信給我們，會由真人回覆，通常在一個工作天內。',
  contactButton: '聯絡客服',
  guidesLink: '閱讀儲存空間指南',
}
