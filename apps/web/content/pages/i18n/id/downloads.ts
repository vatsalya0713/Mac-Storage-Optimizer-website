import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Unduh MacDiskCleaner untuk Mac — gratis, Apple Silicon dan Intel',
  metaDescription: 'Unduh MacDiskCleaner terbaru: aplikasi universal gratis untuk Mac Apple Silicon dan Intel dengan macOS 12+. Tanpa akun, checksum SHA-256 terverifikasi.',
  breadcrumb: 'Unduh',
  h1: 'Satu unduhan.',
  h1Accent: 'Semua Mac.',
  lead: 'MacDiskCleaner adalah satu aplikasi universal, dikompilasi untuk Apple Silicon dan Intel. Tidak perlu memilih versi. Aplikasi berjalan cepat di Mac apa pun yang Anda punya.',
  versionLine: 'Versi {version} · {size} MB · dirilis {date}',
  whatsNew: 'Yang baru',
  verify: 'Verifikasi checksum',
  recommended: 'DIREKOMENDASIKAN · DITANDATANGANI DAN DINOTARISASI APPLE',
  dmgTitle: 'Unduh dan pasang dalam 3 langkah',
  dmgText: 'Ditandatangani dengan Apple Developer ID dan dinotarisasi oleh Apple. Buka unduhan, seret MacDiskCleaner ke Aplikasi, dan buka. Tidak perlu Terminal atau kata sandi admin.',
  dmgButton: 'Unduh MacDiskCleaner',
  steps: [
    {
      title: 'Unduh',
      text: 'Klik tombol di atas. File universalnya sekitar 8 MB dan berjalan di Apple Silicon maupun Intel.',
    },
    { title: 'Seret ke Aplikasi', text: 'Buka file yang diunduh dan seret MacDiskCleaner ke folder Aplikasi.' },
    {
      title: 'Buka',
      text: 'Jalankan dari Aplikasi atau Launchpad. macOS mungkin meminta Anda memastikan sekali bahwa aplikasi berasal dari internet. Klik Buka.',
    },
  ],
  trust: '<b>Dinotarisasi oleh Apple.</b> Setiap versi diperiksa layanan notarisasi Apple sebelum diterbitkan. Pembaruan dipasang dari dalam aplikasi dan dicocokkan dengan checksum yang dipublikasikan.',
  terminalTitle: 'Lebih suka Terminal?',
  terminalText: 'Satu baris mengunduh versi terbaru, memeriksa checksum SHA-256 yang dipublikasikan, memasangnya di Aplikasi, lalu membukanya. Praktis untuk menyiapkan banyak Mac.',
  terminalHint: 'Buka Terminal (Aplikasi → Utilitas), tempel ini, dan tekan Return.',
  viewScript: 'Lihat skripnya',
  reqTitle: 'Persyaratan sistem',
  requirements: [
    'macOS 12 Monterey atau lebih baru',
    'Prosesor: Apple Silicon (M1 atau lebih baru) atau Intel',
    'Sekitar 50 MB ruang disk kosong',
    'Tidak perlu akun atau pendaftaran',
  ],
  afterTitle: 'Setelah dipasang: pemindaian pertama Anda',
  afterSteps: [
    {
      title: 'Izinkan Akses Disk Penuh (opsional)',
      text: 'macOS menyembunyikan beberapa folder, seperti Safari, Mail, dan sebagian data aplikasi, sampai Anda memberi akses. Aplikasi menampilkan banner dengan tombol Open Settings (buka pengaturan). Tidak ada yang diunggah dan langkah ini boleh dilewati.',
    },
    {
      title: 'Jalankan pemindaian',
      text: 'Dasbor dan tampilan Storage (penyimpanan) menunjukkan apa yang memakai disk per kategori. Space Lens (peta ruang) mengurutkan folder menurut ukuran agar Anda tahu ke mana ruangnya pergi.',
    },
    {
      title: 'Tinjau temuannya',
      text: 'Periksa duplikat, file besar dan lama, unduhan lama, sampah, dan data developer. Setiap item menampilkan ukuran dan lokasi, jadi Anda yang menentukan apa yang dihapus.',
    },
    {
      title: 'Bersihkan dengan aman',
      text: 'File yang dihapus masuk ke Tong Sampah dulu. Berubah pikiran? Pulihkan dari Recently Deleted (Baru Dihapus). Versi gratis membersihkan hingga total 2 GB.',
    },
  ],
  faq: [
    {
      q: 'Apakah unduhannya gratis?',
      a: 'Ya. Unduhannya gratis dan versi gratis tidak pernah kedaluwarsa: pindai semuanya dan bersihkan hingga total 2 GB tanpa biaya. Pro adalah peningkatan opsional seharga $12.99 sekali bayar.',
    },
    {
      q: 'Versi mana yang saya perlukan untuk Mac chip M atau Intel?',
      a: 'Hanya ada satu. Aplikasi ini berisi kode untuk Apple Silicon dan Intel, jadi unduhan yang sama berjalan native di keduanya.',
    },
    {
      q: 'Apakah macOS menampilkan peringatan saat dibuka?',
      a: 'MacDiskCleaner ditandatangani dengan Apple Developer ID dan dinotarisasi oleh Apple, jadi tidak ada peringatan “pengembang tidak dikenal” atau “tidak dapat diperiksa”. Pada kali pertama, macOS meminta Anda memastikan ingin membuka aplikasi yang diunduh dari internet. Itu normal untuk aplikasi di luar App Store. Klik Buka.',
    },
    {
      q: 'Bagaimana cara memperbarui MacDiskCleaner?',
      a: 'Aplikasi memeriksa pembaruan secara otomatis dan memasangnya dengan sekali klik, jadi Anda tidak perlu mengunduh lagi dari situs.',
    },
    {
      q: 'Bagaimana cara menghapus aplikasinya?',
      a: 'Tutup aplikasi dan seret MacDiskCleaner dari Aplikasi ke Tong Sampah. Pengaturannya ada di ~/Library/Application Support/MacStorageOptimizer dan bisa dihapus dengan cara yang sama.',
    },
    {
      q: 'Apakah aman mengunduh MacDiskCleaner?',
      a: 'Ya. Setiap versi ditandatangani dengan Apple Developer ID dan dinotarisasi oleh Apple, dan checksum SHA-256-nya dipublikasikan di halaman Keamanan. Unduhan hanya berisi aplikasinya: tanpa iklan, tanpa program titipan, dan tanpa akun.',
    },
    {
      q: 'Apakah perlu Akses Disk Penuh?',
      a: 'Tidak, ini opsional. Tanpa izin itu aplikasi tetap memindai folder pengguna, tetapi macOS menyembunyikan beberapa tempat, misalnya data Safari dan Mail. Anda bisa memberi akses nanti dari banner di aplikasi atau di Pengaturan Sistem › Privasi & Keamanan › Akses Disk Penuh.',
    },
    {
      q: 'Bisakah dipasang di lebih dari satu Mac?',
      a: 'Bisa. Versi gratis boleh dipasang di berapa pun Mac. Satu lisensi Pro ($12.99) aktif di satu Mac, dan Family ($24.99) di hingga lima.',
    },
  ],
}
