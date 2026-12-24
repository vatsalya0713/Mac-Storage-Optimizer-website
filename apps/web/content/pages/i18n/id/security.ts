import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'Apakah MacDiskCleaner aman? Cara file dan privasi Anda dilindungi',
  metaDescription: 'MacDiskCleaner memindahkan semuanya ke Tong Sampah, memblokir jalur sistem, memindai tanpa mengunggah, dan mempublikasikan checksum setiap versi.',
  breadcrumb: 'Keamanan dan privasi',
  h1: 'Dirancang agar',
  h1Accent: 'aman dan bisa dipercaya.',
  lead: 'Pembersih hanya berguna jika Anda bisa memercayakan file kepadanya. Inilah cara MacDiskCleaner melindunginya.',
  promises: [
    {
      title: 'Semuanya masuk ke Tong Sampah dulu',
      text: 'Tidak ada file yang langsung dihapus. Pembersihan memakai Tong Sampah macOS, jadi semua yang dihapus bisa dikembalikan sampai Anda mengosongkannya.',
    },
    {
      title: 'Jalur yang dilindungi terlarang',
      text: 'Folder sistem, rantai kunci, preferensi, dan basis data privasi ada di daftar blokir tetap. Setiap penghapusan dicek dengannya tepat sebelum terjadi, dari layar mana pun Anda mengeklik.',
    },
    {
      title: 'Anda menyetujui setiap penghapusan',
      text: 'Tidak ada yang dihapus tanpa Anda lihat. Proyek yang baru dipakai, arsip Xcode, dan sejenisnya ditandai “Review first” (tinjau dulu) dan dibiarkan tidak tercentang.',
    },
    {
      title: 'Pemindaian tetap di Mac Anda',
      text: 'Nama file, jalur, dan isinya dianalisis di perangkat dan tidak pernah diunggah. Koneksi jaringan hanya untuk aktivasi lisensi, pembayaran, pemeriksaan pembaruan, dan, di paket gratis, total ruang yang dibersihkan (satu angka, tanpa rincian file).',
    },
    {
      title: 'Anda memilih yang dipindai',
      text: 'Pilih seluruh folder rumah atau hanya folder yang Anda mau. Hasilnya disimpan hanya di Mac dan bisa dihapus kapan saja.',
    },
    {
      title: 'Pembaruan terverifikasi',
      text: 'Setiap versi mempublikasikan checksum SHA-256. Pembaru bawaan menolak memasang unduhan yang tidak cocok.',
    },
  ],
  sizeTitle: 'Mengapa unduhannya hanya {size} MB?',
  sizeText: 'Karena ini aplikasi Mac asli. MacDiskCleaner ditulis dengan Swift dan SwiftUI, bahasa milik Apple untuk macOS, dan langsung memakai fungsi file serta Tong Sampah dari sistem. Tidak ada mesin browser tertanam dan tidak ada runtime titipan, jadi unduhan kecil memang sewajarnya untuk alat Mac yang fokus.',
  verifyTitle: 'Verifikasi unduhan Anda',
  verifyText: 'Versi {version}. Bandingkan checksum ini dengan file Anda memakai perintah Terminal di bawah.',
  notarizedNote: 'MacDiskCleaner didistribusikan langsung dari situs ini, ditandatangani dengan Apple Developer ID dan dinotarisasi oleh Apple. Setiap versi diperiksa layanan notarisasi Apple sebelum terbit, jadi macOS mengenalinya sebagai aplikasi dari pengembang yang teridentifikasi. Pembaruan dipasang dari dalam aplikasi dan setiap unduhan dicocokkan dengan checksum SHA-256-nya.',
  faq: [
    {
      q: 'Bisakah MacDiskCleaner menghapus file sistem?',
      a: 'Tidak. Folder sistem, rantai kunci, preferensi, dan basis data privasi ada di daftar blokir yang diperiksa tepat sebelum setiap penghapusan, jadi tidak pernah bisa dihapus, bahkan karena salah klik.',
    },
    {
      q: 'Bisakah pembersihan diurungkan?',
      a: 'Bisa. Semuanya dipindahkan ke Tong Sampah, jadi Anda bisa membukanya dan memakai Letakkan Kembali sampai dikosongkan.',
    },
    {
      q: 'Apakah perlu Akses Disk Penuh?',
      a: 'Opsional. Tanpa izin itu, pemindaian melewati folder yang dilindungi macOS (misalnya data Mail dan Safari). Dengan izin itu, folder tersebut ikut terlihat. Anda bisa memberi atau mencabut akses kapan saja di Pengaturan Sistem → Privasi & Keamanan → Akses Disk Penuh.',
    },
    {
      q: 'Data apa yang keluar dari Mac saya?',
      a: 'Hanya kunci lisensi dan ID perangkat keras yang di-hash saat aktivasi, total ruang yang dibersihkan di paket gratis (satu angka), halaman pembayaran saat Anda membeli, dan pemeriksaan versi untuk pembaruan. Nama file, jalur, atau isinya tidak pernah dikirim.',
    },
  ],
}
