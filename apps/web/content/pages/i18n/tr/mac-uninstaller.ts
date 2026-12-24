import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Mac uygulama kaldırıcı: uygulamaları ve kalıntıları silin | MacDiskCleaner',
  metaDescription: 'Mac uygulamalarını tamamen kaldırın: MacDiskCleaner bir uygulamanın bıraktığı önbellek, tercih, kapsayıcı ve destek dosyalarını bulur ve birlikte siler.',
  keywords: [
    'mac uygulama kaldırıcı',
    'mac uygulama tamamen silme',
    'mac program kaldırma',
    'mac uygulama kalıntılarını silme',
    "mac'te uygulama tamamen nasıl silinir",
    'mac application support silme',
    'mac uygulama silme programı',
  ],
  breadcrumb: 'Mac Uygulama Kaldırıcı',
  h1: 'Mac uygulamalarını',
  h1Accent: 'bıraktıkları her şeyle birlikte kaldırın.',
  lead: "Bir uygulamayı Çöp Sepeti'ne sürüklediğinizde önbellekleri, tercihleri ve destek dosyaları Mac'inizde kalır. MacDiskCleaner bu kalıntıları bulur, her birini boyutuyla gösterir ve uygulamayla birlikte siler.",
  heroPoints: ['Kalan dosyaları bulur', 'Önce her dosyayı gösterir', 'Önce Çöp Sepeti', 'Apple Silicon ve Intel'],
  imageAlt: 'Bir uygulamayı sürümü, son açılma tarihi ve Application Support, Caches, Preferences ve Logs olarak gruplanmış kalıntılarıyla gösteren MacDiskCleaner uygulama kaldırıcısı',
  whatIsTitle: 'Mac uygulama kaldırıcı nedir?',
  whatIsText: "Bir uygulamayı, uygulama paketinin dışında oluşturduğu dosyalarla birlikte kaldırır: Application Support, Caches, Preferences, Containers, Group Containers ve Logs içindekiler. Çöp Sepeti'ne sürüklemek yalnızca uygulamayı kaldırır; bu yüzden kalıntılar zamanla gigabaytlara ulaşabilir.",
  featuresTitle: 'Dosya dosya temiz kaldırma',
  featuresLead: 'Kaldırmadan önce bir uygulamanın gerçekte ne kadar yer kapladığını görün.',
  features: [
    {
      title: 'Uygulamanın tam boyutu',
      text: 'Her uygulama toplam “uygulama + veri” boyutunu gösterir; gerçekte ne kadar kazanacağınızı bilirsiniz.',
    },
    {
      title: 'Kalıntı bulucu',
      text: 'Application Support, Caches, Preferences, Containers, Group Containers ve Logs içindeki dosyalar, uygulamanın adı ve paket tanımlayıcısıyla eşleştirilir.',
    },
    {
      title: 'Neyin gideceğini seçin',
      text: 'Kalıntılar türe göre, konum ve boyutlarıyla gruplanır. Saklamak istediğinizin işaretini kaldırın ya da uygulamayı sıfırlamak için yalnızca kalıntıları silin.',
    },
    {
      title: 'Kullanmadığınız uygulamaları bulun',
      text: '“Unused” (90 gündür açılmamış) veya “Large” (1 GB ya da üzeri) ile süzün, ada veya boyuta göre sıralayın ve her uygulamanın en son ne zaman açıldığını görün.',
    },
    {
      title: 'Önce Çöp Sepeti',
      text: "Uygulama ve dosyaları Çöp Sepeti'ne gider; boşaltana kadar yerine koyabilirsiniz.",
    },
    {
      title: 'Apple uygulamaları korunur',
      text: "Apple'ın yerleşik uygulamaları listelenmez, bu yüzden yanlışlıkla kaldırılamaz. Her dosya ayrıca uygulamanın geri kalanındaki güvenlik denetiminden geçer.",
    },
  ],
  stepsTitle: 'Bir uygulamayı üç adımda tamamen kaldırın',
  steps: [
    {
      title: 'Uygulamayı seçin',
      text: '“Uninstaller” (uygulama kaldırıcı) bölümünü açın ve bir uygulama seçin. Kaldırmaya değer olanları bulmak için “Unused”, “Large” veya arama alanını kullanın.',
    },
    {
      title: 'Kalıntıları inceleyin',
      text: 'Uygulamanın sürümünü, konumunu, son açılma tarihini ve türe göre gruplanmış tüm destek dosyalarını, önbelleklerini ve tercihlerini görün.',
    },
    {
      title: 'Kaldırın',
      text: "“Uninstall…” (kaldır) düğmesine tıklayın ve onaylayın. Uygulama ve seçtiğiniz dosyalar birlikte Çöp Sepeti'ne taşınır.",
    },
  ],
  compareTitle: 'MacDiskCleaner ve diğer kaldırma yolları',
  compareLead: 'En çok karşılaştırılan uygulamalar kaldırma işini nasıl yapıyor?',
  rows: [
    {
      label: 'Fiyat',
      values: [
        'Ücretsiz sürüm + bir kez $12.99’a Pro',
        'Abonelik (yılda yaklaşık $39.95’ten başlar)',
        'Ücretsiz',
        'Bir kez $9.99',
      ],
    },
    { label: 'Uygulama kaldırıcı (kalıntıları siler)', values: ['Pro', true, false, false] },
    { label: 'Silmeden önce her kalıntıyı gösterir', values: [true, true, false, false] },
    { label: 'Gereksiz dosya ve önbellek temizliği', values: [true, true, true, false] },
    { label: 'Yinelenen dosya bulucu', values: [true, true, false, false] },
    { label: 'Zararlı yazılım taraması', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: "Mac'te bir uygulamayı tamamen nasıl kaldırırım?",
      a: "Uygulamadan çıkın, onu Uygulamalar'dan Çöp Sepeti'ne sürükleyin, ardından ~/Library içindeki kalıntılarını silin: Application Support, Caches, Preferences, Containers, Group Containers ve Logs. MacDiskCleaner'ın kaldırıcısı bu dosyaları sizin için bulur ve uygulamayla birlikte tek adımda siler.",
    },
    {
      q: "Uygulamayı Çöp Sepeti'ne sürüklemek onu kaldırır mı?",
      a: "Uygulamayı kaldırır ama Arşiv klasörünüzde oluşturduğu dosyaları kaldırmaz. Önbellekler, tercihler ve destek dosyaları siz silene kadar Mac'inizde kalır.",
    },
    {
      q: 'Uygulama kaldırıcı ücretsiz mi?',
      a: "Uygulama kaldırıcı Pro'ya dahildir (bir kez $12.99). Ücretsiz sürümde pano yine de kaç uygulamanız olduğunu ve verileriyle birlikte ne kadar yer kapladıklarını gösterir.",
    },
    {
      q: "Apple'ın yerleşik uygulamalarını kaldırabilir miyim?",
      a: "Hayır. Safari gibi macOS'in parçası olan uygulamalar sistem tarafından korunur ve MacDiskCleaner onları kaldırmaz.",
    },
    {
      q: 'Kaldırıcı hangi uygulamaları bulur?',
      a: "Uygulamalar klasöründeki ve kişisel Uygulamalar klasörünüzdeki uygulamaları, bir klasör içeridekiler dahil. Apple'ın kendi uygulamaları atlanır; MacDiskCleaner çalışırken kendisini kaldıramaz.",
    },
    {
      q: 'Bir uygulamayı kaldırmadan sıfırlayabilir miyim?',
      a: 'Evet. Uygulamanın kendi işaretini kaldırın, kalıntıları seçili bırakın ve “Remove Selected…” (seçilenleri sil) düğmesine tıklayın. Uygulama yüklü kalır ve ilk kez açılıyormuş gibi baştan başlar.',
    },
    {
      q: 'Yanlışlıkla bir şey silersem ne olur?',
      a: "Her şey önce Çöp Sepeti'ne gider. Finder'da Çöp Sepeti'ni açın, öğeleri seçin ve Yerine Koy'u seçin.",
    },
    {
      q: 'Kalıntı dosyaları silmek güvenli mi?',
      a: 'Kaldırdığınız bir uygulama için evet; bunlar onun önbellekleri, ayarları ve verileridir. Uygulamayı yeniden yükleme ihtimaliniz varsa ve ayarlarınızı korumak istiyorsanız kaldırmadan önce Preferences ve Application Support klasörlerinin işaretini kaldırın.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: "Mac'te silinmeyen dosyalar" },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: "Mac'te uygulamalar nasıl kaldırılır?" },
    { href: '/mac-cleaner', label: 'Mac temizleme uygulaması' },
    { href: '/mac-optimizer', label: 'Mac saklama alanı optimizasyonu' },
  ],
  ctaTitle: 'Uygulamaları eksiksiz kaldırın',
  ctaText: 'Ücretsiz indirin ve her uygulamanın kalıntılarıyla birlikte gerçekte ne kadar yer kapladığını görün.',
}
