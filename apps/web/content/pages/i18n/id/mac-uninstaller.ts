import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Uninstall aplikasi Mac sampai bersih | MacDiskCleaner',
  metaDescription: 'Uninstall aplikasi Mac sampai tuntas: MacDiskCleaner menemukan cache, preferensi, container, dan file pendukung yang tertinggal lalu menghapusnya bersama.',
  keywords: [
    'cara uninstall aplikasi di mac',
    'uninstall aplikasi mac sampai bersih',
    'uninstaller mac',
    'hapus sisa aplikasi mac',
    'cara menghapus aplikasi di macbook',
    'hapus file aplikasi mac',
    'aplikasi uninstaller mac',
  ],
  breadcrumb: 'Penghapus aplikasi Mac',
  h1: 'Uninstall aplikasi Mac',
  h1Accent: 'beserta semua yang ditinggalkannya.',
  lead: 'Menyeret aplikasi ke Tong Sampah meninggalkan cache, preferensi, dan file pendukungnya di Mac. MacDiskCleaner menemukan sisa itu, menunjukkan ukuran masing-masing, dan menghapusnya bersama aplikasinya.',
  heroPoints: ['Menemukan file sisa', 'Menampilkan setiap file dulu', 'Tong Sampah dulu', 'Apple Silicon dan Intel'],
  imageAlt: 'Penghapus aplikasi MacDiskCleaner menampilkan aplikasi dengan versi, terakhir dibuka, dan sisa file di Application Support, Caches, Preferences, dan Logs',
  whatIsTitle: 'Apa itu penghapus aplikasi Mac?',
  whatIsText: 'Alat ini menghapus aplikasi beserta file yang dibuatnya di luar paket aplikasi: di Application Support, Caches, Preferences, Containers, Group Containers, dan Logs. Menyeret aplikasi ke Tong Sampah hanya menghapus aplikasinya, jadi sisanya lama-lama bisa mencapai beberapa gigabyte.',
  featuresTitle: 'Penghapusan bersih, file demi file',
  featuresLead: 'Lihat berapa ruang yang sebenarnya dipakai aplikasi sebelum menghapusnya.',
  features: [
    {
      title: 'Ukuran lengkap aplikasi',
      text: 'Tiap aplikasi menampilkan total “aplikasi + data”, jadi Anda tahu berapa ruang yang benar-benar kembali.',
    },
    {
      title: 'Menemukan sisa',
      text: 'File di Application Support, Caches, Preferences, Containers, Group Containers, dan Logs, dicocokkan dengan nama dan pengenal aplikasi.',
    },
    {
      title: 'Pilih yang akan dihapus',
      text: 'Sisa dikelompokkan menurut jenis dengan lokasi dan ukuran. Hapus centang yang ingin disimpan, atau hapus sisanya saja untuk mengatur ulang aplikasi.',
    },
    {
      title: 'Temukan aplikasi yang tidak dipakai',
      text: 'Saring dengan Unused (tidak dibuka selama 90 hari) atau Large (1 GB atau lebih), urutkan menurut nama atau ukuran, dan lihat kapan tiap aplikasi terakhir dibuka.',
    },
    {
      title: 'Tong Sampah dulu',
      text: 'Aplikasi dan filenya masuk ke Tong Sampah, jadi bisa dikembalikan sampai Anda mengosongkannya.',
    },
    {
      title: 'Aplikasi Apple dilindungi',
      text: 'Aplikasi bawaan Apple tidak ditampilkan, jadi tidak mungkin terhapus karena salah klik. Setiap file juga melewati pemeriksaan keamanan yang sama dengan bagian lain aplikasi.',
    },
  ],
  stepsTitle: 'Uninstall aplikasi sampai tuntas dalam tiga langkah',
  steps: [
    {
      title: 'Pilih aplikasinya',
      text: 'Buka Uninstaller (penghapus aplikasi) dan pilih aplikasi. Pakai Unused, Large, atau kotak pencarian untuk menemukan yang layak dihapus.',
    },
    {
      title: 'Tinjau sisanya',
      text: 'Lihat versi, lokasi, kapan terakhir dibuka, dan setiap file pendukung, cache, serta preferensi yang disimpannya, dikelompokkan menurut jenis.',
    },
    {
      title: 'Hapus aplikasi',
      text: 'Klik Uninstall… (hapus aplikasi) dan konfirmasi. Aplikasi dan file yang Anda centang pindah bersama ke Tong Sampah.',
    },
  ],
  compareTitle: 'MacDiskCleaner vs cara lain menghapus aplikasi',
  compareLead: 'Cara aplikasi yang paling sering dibandingkan menghapus aplikasi.',
  rows: [
    {
      label: 'Harga',
      values: ['Versi gratis + Pro $12.99 sekali', 'Langganan (mulai sekitar $39.95/tahun)', 'Gratis', '$9.99 sekali'],
    },
    { label: 'Menghapus aplikasi (termasuk sisanya)', values: ['Pro', true, false, false] },
    { label: 'Menampilkan setiap sisa sebelum dihapus', values: [true, true, false, false] },
    { label: 'Pembersihan sampah dan cache', values: [true, true, true, false] },
    { label: 'Menemukan file duplikat', values: [true, true, false, false] },
    { label: 'Pemindaian malware', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Bagaimana cara menghapus aplikasi sampai tuntas di Mac?',
      a: 'Tutup aplikasi, seret dari Aplikasi ke Tong Sampah, lalu hapus sisanya di ~/Library: Application Support, Caches, Preferences, Containers, Group Containers, dan Logs. Penghapus aplikasi MacDiskCleaner menemukan file itu untuk Anda dan menghapusnya bersama aplikasi dalam satu langkah.',
    },
    {
      q: 'Apakah menyeret aplikasi ke Tong Sampah menghapusnya?',
      a: 'Aplikasinya terhapus, tetapi file yang dibuatnya di folder Perpustakaan tidak. Cache, preferensi, dan file pendukung tetap ada sampai Anda menghapusnya.',
    },
    {
      q: 'Apakah penghapus aplikasinya gratis?',
      a: 'Penghapus aplikasi adalah fitur Pro ($12.99 sekali bayar). Di versi gratis, dasbor tetap menunjukkan berapa aplikasi yang Anda punya dan berapa ruang yang dipakainya beserta data.',
    },
    {
      q: 'Bisakah saya menghapus aplikasi bawaan Apple?',
      a: 'Tidak. Aplikasi yang termasuk dalam macOS, seperti Safari, dilindungi sistem dan MacDiskCleaner tidak menghapusnya.',
    },
    {
      q: 'Aplikasi apa saja yang ditemukan?',
      a: 'Aplikasi di folder Aplikasi dan di folder Aplikasi milik pengguna, termasuk yang berada satu folder lebih dalam. Aplikasi milik Apple dilewati, dan MacDiskCleaner tidak bisa menghapus dirinya sendiri saat berjalan.',
    },
    {
      q: 'Bisakah saya mengatur ulang aplikasi tanpa menghapusnya?',
      a: 'Bisa. Hapus centang pada aplikasinya, biarkan sisanya tercentang, dan klik Remove Selected… (hapus yang dipilih). Aplikasi tetap ada dan mulai dari awal, seperti pertama kali dibuka.',
    },
    {
      q: 'Bagaimana jika saya menghapus sesuatu karena salah klik?',
      a: 'Semuanya masuk ke Tong Sampah dulu. Buka Tong Sampah di Finder, pilih itemnya, dan pilih Letakkan Kembali.',
    },
    {
      q: 'Apakah file sisa aman dihapus?',
      a: 'Untuk aplikasi yang sudah dihapus, ya: itu cache, preferensi, dan datanya. Jika mungkin akan memasang aplikasinya lagi dan ingin menyimpan pengaturannya, hapus centang folder Preferences dan Application Support sebelum menghapus.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'File di Mac yang tidak bisa dihapus' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Cara uninstall aplikasi di Mac' },
    { href: '/mac-cleaner', label: 'Aplikasi pembersih Mac' },
    { href: '/mac-optimizer', label: 'Optimalkan penyimpanan Mac' },
  ],
  ctaTitle: 'Hapus aplikasi sampai tuntas',
  ctaText: 'Unduh gratis dan lihat berapa ruang yang sebenarnya dipakai tiap aplikasi dan sisanya.',
}
