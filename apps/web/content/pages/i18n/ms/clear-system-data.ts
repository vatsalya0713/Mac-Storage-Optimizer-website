import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Cara Memadam Data Sistem pada Mac (Selamat, 2026)',
  metaDescription: 'Apa sebenarnya “Data Sistem” pada Mac dan cara mengecilkannya dengan selamat: snapshot, cache, fail log, sandaran iPhone, Xcode, berserta arahan.',
  breadcrumb: 'Padam Data Sistem',
  h1: 'Bersihkan “Data Sistem” pada Mac',
  h1Accent: 'dengan cara yang selamat.',
  lead: 'Data Sistem selalunya bahagian storan Mac yang paling besar dan paling kurang dijelaskan. Inilah isinya yang sebenar dan cara mengecilkannya tanpa merosakkan apa-apa.',
  quickTitle: 'Jawapan ringkas',
  quick: 'Anda tidak boleh memadam “Data Sistem” sebagai satu item, tetapi boleh mengecilkannya: buang snapshot setempat Time Machine yang lama, bersihkan cache dan fail log aplikasi dalam ~/Library, padam sandaran lama iPhone dan iPad, bersihkan Xcode dan data pembangun lain, dan mulakan semula Mac supaya fail swap sementara hilang. Semak hasilnya di Seting Sistem → Umum → Storan.',
  insideTitle: 'Kandungan biasa Data Sistem',
  inside: [
    { name: 'Snapshot setempat Time Machine', where: 'Diuruskan oleh macOS; disenaraikan dengan tmutil' },
    { name: 'Cache aplikasi', where: '~/Library/Caches' },
    { name: 'Fail log dan laporan diagnostik', where: '~/Library/Logs' },
    { name: 'Sandaran iPhone dan iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulator dan data pembangun lain', where: '~/Library/Developer' },
    { name: 'Sisa aplikasi yang telah dipadam', where: '~/Library/Application Support, ~/Library/Containers' },
    {
      name: 'Swap dan fail sementara',
      where: 'Dicipta oleh macOS semasa berjalan; hilang selepas dimulakan semula',
    },
  ],
  manualTitle: 'Langkah demi langkah: kecilkan Data Sistem secara manual',
  manualLead: 'Ikut dari atas ke bawah; langkah awal biasanya mengosongkan paling banyak ruang. Tutup aplikasi sebelum membersihkan cachenya.',
  manual: [
    {
      title: '1. Lihat apa yang dilaporkan macOS',
      text: 'Buka Seting Sistem → Umum → Storan dan tunggu bar selesai mengira. Catat saiz Data Sistem supaya anda boleh membandingkan hasilnya.',
    },
    {
      title: '2. Buang snapshot setempat Time Machine yang lama',
      text: 'Jika anda menggunakan Time Machine, macOS menyimpan snapshot setempat pada cakera dan mengiranya sebagai Data Sistem. Senaraikannya, kemudian padam yang tidak diperlukan mengikut tarikh dalam nama (macOS juga membuangnya sendiri apabila ruang semakin habis).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Bersihkan cache aplikasi',
      text: 'Dalam Finder, pilih Pergi → Pergi ke Folder…, taip ~/Library/Caches dan pindahkan ke Sampah folder aplikasi yang kerap anda gunakan (pelayar, Spotify, Slack, Adobe…). Aplikasi akan mencipta semula apa yang diperlukan.',
    },
    {
      title: '4. Padam fail log lama',
      text: 'Buka ~/Library/Logs dan buang folder log serta DiagnosticReports yang lama. Ia hanya berguna semasa menyelesaikan masalah.',
    },
    {
      title: '5. Padam sandaran lama iPhone dan iPad',
      text: 'Sambungkan iPhone atau iPad, pilihnya dalam bar sisi Finder, klik pilihan mengurus sandaran dan padam yang tidak diperlukan. Tanpa peranti, buka ~/Library/Application Support/MobileSync/Backup dan pindahkan folder lama ke Sampah. Satu sandaran penuh boleh mencecah berpuluh-puluh gigabait.',
    },
    {
      title: '6. Bersihkan data Xcode dan simulator (pembangun)',
      text: 'DerivedData dan simulator lama selamat dibuang; Xcode mencipta semula apa yang diperlukan.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Buang sisa aplikasi yang telah dipadam',
      text: 'Dalam ~/Library/Application Support dan ~/Library/Containers, cari folder dengan nama aplikasi yang sudah tiada dan pindahkannya ke Sampah.',
    },
    {
      title: '8. Kosongkan Sampah dan mulakan semula Mac',
      text: 'Tiada ruang dikosongkan sehingga anda mengosongkan Sampah. Memulakan semula kemudian membuang swap dan fail sementara. Semak Storan sekali lagi; angkanya mungkin mengambil beberapa minit untuk dikemas kini.',
    },
  ],
  avoidTitle: 'Jangan padam yang ini',
  avoid: [
    'Apa-apa dalam folder /System, /Library/Apple dan /private; macOS melindunginya atas sebab tertentu.',
    'Rantai kunci (~/Library/Keychains) dan keutamaan (~/Library/Preferences).',
    'Bekas aplikasi yang masih anda gunakan; ia mengandungi dokumen dan seting aplikasi itu.',
  ],
  fastTitle: 'Cara lebih cepat: biar MacDiskCleaner mengimbas',
  fast: [
    {
      title: 'Lihat apa yang sebenarnya ada',
      text: 'Satu imbasan menyenaraikan cache, fail log, data pembangun dan sisa aplikasi yang membentuk Data Sistem, berserta saiznya.',
    },
    {
      title: 'Pilih apa yang dibuang',
      text: 'Item yang selamat sudah ditanda; apa-apa yang patut disemak lagi dilabel Review first (Semak dahulu) dan tidak dipilih.',
    },
    {
      title: 'Bersihkan dengan selamat',
      text: 'Semuanya ke Sampah dahulu dan laluan sistem yang dilindungi disekat, jadi tiada apa yang penting boleh hilang.',
    },
  ],
  guideLink: 'Mengapa Data Sistem begitu besar (100 GB+)? Baca penjelasan penuh',
  faq: [
    {
      q: 'Apa sebenarnya “Data Sistem” pada Mac?',
      a: 'Ia kategori rampaian dalam Storan untuk semua yang bukan Aplikasi, Dokumen, Foto, iCloud Drive atau kategori lain yang bernama: cache, fail log, snapshot setempat Time Machine, sandaran peranti, data pembangun, fail sokongan dan fail sementara.',
    },
    {
      q: 'Bolehkah saya memadam Data Sistem pada Mac?',
      a: 'Bukan sebagai satu item, tetapi anda boleh mengecilkannya dengan selamat dengan membuang kandungannya: snapshot lama, cache, fail log, sandaran peranti, data pembangun dan sisa aplikasi. Jangan sekali-kali memadam fail dalam /System atau rantai kunci.',
    },
    {
      q: 'Mengapa Data Sistem menggunakan lebih 100 GB?',
      a: 'Biasanya satu atau dua punca sahaja: snapshot Time Machine yang belum dibuang, beberapa sandaran lama iPhone dan iPad, atau data Xcode dan simulator. Semak tiga perkara itu dahulu.',
    },
    {
      q: 'Adakah memulakan semula mengecilkan Data Sistem?',
      a: 'Ya, sedikit: ia membuang fail swap dan sebahagian fail sementara, serta memberi macOS peluang membuang snapshot yang tidak diperlukan. Ia tidak membuang cache, sandaran atau data pembangun.',
    },
    {
      q: 'Selamatkah memadam ~/Library/Caches?',
      a: 'Membersihkan folder cache aplikasi tertentu adalah selamat; ia dicipta semula, walaupun aplikasi mungkin lebih perlahan pada kali pertama. Tutup aplikasi dahulu dan pindahkan folder ke Sampah, bukan padam selamanya.',
    },
    {
      q: 'Mengapa Data Sistem membesar semula?',
      a: 'Cache, fail log dan snapshot terkumpul semasa anda menggunakan Mac. Itu normal; pembersihan setiap satu atau dua bulan memastikannya terkawal, dan MacDiskCleaner Pro boleh mengimbas mengikut jadual.',
    },
  ],
  ctaTitle: 'Lihat apa yang sebenarnya ada dalam Data Sistem anda',
}
