import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'Bantuan MacDiskCleaner: pemasangan, pembersihan, dan lisensi',
  metaDescription: 'Cara menyiapkan MacDiskCleaner, membersihkan dengan aman, memakai Auto-Clean, peringatan dan widget, mengaktifkan atau memindahkan Pro, dan mendapat bantuan.',
  breadcrumb: 'Bantuan',
  h1: 'MacDiskCleaner',
  h1Accent: 'Pusat bantuan',
  lead: 'Jawaban cepat tentang cara memulai, membersihkan dengan aman, Auto-Clean, lisensi Pro, dan mengatasi masalah umum.',
  topicsTitle: 'Jelajahi menurut topik',
  topics: [
    {
      id: 'start',
      title: 'Memulai',
      summary: 'Pemasangan, pemindaian pertama, dan Akses Disk Penuh.',
      items: [
        {
          q: 'Bagaimana cara memasang MacDiskCleaner?',
          a: 'Unduh dari macdiskcleaner.com, buka file yang diunduh, dan seret MacDiskCleaner ke folder Aplikasi. Buka dari sana. Jika macOS bertanya apakah Anda ingin membuka aplikasi yang diunduh dari internet, klik Buka.',
        },
        {
          q: 'Bagaimana cara menjalankan pemindaian pertama?',
          a: 'Klik Scan (pindai) di dasbor dan pilih yang ingin dicari. Memindai itu gratis dan tanpa batas, dan tidak ada yang dihapus sebelum Anda memilih untuk membersihkan.',
        },
        {
          q: 'Haruskah saya memberi Akses Disk Penuh?',
          a: 'Opsional. Tanpa izin itu macOS menyembunyikan beberapa folder (Mail, Pesan, Safari, dan sebagian data aplikasi), jadi hasilnya kurang lengkap. Buka Pengaturan Sistem → Privasi & Keamanan → Akses Disk Penuh, nyalakan MacDiskCleaner, lalu tutup dan buka lagi aplikasinya.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Membersihkan dengan aman',
      summary: 'Apa yang dihapus dan cara mengurungkannya.',
      items: [
        {
          q: 'Ke mana file yang dihapus?',
          a: 'Semua yang dihapus MacDiskCleaner masuk ke Tong Sampah dulu. Buka Recently Deleted (Baru Dihapus) di bar samping untuk melihat yang dihapus dan mengembalikannya, selama Tong Sampah belum dikosongkan.',
        },
        {
          q: 'Bagaimana cara mengosongkan Tong Sampah?',
          a: 'Buka Trash (Tong Sampah) di bar samping untuk melihat jumlah dan isinya. Lalu klik Empty Trash (Kosongkan Tong Sampah) dan konfirmasi. File terhapus permanen, jadi periksa Recently Deleted dulu jika mungkin ada yang ingin dikembalikan.',
        },
        {
          q: 'Bisakah saya mencegah MacDiskCleaner menyentuh suatu folder?',
          a: 'Bisa. Di Settings (Pengaturan), tambahkan folder itu di bagian “Never touch these folders” (jangan pernah sentuh folder ini). Folder itu tidak muncul di hasil dan tidak bisa dihapus oleh aplikasi.',
        },
        {
          q: 'Apakah aman membersihkan cache?',
          a: 'Ya. Aplikasi membuat ulang cache saat dibutuhkan. MacDiskCleaner tidak pernah menyentuh folder sistem macOS, dan paling-paling pembukaan pertama sebuah aplikasi setelah dibersihkan sedikit lebih lambat.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, peringatan, dan bar menu',
      summary: 'Pembersihan otomatis, notifikasi, dan widget.',
      items: [
        {
          q: 'Bagaimana cara kerja Auto-Clean?',
          a: 'Nyalakan di Settings → Auto-Clean (Pengaturan → Pembersihan otomatis) dan pilih setiap 7 hari atau setiap bulan. Fitur ini memindahkan cache aplikasi, log, dan file sementara lama di folder rumah ke Tong Sampah. Aplikasi yang terbuka dan apa pun yang berubah dalam sehari terakhir dilewati, dan dokumen, foto, atau cadangan tidak pernah disentuh. Di paket gratis, jatah gratis Anda yang dipakai. Pro tidak punya batas.',
        },
        {
          q: 'Apa itu peringatan pintar?',
          a: 'Notifikasi singkat saat disk mulai hampir penuh, memori menipis, satu aplikasi membebani CPU selama beberapa menit, atau Mac panas. Matikan semuanya atau satu jenis saja di Settings → Alerts & Menu Bar (Pengaturan → Peringatan dan Bar Menu).',
        },
        {
          q: 'Apa isi widget bar menu dan bagaimana menyembunyikannya?',
          a: 'Klik ikonnya untuk melihat disk, CPU, memori, baterai, jaringan, dan tiga aplikasi teratas, plus tombol Clean (bersihkan) dan Scan (pindai). Di Settings → Menu bar (Pengaturan → Bar menu), pilih yang tampil di samping ikon (ruang kosong, CPU, memori, baterai, atau ikon saja) atau matikan widgetnya. Menutup aplikasi berat dari panel adalah fitur Pro.',
        },
        {
          q: 'Apa itu AI Data (data AI)?',
          a: 'Bagian ini menemukan model AI, dataset, dan cache yang diunduh aplikasi seperti Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan, dan DiffusionBee, sering kali puluhan gigabyte. Tiap kartu menjelaskan cara model itu kembali, aplikasi yang terbuka dilewati, dan semuanya masuk ke Tong Sampah dulu. Model milik Apple ditampilkan tetapi hanya bisa dihapus oleh macOS.',
        },
        {
          q: 'Apa beda monitor di Gratis dan Pro?',
          a: 'Semua orang mendapat CPU, memori, disk, jaringan, dan baterai secara langsung dengan riwayat semenit terakhir dan tiga aplikasi teratas. Pro menambahkan riwayat 5 dan 15 menit, semua aplikasi yang terbuka, pengurutan menurut memori atau disk, dan kemampuan menutup aplikasi berat.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro dan lisensi',
      summary: 'Membeli, mengaktifkan, dan memindahkan lisensi.',
      items: [
        {
          q: 'Apa isi paket gratis?',
          a: 'Pemindaian seluruh Mac, semua layar hasil, Auto-Clean, peringatan pintar, widget bar menu, dan monitor langsung, plus pembersihan hingga total 2 GB. Pro seharga $12.99 sekali bayar, menghilangkan batas itu dan menambahkan penghapus aplikasi, pembersih privasi, item masuk, monitor lengkap, dan pemindaian terjadwal.',
        },
        {
          q: 'Saya sudah membayar. Bagaimana membuka Pro?',
          a: 'Jika membeli dari dalam aplikasi, Pro terbuka sendiri dalam beberapa detik. Kunci lisensi juga dikirim lewat email: klik ikon kunci di bar samping (atau Settings → License → Enter Key, yaitu Pengaturan → Lisensi → Masukkan kunci) dan tempel kuncinya.',
        },
        {
          q: 'Bagaimana cara memindahkan lisensi ke Mac baru?',
          a: 'Di Mac lama, buka Settings → License → Manage… (Pengaturan → Lisensi → Kelola) dan pilih Deactivate on This Mac (nonaktifkan di Mac ini). Lalu masukkan kunci yang sama di Mac baru. Jika Mac lama sudah tidak ada, kirim email ke dukungan dan kami akan membebaskan kuncinya.',
        },
        {
          q: 'Bisakah saya mendapat refund?',
          a: 'Bisa, dalam 30 hari sejak pembelian. Kirim pesan lewat halaman kontak (macdiskcleaner.com/contact) dari email yang dipakai saat membeli.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Pemecahan masalah',
      summary: 'Masalah umum dan solusi cepatnya.',
      items: [
        {
          q: 'Jendela pembayaran tidak terbuka.',
          a: 'Pastikan Anda memakai versi terbaru (MacDiskCleaner → Check for Updates…, yaitu “Periksa pembaruan”). Di jendela pembayaran, Anda juga bisa mengeklik Open in Browser (buka di browser). Setelah membayar, Pro terbuka otomatis, atau masukkan kunci dari email.',
        },
        {
          q: 'Sebuah folder tampak kosong atau hasilnya sedikit.',
          a: 'Kemungkinan macOS menyembunyikan folder yang dilindungi. Berikan Akses Disk Penuh (lihat Memulai) dan pindai lagi.',
        },
        {
          q: 'Bagaimana cara memperbarui aplikasi?',
          a: 'Pilih MacDiskCleaner → Check for Updates… (Periksa pembaruan) di bar menu, atau nyalakan pemeriksaan otomatis di Settings → Updates (Pengaturan → Pembaruan).',
        },
        {
          q: 'Pembaruan saya berhenti di “Installing”. Apa yang bisa saya lakukan?',
          a: 'Ini bisa terjadi di versi 1.2.0 sampai 1.2.2. Tekan Option-Command-Esc, pilih MacDiskCleaner, lalu klik Tutup Paksa. Setelah itu pembaruan selesai dengan sendirinya.',
        },
        {
          q: 'Bagaimana cara menghapus MacDiskCleaner?',
          a: 'Tutup aplikasi dan seret dari Aplikasi ke Tong Sampah. Pengaturan dan riwayat pemindaian ada di ~/Library/Application Support/MacStorageOptimizer jika ingin dihapus juga.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privasi',
      summary: 'Yang tetap berada di Mac Anda.',
      items: [
        {
          q: 'Apakah MacDiskCleaner mengunggah file saya?',
          a: 'Tidak. Pemindaian dan pemeriksaan duplikat berlangsung di Mac Anda. Nama file, jalur, dan isinya tidak pernah dikirim ke mana pun.',
        },
        {
          q: 'Apa yang dikirim hitungan pemakaian anonim?',
          a: 'Sekali sehari: ID pemasangan acak, versi aplikasi dan macOS, bahasa aplikasi, serta apakah Anda memakai Gratis atau Pro. Matikan di Settings → Privacy → “Share anonymous usage count” (Pengaturan → Privasi → Bagikan hitungan pemakaian anonim).',
        },
      ],
    },
  ],
  contactTitle: 'Butuh bantuan lagi?',
  contactText: 'Tulis kepada kami dan manusia sungguhan akan membalas, biasanya dalam satu hari kerja.',
  contactButton: 'Hubungi dukungan',
  guidesLink: 'Baca panduan penyimpanan',
}
