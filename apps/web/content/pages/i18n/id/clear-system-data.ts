import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Cara menghapus Data Sistem di Mac dengan aman (2026)',
  metaDescription: 'Apa isi “Data Sistem” di Mac dan cara menguranginya dengan aman: snapshot, cache, log, cadangan iPhone, dan Xcode, lengkap dengan perintahnya.',
  breadcrumb: 'Hapus Data Sistem',
  h1: 'Cara menghapus “Data Sistem” di Mac',
  h1Accent: 'dengan cara yang aman.',
  lead: 'Data Sistem sering menjadi bilah terbesar dan paling tidak jelas di penyimpanan Mac. Inilah isi sebenarnya dan cara mengecilkannya tanpa merusak apa pun.',
  quickTitle: 'Jawaban singkat',
  quick: '“Data Sistem” tidak bisa dihapus sebagai satu item, tetapi bisa dikecilkan: hapus snapshot lokal Time Machine yang lama, bersihkan cache aplikasi dan log di ~/Library, hapus cadangan iPhone dan iPad lama, bersihkan data Xcode dan developer lain, lalu mulai ulang untuk membuang file swap sementara. Periksa hasilnya di Pengaturan Sistem → Umum → Penyimpanan.',
  insideTitle: 'Yang biasanya ada di Data Sistem',
  inside: [
    { name: 'Snapshot lokal Time Machine', where: 'Dikelola macOS; tampilkan dengan tmutil' },
    { name: 'Cache aplikasi', where: '~/Library/Caches' },
    { name: 'Log dan laporan diagnostik', where: '~/Library/Logs' },
    { name: 'Cadangan iPhone dan iPad', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, simulator, dan data developer lain', where: '~/Library/Developer' },
    { name: 'Sisa aplikasi yang sudah dihapus', where: '~/Library/Application Support, ~/Library/Containers' },
    {
      name: 'File swap dan file sementara',
      where: 'Dibuat macOS saat berjalan; dibersihkan ketika dimulai ulang',
    },
  ],
  manualTitle: 'Langkah demi langkah: kurangi Data Sistem secara manual',
  manualLead: 'Kerjakan dari atas ke bawah. Langkah pertama biasanya mengosongkan paling banyak. Tutup aplikasi sebelum membersihkan cache-nya.',
  manual: [
    {
      title: '1. Lihat laporan macOS',
      text: 'Buka Pengaturan Sistem → Umum → Penyimpanan dan tunggu bilah selesai menghitung. Catat ukuran Data Sistem agar Anda bisa mengukur hasilnya.',
    },
    {
      title: '2. Hapus snapshot lokal Time Machine yang lama',
      text: 'Jika Anda memakai Time Machine, macOS menyimpan snapshot lokal di disk dan menghitungnya sebagai Data Sistem. Tampilkan daftarnya, lalu hapus yang tidak perlu memakai tanggal di namanya (macOS juga menghapusnya otomatis saat ruang menipis).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. Bersihkan cache aplikasi',
      text: 'Di Finder, pilih Buka → Buka Folder…, ketik ~/Library/Caches, dan pindahkan folder aplikasi yang sering Anda pakai (browser, Spotify, Slack, Adobe…) ke Tong Sampah. Aplikasi akan membuat ulang yang dibutuhkan.',
    },
    {
      title: '4. Hapus log lama',
      text: 'Buka ~/Library/Logs dan hapus folder log lama serta DiagnosticReports. File ini hanya diperlukan untuk memecahkan masalah.',
    },
    {
      title: '5. Hapus cadangan iPhone dan iPad lama',
      text: 'Sambungkan iPhone atau iPad, pilih di bar samping Finder, klik Kelola Cadangan, dan hapus yang tidak lagi diperlukan. Tanpa perangkatnya, buka ~/Library/Application Support/MobileSync/Backup dan pindahkan folder lama ke Tong Sampah. Satu cadangan penuh bisa mencapai puluhan gigabyte.',
    },
    {
      title: '6. Bersihkan data Xcode dan simulator (developer)',
      text: 'DerivedData dan simulator lama aman dihapus. Xcode membuat ulang yang dibutuhkan.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. Buang sisa aplikasi yang sudah dihapus',
      text: 'Cari di ~/Library/Application Support dan ~/Library/Containers folder dengan nama aplikasi yang sudah tidak Anda punya, lalu pindahkan ke Tong Sampah.',
    },
    {
      title: '8. Kosongkan Tong Sampah dan mulai ulang',
      text: 'Ruang belum bertambah sebelum Tong Sampah kosong. Setelah itu, memulai ulang membersihkan file swap dan file sementara. Periksa Penyimpanan lagi. Angka Data Sistem bisa perlu beberapa menit untuk diperbarui.',
    },
  ],
  avoidTitle: 'Jangan hapus ini',
  avoid: [
    'Apa pun di /System, /Library/Apple, atau /private: macOS melindunginya dengan alasan kuat.',
    'Rantai kunci (~/Library/Keychains) dan preferensi (~/Library/Preferences).',
    'Container aplikasi yang masih dipakai: isinya dokumen dan pengaturan aplikasi itu.',
  ],
  fastTitle: 'Cara lebih cepat: biarkan MacDiskCleaner menemukannya',
  fast: [
    {
      title: 'Lihat rincian sebenarnya',
      text: 'Satu pemindaian menampilkan cache, log, data developer, dan sisa aplikasi yang membentuk Data Sistem, lengkap dengan ukurannya.',
    },
    {
      title: 'Pilih yang akan dihapus',
      text: 'Item yang aman diberi label. Yang perlu dilihat lagi ditandai Review first (tinjau dulu) dan dibiarkan tidak tercentang.',
    },
    {
      title: 'Bersihkan dengan aman',
      text: 'Semuanya masuk ke Tong Sampah dulu dan jalur sistem yang dilindungi diblokir, jadi tidak ada hal penting yang hilang.',
    },
  ],
  guideLink: 'Mengapa Data Sistem begitu besar (100 GB+)? Baca penjelasan lengkapnya',
  faq: [
    {
      q: 'Apa sebenarnya “Data Sistem” di Mac?',
      a: 'Ini kategori penampung di Penyimpanan untuk semua yang bukan aplikasi, dokumen, foto, iCloud Drive, atau kategori bernama lain: cache, log, snapshot lokal Time Machine, cadangan perangkat, data developer, file pendukung aplikasi, dan file sementara.',
    },
    {
      q: 'Bisakah saya menghapus Data Sistem di Mac?',
      a: 'Tidak sebagai satu item, tetapi Anda bisa menguranginya dengan aman lewat menghapus penyusunnya: snapshot lokal lama, cache, log, cadangan perangkat, data developer, dan sisa aplikasi. Jangan pernah menghapus file di /System atau rantai kunci Anda.',
    },
    {
      q: 'Mengapa Data Sistem saya lebih dari 100 GB?',
      a: 'Biasanya karena satu atau dua penyebab: snapshot lokal Time Machine yang belum dibersihkan, beberapa cadangan iPhone atau iPad lama, atau data Xcode dan simulator. Periksa tiga itu dulu.',
    },
    {
      q: 'Apakah memulai ulang mengurangi Data Sistem?',
      a: 'Ya, sedikit: memulai ulang membersihkan file swap dan sebagian file sementara, serta memberi macOS kesempatan menghapus snapshot yang tidak perlu. Cache, cadangan, dan data developer tidak ikut terhapus.',
    },
    {
      q: 'Apakah aman menghapus ~/Library/Caches?',
      a: 'Membersihkan folder cache tiap aplikasi itu aman. Isinya dibuat ulang otomatis, walau aplikasi bisa lebih lambat pada pembukaan pertama. Tutup aplikasi dulu dan pindahkan folder ke Tong Sampah, bukan langsung menghapusnya.',
    },
    {
      q: 'Mengapa Data Sistem terus tumbuh lagi?',
      a: 'Cache, log, dan snapshot dibuat lagi selama Mac dipakai. Itu normal. Pembersihan setiap beberapa bulan cukup untuk menjaganya, dan MacDiskCleaner Pro bisa memindai sesuai jadwal.',
    },
  ],
  ctaTitle: 'Lihat isi Data Sistem Anda yang sebenarnya',
}
