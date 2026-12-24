import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Muat Turun MacDiskCleaner untuk Mac Percuma: Apple Silicon & Intel',
  metaDescription: 'Muat turun MacDiskCleaner terkini: aplikasi universal percuma untuk Mac Apple Silicon dan Intel, macOS 12+. Tanpa akaun, dengan checksum SHA-256.',
  breadcrumb: 'Muat turun',
  h1: 'Satu muat turun.',
  h1Accent: 'Untuk setiap Mac.',
  lead: 'MacDiskCleaner datang sebagai satu aplikasi universal, dibina secara asli untuk Apple Silicon dan Intel. Tidak perlu memilih versi; ia pantas pada mana-mana Mac anda.',
  versionLine: 'Versi {version} · {size} MB · diterbitkan {date}',
  whatsNew: 'Apa yang baharu',
  verify: 'Sahkan checksum',
  recommended: 'DISYORKAN · DITANDATANGANI & DISAHKAN OLEH APPLE',
  dmgTitle: 'Muat turun dan pasang dalam 3 langkah',
  dmgText: 'Ditandatangani dengan Apple Developer ID dan disahkan oleh Apple. Buka muat turun, seret MacDiskCleaner ke Aplikasi dan jalankannya. Tidak perlu Terminal atau kata laluan pentadbir.',
  dmgButton: 'Muat turun MacDiskCleaner',
  steps: [
    {
      title: 'Muat turun',
      text: 'Klik butang di atas. Fail universal bersaiz kira-kira 8 MB dan berjalan pada Apple Silicon dan Intel.',
    },
    {
      title: 'Seret ke Aplikasi',
      text: 'Buka fail yang dimuat turun dan seret MacDiskCleaner ke folder Aplikasi.',
    },
    {
      title: 'Bukanya',
      text: 'Jalankannya dari Aplikasi atau Launchpad. macOS mungkin meminta pengesahan sekali untuk aplikasi dari internet. Klik Buka.',
    },
  ],
  trust: '<b>Disahkan oleh Apple.</b> Setiap versi diperiksa oleh perkhidmatan pengesahan Apple sebelum diterbitkan. Kemas kini dipasang dari dalam aplikasi dan disemak dengan checksum yang diterbitkan.',
  terminalTitle: 'Lebih suka Terminal?',
  terminalText: 'Satu baris memuat turun versi terkini, menyemak checksum SHA-256 yang diterbitkan, memasangnya dalam Aplikasi dan membukanya. Mudah apabila menyediakan beberapa Mac.',
  terminalHint: 'Buka Terminal (Aplikasi → Utiliti), tampal dan tekan Return.',
  viewScript: 'Lihat skrip',
  reqTitle: 'Keperluan sistem',
  requirements: [
    'macOS 12 Monterey atau lebih baharu',
    'Apple Silicon (M1 dan lebih baharu) atau pemproses Intel',
    'Kira-kira 50 MB ruang cakera kosong',
    'Tanpa akaun atau pendaftaran',
  ],
  afterTitle: 'Selepas memasang: imbasan pertama anda',
  afterSteps: [
    {
      title: 'Benarkan Akses Cakera Penuh (pilihan)',
      text: 'macOS menyembunyikan sesetengah folder, seperti data Safari, Mail dan aplikasi tertentu, sehingga anda membenarkan akses. Aplikasi memaparkan pemberitahuan dengan butang Open Settings (Buka Seting). Tiada apa yang dimuat naik dan anda boleh melangkau langkah ini.',
    },
    {
      title: 'Jalankan imbasan',
      text: 'Papan pemuka dan skrin Storage (Storan) menunjukkan apa yang menggunakan cakera mengikut kategori. Space Lens (peta cakera) mengisih folder mengikut saiz, supaya anda melihat ke mana ruang pergi.',
    },
    {
      title: 'Semak apa yang ditemui',
      text: 'Lihat pendua, fail besar dan lama, muat turun lama, fail sampah dan data pembangun. Setiap item menunjukkan saiz dan lokasi, dan anda memutuskan apa yang dibuang.',
    },
    {
      title: 'Bersihkan dengan selamat',
      text: 'Fail yang dibuang ke Sampah dahulu. Berubah fikiran? Pulihkannya dari Recently Deleted (Terbaru Dipadam). Versi percuma membersihkan sehingga 2 GB keseluruhan.',
    },
  ],
  faq: [
    {
      q: 'Adakah muat turun percuma?',
      a: 'Ya. Muat turun percuma dan versi percuma tidak pernah tamat tempoh: imbas semuanya dan bersihkan sehingga 2 GB keseluruhan tanpa kos. Pro ialah naik taraf pilihan berharga $12.99, sekali bayar.',
    },
    {
      q: 'Versi mana yang saya perlukan untuk Mac cip M atau Intel?',
      a: 'Hanya ada satu. Aplikasi ini universal dan mengandungi kod asli untuk Apple Silicon dan Intel, jadi muat turun yang sama berjalan secara asli pada kedua-duanya.',
    },
    {
      q: 'Adakah macOS akan memberi amaran apabila saya membukanya?',
      a: 'MacDiskCleaner ditandatangani dengan Apple Developer ID dan disahkan oleh Apple, jadi anda tidak akan melihat amaran tentang pembangun tidak dikenali atau aplikasi yang tidak dapat disahkan. Pada pembukaan pertama macOS meminta pengesahan untuk aplikasi yang dimuat turun dari internet, perkara biasa bagi aplikasi di luar App Store. Klik Buka.',
    },
    {
      q: 'Bagaimana mengemas kini MacDiskCleaner?',
      a: 'Aplikasi menyemak kemas kini sendiri dan memasangnya dengan satu klik, jadi anda tidak perlu memuat turun lagi dari laman web.',
    },
    {
      q: 'Bagaimana menyahpasangnya?',
      a: 'Tutup aplikasi dan seret MacDiskCleaner dari Aplikasi ke Sampah. Setingnya berada dalam ~/Library/Application Support/MacStorageOptimizer, dan boleh dibuang dengan cara yang sama.',
    },
    {
      q: 'Selamatkah memuat turun MacDiskCleaner?',
      a: 'Ya. Setiap versi ditandatangani dengan Apple Developer ID dan disahkan oleh Apple, dan checksum SHA-256 diterbitkan di halaman Keselamatan. Muat turun hanya mengandungi aplikasi: tanpa iklan, perisian tambahan atau akaun.',
    },
    {
      q: 'Adakah ia memerlukan Akses Cakera Penuh?',
      a: 'Tidak, ia pilihan. Tanpanya aplikasi masih mengimbas folder anda, tetapi macOS menyembunyikan beberapa tempat seperti data Safari dan Mail. Anda boleh membenarkannya kemudian dari pemberitahuan dalam aplikasi atau di Seting Sistem › Privasi & Keselamatan › Akses Cakera Penuh.',
    },
    {
      q: 'Bolehkah saya memasangnya pada lebih daripada satu Mac?',
      a: 'Ya. Versi percuma boleh dipasang pada seberapa banyak Mac yang anda mahu. Lesen Pro ($12.99) diaktifkan pada satu Mac dan pelan Family ($24.99) pada sehingga lima.',
    },
  ],
}
