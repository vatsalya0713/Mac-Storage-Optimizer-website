import type { HelpCopy } from '@/content/pages/help'

export const helpCopy: HelpCopy = {
  metaTitle: 'MacDiskCleaner Yardım — Kurulum, temizlik, Auto-Clean, lisans ve destek',
  metaDescription: 'MacDiskCleaner’ı kurma, güvenle temizleme, Auto-Clean, akıllı uyarılar ve menü çubuğu araç takımını kullanma, Pro lisansını etkinleştirme veya taşıma ve destek alma.',
  breadcrumb: 'Yardım',
  h1: 'MacDiskCleaner',
  h1Accent: 'Yardım merkezi',
  lead: 'Başlangıç, güvenli temizlik, Auto-Clean, Pro lisansınız ve yaygın sorunların çözümü için hızlı yanıtlar.',
  topicsTitle: 'Konuya göre göz atın',
  topics: [
    {
      id: 'start',
      title: 'Başlangıç',
      summary: 'Kurulum, ilk tarama ve Tam Disk Erişimi.',
      items: [
        {
          q: 'MacDiskCleaner nasıl yüklenir?',
          a: 'macdiskcleaner.com adresinden indirin, dosyayı açın ve MacDiskCleaner’ı Uygulamalar klasörünüze sürükleyin. Uygulamalar’dan açın; macOS internetten indirilen uygulamanın açılıp açılmayacağını sorarsa Aç’ı tıklayın.',
        },
        {
          q: 'İlk taramayı nasıl yaparım?',
          a: 'Dashboard’da (Pano) “Scan” (tara) düğmesini tıklayın ve neyin aranacağını seçin. Tarama ücretsiz ve sınırsızdır; siz temizlemeyi seçene kadar hiçbir şey kaldırılmaz.',
        },
        {
          q: 'Tam Disk Erişimi’ne izin vermem gerekiyor mu?',
          a: 'İsteğe bağlıdır. İzin olmadan macOS bazı klasörleri (Mail, Mesajlar, Safari ve bazı uygulama verileri) gizler, sonuçlar daha eksik olur. İzin vermek için Sistem Ayarları → Gizlilik ve Güvenlik → Tam Disk Erişimi’ni açın, MacDiskCleaner’ı etkinleştirin, ardından uygulamadan çıkıp yeniden açın.',
        },
      ],
    },
    {
      id: 'cleaning',
      title: 'Güvenle temizleme',
      summary: 'Nelerin kaldırıldığı ve nasıl geri alınacağı.',
      items: [
        {
          q: 'Kaldırılan dosyalar nereye gider?',
          a: 'MacDiskCleaner’ın kaldırdığı her şey önce Çöp Sepeti’ne gider. Kaldırılanları görmek ve geri koymak için kenar çubuğunda “Recently Deleted” (son silinenler) bölümünü açın; bunun için Çöp Sepeti’nin boşaltılmamış olması gerekir.',
        },
        {
          q: 'Çöp Sepeti’ni nasıl boşaltırım?',
          a: 'Ne kadar yer kapladığını ve içindekileri görmek için kenar çubuğunda “Trash” (Çöp Sepeti) bölümünü açın, sonra “Empty Trash” (Çöp Sepeti’ni boşalt) düğmesini tıklayıp onaylayın. Boşaltma dosyaları kalıcı olarak siler; geri isteyebileceğiniz bir şey varsa önce “Recently Deleted”a bakın.',
        },
        {
          q: 'MacDiskCleaner’ın bir klasöre dokunmasını engelleyebilir miyim?',
          a: 'Evet. Settings (Ayarlar) içinde klasörü “Never touch these folders” (bu klasörlere asla dokunma) bölümüne ekleyin. Sonuçlarda yer almaz ve uygulama onu asla kaldıramaz.',
        },
        {
          q: 'Önbellekleri temizlemek güvenli mi?',
          a: 'Evet. Uygulamalar gerektiğinde önbelleklerini yeniden oluşturur. MacDiskCleaner macOS sistem klasörlerine asla dokunmaz; temizlikten sonra bir uygulamanın ilk açılışı biraz yavaş olabilir, o kadar.',
        },
      ],
    },
    {
      id: 'auto',
      title: 'Auto-Clean, uyarılar ve menü çubuğu',
      summary: 'Otomatik temizlik, bildirimler ve araç takımı.',
      items: [
        {
          q: 'Auto-Clean nasıl çalışır?',
          a: 'Settings → Auto-Clean (Ayarlar → Otomatik temizlik) bölümünden açın ve 7 günde bir veya her ay seçeneğini belirleyin. Ana klasörünüzdeki uygulama önbelleklerini, günlükleri ve eski geçici dosyaları Çöp Sepeti’ne taşır. Açık uygulamaları ve son bir günde değişen her şeyi atlar; belgelere, fotoğraflara veya yedeklere asla dokunmaz. Ücretsiz planda ücretsiz temizlik hakkınızı kullanır, Pro’da sınır yoktur.',
        },
        {
          q: 'Akıllı uyarılar nedir?',
          a: 'Başlangıç diskiniz neredeyse dolduğunda, bellek azaldığında, bir uygulama işlemciyi dakikalarca meşgul ettiğinde veya Mac’iniz ısındığında gelen kısa bildirimlerdir. Tümünü ya da yalnızca bir türünü Settings → Alerts & Menu Bar (Ayarlar → Uyarılar ve Menü Çubuğu) bölümünden kapatabilirsiniz.',
        },
        {
          q: 'Menü çubuğu araç takımı ne gösterir, nasıl gizlenir?',
          a: 'Disk, işlemci, bellek, pil, ağ ve en çok kaynak kullanan üç uygulamayı, ayrıca “Clean” (temizle) düğmesini ve tek tıkla “Scan” (tara) seçeneğini görmek için simgeyi tıklayın. Settings → Menu bar (Ayarlar → Menü çubuğu) bölümünde simgenin yanında ne görüneceğini (boş alan, işlemci, bellek, pil veya yalnızca simge) seçin ya da araç takımını kapatın. Panelden ağır uygulamaları kapatmak Pro’ya dahildir.',
        },
        {
          q: 'AI Data (yapay zekâ verileri) nedir?',
          a: 'Hugging Face, Ollama, LM Studio, Whisper, GPT4All, Jan ve DiffusionBee gibi uygulamaların indirdiği yapay zekâ modellerini, veri kümelerini ve önbellekleri bulur; bunlar çoğu zaman onlarca gigabayttır. Her kart modellerin nasıl geri geleceğini söyler, açık uygulamalar atlanır ve her şey önce Çöp Sepeti’ne gider. Apple’ın kendi modelleri gösterilir ama onları yalnızca macOS kaldırabilir.',
        },
        {
          q: 'Ücretsiz monitör ile Pro monitör arasındaki fark nedir?',
          a: 'Herkes işlemci, bellek, disk, ağ ve pil değerlerini canlı olarak, son bir dakikalık geçmiş ve ilk üç uygulamayla birlikte görür. Pro; 5 ve 15 dakikalık geçmişi, açık olan tüm uygulamaları, belleğe veya diske göre sıralamayı ve ağır uygulamaları kapatmayı ekler.',
        },
      ],
    },
    {
      id: 'pro',
      title: 'Pro ve lisanslar',
      summary: 'Lisansınızı satın alma, etkinleştirme ve taşıma.',
      items: [
        {
          q: 'Ücretsiz plan neleri içerir?',
          a: 'Tüm Mac’inizi tarama, tüm sonuç ekranları, Auto-Clean, akıllı uyarılar, menü çubuğu araç takımı, canlı monitör ve toplam 2 GB’a kadar temizlik. Pro bir kez $12.99’dır; sınırı kaldırır ve uygulama kaldırıcıyı, gizlilik temizleyiciyi, başlangıç yöneticisini, tam monitörü ve zamanlanmış taramaları ekler.',
        },
        {
          q: 'Ödeme yaptım. Pro’yu nasıl açarım?',
          a: 'Uygulama içinden satın aldıysanız Pro birkaç saniye içinde kendiliğinden açılır. Lisans anahtarınız e-postayla da gelir: kenar çubuğundaki anahtar simgesini (veya Settings → License → Enter Key, yani Ayarlar → Lisans → Anahtar gir) tıklayıp yapıştırın.',
        },
        {
          q: 'Lisansımı yeni bir Mac’e nasıl taşırım?',
          a: 'Eski Mac’te Settings → License → Manage… (Ayarlar → Lisans → Yönet) bölümünü açıp “Deactivate on This Mac” (bu Mac’te devre dışı bırak) seçeneğini seçin. Sonra aynı anahtarı yeni Mac’e girin. Eski Mac artık yoksa desteğe e-posta gönderin, anahtarı serbest bırakalım.',
        },
        {
          q: 'İade alabilir miyim?',
          a: 'Evet, satın alma tarihinden sonraki 30 gün içinde. Satın alırken kullandığınız e-posta adresiyle İletişim sayfasından (macdiskcleaner.com/contact) bize yazın.',
        },
      ],
    },
    {
      id: 'trouble',
      title: 'Sorun giderme',
      summary: 'Yaygın sorunlar ve hızlı çözümler.',
      items: [
        {
          q: 'Ödeme penceresi açılmadı.',
          a: 'En son sürümü kullandığınızdan emin olun (MacDiskCleaner → Check for Updates…, yani Güncellemeleri denetle). Ödeme penceresinde “Open in Browser” (tarayıcıda aç) düğmesini de tıklayabilirsiniz. Ödemeden sonra Pro otomatik açılır ya da e-postanızdaki anahtarı girebilirsiniz.',
        },
        {
          q: 'Bir klasör boş görünüyor veya sonuçlar az.',
          a: 'macOS büyük olasılıkla korunan klasörleri gizliyor. Tam Disk Erişimi’ne izin verin (Başlangıç bölümüne bakın) ve yeniden tarayın.',
        },
        {
          q: 'Uygulamayı nasıl güncellerim?',
          a: 'Menü çubuğunda MacDiskCleaner → Check for Updates… (Güncellemeleri denetle) seçeneğini seçin veya Settings → Updates (Ayarlar → Güncellemeler) bölümünde otomatik denetimi açın.',
        },
        {
          q: 'Güncellemem “Installing” aşamasında kalıyor. Ne yapabilirim?',
          a: 'Bu durum 1.2.0 ile 1.2.2 arasındaki sürümlerde görülebilir. Option-Command-Esc tuşlarına basın, MacDiskCleaner’ı seçin ve Çıkmaya Zorla’yı tıklayın. Güncelleme ardından kendiliğinden tamamlanır.',
        },
        {
          q: 'MacDiskCleaner nasıl kaldırılır?',
          a: 'Uygulamadan çıkın ve Uygulamalar’dan Çöp Sepeti’ne sürükleyin. Ayarları ve tarama geçmişini de kaldırmak isterseniz ~/Library/Application Support/MacStorageOptimizer içindedir.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Gizlilik',
      summary: 'Mac’inizde kalanlar.',
      items: [
        {
          q: 'MacDiskCleaner dosyalarımı yükler mi?',
          a: 'Hayır. Tarama ve yinelenen dosya denetimi Mac’inizde yapılır. Dosya adları, yolları ve içerikleri hiçbir yere gönderilmez.',
        },
        {
          q: 'Anonim kullanım sayısı ne gönderir?',
          a: 'Günde bir kez: anonim bir yükleme kimliği, uygulama ve macOS sürümü, uygulama dili ve Ücretsiz mi Pro mu kullandığınız. Settings → Privacy → “Share anonymous usage count” (anonim kullanım sayısını paylaş) bölümünden kapatın.',
        },
      ],
    },
  ],
  contactTitle: 'Hâlâ yardıma mı ihtiyacınız var?',
  contactText: 'Bize yazın; genellikle bir iş günü içinde gerçek bir kişi yanıtlar.',
  contactButton: 'Desteğe ulaş',
  guidesLink: 'Depolama rehberlerini okuyun',
}
