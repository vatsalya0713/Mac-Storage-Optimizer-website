import type { SecurityCopy } from '@/content/pages/security'

export const securityCopy: SecurityCopy = {
  metaTitle: 'MacDiskCleaner güvenli mi? Dosyalarınızı ve gizliliğinizi nasıl korur?',
  metaDescription: "MacDiskCleaner her şeyi Çöp Sepeti'ne taşır, korunan sistem yollarını engeller, hiçbir şey yüklemeden yerel olarak tarar ve her sürüm için sağlama toplamı yayımlar.",
  breadcrumb: 'Güvenlik ve gizlilik',
  h1: 'Güveninizi',
  h1Accent: 'hak etmek için.',
  lead: 'Bir temizleyici ancak dosyalarınızı ona emanet edebiliyorsanız işe yarar. MacDiskCleaner onları işte böyle korur.',
  promises: [
    {
      title: "Her şey önce Çöp Sepeti'ne gider",
      text: "Hiçbir dosya doğrudan silinmez. Temizlik macOS Çöp Sepeti'ni kullanır; kaldırdığınız her şey, siz boşaltana kadar yerine konabilir.",
    },
    {
      title: 'Korunan yollara dokunulmaz',
      text: 'Sistem klasörleri, Anahtar Zincirleriniz, Tercihler ve gizlilik veritabanları sabit bir engel listesindedir. Hangi ekrandan tıklarsanız tıklayın, her silme hemen öncesinde bu listeyle karşılaştırılır.',
    },
    {
      title: 'Her silmeyi siz onaylarsınız',
      text: 'Siz görmeden hiçbir şey silinmez. Son kullanılan projeler, Xcode arşivleri ve benzeri öğeler “Review first” (önce inceleyin) olarak işaretlenir ve seçilmeden bırakılır.',
    },
    {
      title: "Tarama Mac'inizde kalır",
      text: 'Dosya adları, yolları ve içerikleri yerel olarak incelenir, asla yüklenmez. Ağ yalnızca lisans etkinleştirme, ödeme, güncelleme denetimi ve ücretsiz planda temizlenen toplam alan (dosya ayrıntısı içermeyen bir sayı) için kullanılır.',
    },
    {
      title: 'Nelerin taranacağını siz seçersiniz',
      text: "Tüm ana klasörü ya da yalnızca istediğiniz klasörleri seçin. Sonuçlar yalnızca Mac'inizde saklanır ve istediğiniz zaman silinebilir.",
    },
    {
      title: 'Doğrulanmış güncellemeler',
      text: 'Her sürüm bir SHA-256 sağlama toplamı yayımlar. Yerleşik güncelleyici, eşleşmeyen bir indirmeyi yüklemeyi reddeder.',
    },
  ],
  sizeTitle: 'İndirme neden yalnızca {size} MB?',
  sizeText: "Çünkü gerçekten yerel bir uygulama. MacDiskCleaner, Apple'ın macOS için kendi dilleri olan Swift ve SwiftUI ile yazılmıştır ve yerleşik dosya ve Çöp Sepeti API'lerini doğrudan kullanır. İçinde gömülü bir tarayıcı motoru veya çalışma ortamı yoktur; işine odaklı, yerel bir Mac aracı tam da bu kadar küçük olmalıdır.",
  verifyTitle: 'İndirmenizi doğrulayın',
  verifyText: 'Sürüm {version}. Aşağıdaki Terminal komutuyla bu sağlama toplamını dosyanızla karşılaştırın.',
  notarizedNote: "MacDiskCleaner doğrudan bu web sitesinden dağıtılır, Apple Developer ID ile imzalanır ve Apple tarafından onaylanır: her sürüm yayımlanmadan önce Apple'ın onay hizmetince denetlenir, böylece macOS onu kimliği belirli bir geliştiriciden gelen uygulama olarak tanır. Güncellemeler uygulama içinden yüklenir ve her indirme SHA-256 sağlama toplamıyla karşılaştırılır.",
  faq: [
    {
      q: 'MacDiskCleaner sistem dosyalarını silebilir mi?',
      a: 'Hayır. Sistem klasörleri, Anahtar Zincirleri, Tercihler ve gizlilik veritabanları her silmeden hemen önce denetlenen bir engel listesindedir; yanlışlıkla bile silinemez.',
    },
    {
      q: 'Temizliği geri alabilir miyim?',
      a: "Evet. Her şey Çöp Sepeti'ne taşınır; boşaltana kadar Çöp Sepeti'ni açıp Yerine Koy'u kullanabilirsiniz.",
    },
    {
      q: 'Tam Disk Erişimi gerekiyor mu?',
      a: "İsteğe bağlıdır. İzin vermezseniz taramalar macOS'in koruduğu klasörleri (Mail ve Safari verileri gibi) atlar; verirseniz onları da görür. İzni istediğiniz zaman Sistem Ayarları → Gizlilik ve Güvenlik → Tam Disk Erişimi bölümünden verebilir veya geri alabilirsiniz.",
    },
    {
      q: "Mac'imden hangi veriler çıkar?",
      a: 'Yalnızca etkinleştirme sırasında lisans anahtarınız ve karma işlevinden geçirilmiş bir donanım kimliği, ücretsiz planda temizlenen toplam alan (tek bir sayı), satın alırken ödeme sayfası ve güncellemeler için sürüm denetimi. Dosya adları, yolları veya içerikleri asla gönderilmez.',
    },
  ],
}
