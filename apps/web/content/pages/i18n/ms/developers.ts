import type { DevelopersCopy } from '@/content/pages/developers'

export const developersCopy: DevelopersCopy = {
  metaTitle: 'Pembersih Mac untuk Pembangun: Xcode, node_modules, Cache',
  metaDescription: 'Bersihkan Xcode DerivedData, node_modules, CocoaPods, Cargo, Gradle dan cache pakej pada Mac dengan selamat. Mengenal projek dan tidak menyentuh kod sumber atau .git.',
  breadcrumb: 'Untuk pembangun',
  h1: 'Dapatkan semula cakera anda',
  h1Accent: 'daripada sisa binaan.',
  lead: 'Xcode, Node, Gradle dan yang lain senyap-senyap memenuhi Mac dengan bergigabait fail yang boleh dicipta semula. Tab Developer (Pembangun) mencarinya, menunjukkan apa yang selamat dibina semula dan memindahkannya ke Sampah, tanpa sekali-kali menyentuh kod sumber.',
  findsTitle: 'Apa yang ditemui',
  findsLead: 'Tujuh set alat, dan semua fail yang dicipta semula oleh alat anda sendiri.',
  colTool: 'Set alat',
  colItems: 'Apa yang dibersihkan',
  colRestore: 'Cara ia kembali',
  targets: [
    {
      tool: 'Xcode',
      items: 'DerivedData, Archives, iOS/watchOS DeviceSupport, cache simulator',
      restore: 'Dicipta semula pada binaan seterusnya atau apabila peranti disambungkan',
    },
    {
      tool: 'JavaScript / Node',
      items: 'node_modules, cache binaan .next, cache npm, Yarn dan pnpm',
      restore: 'npm install, yarn atau pnpm install',
    },
    {
      tool: 'Swift',
      items: 'Folder .build, cache Swift Package Manager, CocoaPods Pods dan cachenya',
      restore: 'swift build, pod install',
    },
    { tool: 'Rust', items: 'Folder target Cargo dan cache registry', restore: 'cargo build' },
    {
      tool: 'Python',
      items: 'Persekitaran maya (.venv, venv) dan cache pip',
      restore: 'Cipta semula dengan python -m venv dan pasang semula kebergantungan',
    },
    {
      tool: 'Java / Gradle / Android',
      items: 'Hasil binaan Gradle dan cache Gradle',
      restore: 'Binaan Gradle seterusnya',
    },
    {
      tool: 'Homebrew & Go',
      items: 'Muat turun Homebrew dan cache binaan Go',
      restore: 'Dimuat turun semula apabila diperlukan',
    },
  ],
  safetyTitle: 'Dibina untuk melindungi kerja anda',
  safety: [
    {
      title: 'Memahami projek, bukan meneka laluan',
      text: 'Folder node_modules, target atau build hanya ditunjukkan jika fail manifesnya (package.json, Cargo.toml, Podfile, build.gradle…) berada di sebelahnya. Kod sumber dan folder .git tidak pernah dipertimbangkan.',
    },
    {
      title: '“Safe to rebuild” (Selamat dibina semula) dan “Review first” (Semak dahulu)',
      text: 'Setiap projek yang anda kerjakan dalam dua minggu terakhir, arkib Xcode yang mungkin telah anda terbitkan, dan DerivedData semasa Xcode terbuka dilabel Review first dan tidak dipilih.',
    },
    {
      title: 'Sentiasa ke Sampah dahulu',
      text: 'Semuanya dipindahkan ke Sampah, bukan dipadam selamanya, jadi anda boleh memulihkannya. Selebihnya dicipta semula oleh alat anda secara automatik.',
    },
    {
      title: 'Pantas dan setempat',
      text: 'Imbasan berjalan sepenuhnya pada Mac anda. Nama fail dan laluan tidak pernah dimuat naik.',
    },
  ],
  safetyLink: 'Cara MacDiskCleaner melindungi fail anda',
  guidesTitle: 'Panduan pembersihan untuk pembangun',
  pricingTitle: 'Imbasan percuma, harga jujur',
  pricingPoints: [
    'Imbas semuanya, sentiasa percuma',
    'Pembersihan pembangun sebahagian daripada Pro: $12.99 sekali bayar, tanpa langganan',
    'Setiap pembuangan melalui Sampah',
    'Aplikasi universal: Apple Silicon dan Intel',
  ],
  faq: [
    {
      q: 'Selamatkah memadam node_modules?',
      a: 'Ya. npm, Yarn atau pnpm mencipta semula node_modules sepenuhnya daripada fail kunci. MacDiskCleaner hanya menunjukkannya apabila ada package.json di sebelahnya, melabel projek yang baru digunakan sebagai Review first dan memindahkannya ke Sampah supaya anda boleh memulihkannya.',
    },
    {
      q: 'Bolehkah saya memadam Xcode DerivedData?',
      a: 'Ya. DerivedData mengandungi hasil binaan dan indeks yang dicipta semula oleh Xcode; binaan pertama selepas itu lebih perlahan. Tutup Xcode dahulu. Jika ia sedang berjalan, MacDiskCleaner akan memberi amaran.',
    },
    {
      q: 'Patutkah saya memadam Xcode Archives?',
      a: 'Hanya yang tidak lagi diperlukan. Arkib digunakan untuk membaca laporan ranap versi yang telah diterbitkan, jadi MacDiskCleaner melabelnya Review first dan tidak pernah memilihnya terlebih dahulu.',
    },
    {
      q: 'Adakah ia membersihkan Docker?',
      a: 'Ia menunjukkan ruang yang digunakan imej, bekas dan cache binaan Docker (baca sahaja) serta arahan untuk mengosongkannya. Ia tidak pernah memadam data Docker sendiri, kerana itu perlu dibuat melalui Docker.',
    },
    {
      q: 'Adakah ia menyentuh kod sumber atau sejarah git saya?',
      a: 'Tidak. Ia hanya mengendalikan folder kebergantungan, hasil binaan dan cache alat, dan setiap satu disemak dengan manifes di sebelahnya. Folder .git dan fail sumber tidak pernah dipertimbangkan.',
    },
    {
      q: 'Adakah tab Developer percuma?',
      a: 'Imbasan sentiasa percuma, jadi anda melihat setiap folder cache dan binaan berserta saiznya. Membuang fail pembangun ialah sebahagian daripada Pro ($12.99 sekali bayar, tanpa langganan).',
    },
  ],
}
