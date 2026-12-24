// Draws the blog infographics as small SVG files, one per language, into
// public/infographics. Text is wrapped here because SVG does not wrap it.
// Large type on a 640-wide canvas keeps it readable on a phone.
//
//   node scripts/infographics.mjs
//
// It also writes each drawing's real height into the <Figure> tags that use
// it, so the page reserves the right space and doesn't jump while loading.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'public', 'infographics')
const BLOG = path.join(ROOT, 'content', 'blog')
const W = 640
const M = 28
const PAD = 24

const GREEN = { fill: '#F2FBF4', line: '#B9E8C5', ink: '#1F8A3B' }
const AMBER = { fill: '#FFF7E8', line: '#FFDDA1', ink: '#A15C00' }
const RED = { fill: '#FFF1F0', line: '#FFC4C0', ink: '#C9281E' }
const BLUE = { fill: '#F5F9FF', line: '#BFDCFF', ink: '#0062CC' }

// [colour, badge] for each card; the text comes from COPY in the same order.
const LAYOUT = {
  'duplicate-check': [[RED, '1'], [AMBER, '2'], [GREEN, '3']],
  'duplicate-where': [[GREEN, '✓'], [AMBER, '!'], [BLUE, 'i'], [RED, '✕']],
  'large-files-where': [[BLUE, '1'], [BLUE, '2'], [BLUE, '3'], [BLUE, '4'], [BLUE, '5']],
  'large-files-safe': [[GREEN, '✓'], [AMBER, '!'], [RED, '✕']],
}

const COPY = {
  en: {
    'duplicate-check': ['Is it really a duplicate?', [
      ['Same name?', 'Proves nothing. Two different files can share a name.'],
      ['Same size in bytes?', 'A good clue. Now compare the contents.'],
      ['Same checksum?', 'Proof. The contents match, so you can keep one and remove the other.'],
    ]],
    'duplicate-where': ['Where can you delete duplicates?', [
      ['Downloads, Desktop, Documents', 'Yes, once the contents match.'],
      ['iCloud Drive, Dropbox, projects', 'With care. Deleting syncs to other devices and can break a project.'],
      ['Photos and Music libraries', 'Only inside the Photos or Music app.'],
      ['System, Library, inside apps', 'Never. macOS and your apps need these files.'],
    ]],
    'large-files-where': ['Where large files hide on a Mac', [
      ['Downloads', 'Installers, zip archives, old videos'],
      ['Movies', 'Screen recordings, exports, video libraries'],
      ['iPhone backups', 'Library → Application Support → MobileSync'],
      ['Virtual machines and Docker', 'One disk image can be tens of GB'],
      ['Developer files', 'Library → Developer: simulators, builds'],
    ]],
    'large-files-safe': ['Can this large file go?', [
      ['Delete', 'Old installers, zip archives you unpacked, videos you watched, extra copies'],
      ['Check first', 'Your own videos, iPhone backups, virtual machines. Move them to an external drive if you need them.'],
      ['Keep', 'System files, anything inside an app, photo and video libraries'],
    ]],
  },
  de: {
    'duplicate-check': ['Ist das wirklich ein Duplikat?', [
      ['Gleicher Name?', 'Beweist nichts. Auch verschiedene Dateien können gleich heißen.'],
      ['Gleiche Größe in Bytes?', 'Ein guter Hinweis. Vergleiche jetzt den Inhalt.'],
      ['Gleiche Prüfsumme?', 'Der Beweis. Der Inhalt ist gleich: Eine Datei bleibt, die andere kann weg.'],
    ]],
    'duplicate-where': ['Wo darfst du Duplikate löschen?', [
      ['Downloads, Schreibtisch, Dokumente', 'Ja, wenn der Inhalt übereinstimmt.'],
      ['iCloud Drive, Dropbox, Projekte', 'Mit Vorsicht. Das Löschen gilt für alle Geräte und kann Projekte beschädigen.'],
      ['Foto- und Musikmediathek', 'Nur in der App Fotos oder Musik.'],
      ['System, Library, in Apps', 'Nie. macOS und deine Apps brauchen diese Dateien.'],
    ]],
    'large-files-where': ['Wo sich große Dateien verstecken', [
      ['Downloads', 'Installer, Zip-Archive, alte Videos'],
      ['Filme', 'Bildschirmaufnahmen, Exporte, Mediatheken'],
      ['iPhone-Backups', 'Library → Application Support → MobileSync'],
      ['Virtuelle Maschinen, Docker', 'Ein Image kann Dutzende GB groß sein'],
      ['Entwicklerdateien', 'Library → Developer: Simulatoren, Builds'],
    ]],
    'large-files-safe': ['Kann diese große Datei weg?', [
      ['Löschen', 'Alte Installer, entpackte Zip-Archive, gesehene Videos, doppelte Kopien'],
      ['Erst prüfen', 'Eigene Videos, iPhone-Backups, virtuelle Maschinen. Was du brauchst, kommt auf eine externe Festplatte.'],
      ['Behalten', 'Systemdateien, alles in Apps, Foto- und Videomediatheken'],
    ]],
  },
  es: {
    'duplicate-check': ['¿Es de verdad un duplicado?', [
      ['¿El mismo nombre?', 'No demuestra nada. Dos archivos distintos pueden llamarse igual.'],
      ['¿El mismo tamaño en bytes?', 'Una buena pista. Ahora compara el contenido.'],
      ['¿La misma suma?', 'Es la prueba. El contenido coincide: conserva uno y quita el otro.'],
    ]],
    'duplicate-where': ['¿Dónde puedes borrar duplicados?', [
      ['Descargas, Escritorio, Documentos', 'Sí, cuando el contenido coincide.'],
      ['iCloud Drive, Dropbox, proyectos', 'Con cuidado. Se borra en todos tus dispositivos y puede romper un proyecto.'],
      ['Bibliotecas de fotos y música', 'Solo desde la app Fotos o Música.'],
      ['Sistema, Library, dentro de apps', 'Nunca. macOS y tus apps necesitan esos archivos.'],
    ]],
    'large-files-where': ['Dónde se esconde lo que más pesa', [
      ['Descargas', 'Instaladores, archivos zip, vídeos antiguos'],
      ['Vídeos', 'Grabaciones, exportaciones, bibliotecas'],
      ['Copias del iPhone', 'Library → Application Support → MobileSync'],
      ['Máquinas virtuales y Docker', 'Una imagen puede ocupar decenas de GB'],
      ['Archivos de desarrollo', 'Library → Developer: simuladores, builds'],
    ]],
    'large-files-safe': ['¿Puedo borrar este archivo grande?', [
      ['Borrar', 'Instaladores antiguos, zip descomprimidos, vídeos vistos, copias repetidas'],
      ['Revisar antes', 'Tus vídeos, copias del iPhone, máquinas virtuales. Si los necesitas, pásalos a un disco externo.'],
      ['Conservar', 'Archivos del sistema, el interior de las apps, bibliotecas de fotos y vídeo'],
    ]],
  },
  fr: {
    'duplicate-check': ['Est-ce vraiment un doublon ?', [
      ['Même nom ?', 'Ne prouve rien. Deux fichiers différents peuvent porter le même nom.'],
      ['Même taille en octets ?', 'Un bon indice. Comparez maintenant le contenu.'],
      ['Même somme de contrôle ?', 'La preuve. Le contenu est identique : gardez-en un, retirez l’autre.'],
    ]],
    'duplicate-where': ['Où supprimer les doublons ?', [
      ['Téléchargements, Bureau, Documents', 'Oui, si le contenu est identique.'],
      ['iCloud Drive, Dropbox, projets', 'Avec prudence. Tous vos appareils sont touchés et un projet peut casser.'],
      ['Photothèque et musique', 'Seulement dans l’app Photos ou Musique.'],
      ['Système, Library, dans les apps', 'Jamais. macOS et vos apps en ont besoin.'],
    ]],
    'large-files-where': ['Où se cachent les gros fichiers', [
      ['Téléchargements', 'Installateurs, archives zip, vieilles vidéos'],
      ['Vidéos', 'Enregistrements d’écran, exports, bibliothèques'],
      ['Sauvegardes d’iPhone', 'Library → Application Support → MobileSync'],
      ['Machines virtuelles, Docker', 'Une image peut peser des dizaines de Go'],
      ['Fichiers de développement', 'Library → Developer : simulateurs, builds'],
    ]],
    'large-files-safe': ['Ce gros fichier peut-il partir ?', [
      ['Supprimer', 'Anciens installateurs, archives décompressées, vidéos déjà vues, copies en trop'],
      ['Vérifier d’abord', 'Vos vidéos, sauvegardes d’iPhone, machines virtuelles. À déplacer sur un disque externe si besoin.'],
      ['Garder', 'Fichiers système, contenu des apps, bibliothèques de photos et de vidéos'],
    ]],
  },
  it: {
    'duplicate-check': ['È davvero un duplicato?', [
      ['Stesso nome?', 'Non dimostra nulla. Due file diversi possono avere lo stesso nome.'],
      ['Stessa dimensione in byte?', 'Un buon indizio. Ora confronta il contenuto.'],
      ['Stesso checksum?', 'È la prova. Il contenuto coincide: tienine uno e rimuovi l’altro.'],
    ]],
    'duplicate-where': ['Dove puoi eliminare i duplicati?', [
      ['Download, Scrivania, Documenti', 'Sì, quando il contenuto coincide.'],
      ['iCloud Drive, Dropbox, progetti', 'Con attenzione. Si elimina su tutti i dispositivi e un progetto può rompersi.'],
      ['Librerie di foto e musica', 'Solo dall’app Foto o Musica.'],
      ['Sistema, Library, dentro le app', 'Mai. macOS e le tue app hanno bisogno di questi file.'],
    ]],
    'large-files-where': ['Dove si nascondono i file grandi', [
      ['Download', 'Programmi di installazione, archivi zip, vecchi video'],
      ['Filmati', 'Registrazioni dello schermo, esportazioni, librerie'],
      ['Backup dell’iPhone', 'Library → Application Support → MobileSync'],
      ['Macchine virtuali e Docker', 'Una sola immagine può occupare decine di GB'],
      ['File di sviluppo', 'Library → Developer: simulatori, build'],
    ]],
    'large-files-safe': ['Questo file grande può andare?', [
      ['Elimina', 'Vecchi programmi di installazione, zip già estratti, video già visti, copie in più'],
      ['Controlla prima', 'I tuoi video, backup dell’iPhone, macchine virtuali. Se ti servono, spostali su un disco esterno.'],
      ['Conserva', 'File di sistema, contenuto delle app, librerie di foto e video'],
    ]],
  },
  'pt-br': {
    'duplicate-check': ['É mesmo um duplicado?', [
      ['Mesmo nome?', 'Não prova nada. Dois arquivos diferentes podem ter o mesmo nome.'],
      ['Mesmo tamanho em bytes?', 'Uma boa pista. Agora compare o conteúdo.'],
      ['Mesma soma de verificação?', 'É a prova. O conteúdo é igual: mantenha um e remova o outro.'],
    ]],
    'duplicate-where': ['Onde você pode apagar duplicados?', [
      ['Downloads, Mesa, Documentos', 'Sim, quando o conteúdo é igual.'],
      ['iCloud Drive, Dropbox, projetos', 'Com cuidado. Apaga em todos os dispositivos e pode quebrar um projeto.'],
      ['Bibliotecas de fotos e música', 'Só no app Fotos ou Música.'],
      ['Sistema, Library, dentro de apps', 'Nunca. O macOS e seus apps precisam desses arquivos.'],
    ]],
    'large-files-where': ['Onde os arquivos grandes se escondem', [
      ['Downloads', 'Instaladores, arquivos zip, vídeos antigos'],
      ['Filmes', 'Gravações de tela, exportações, bibliotecas de vídeo'],
      ['Backups do iPhone', 'Library → Application Support → MobileSync'],
      ['Máquinas virtuais e Docker', 'Uma única imagem pode ter dezenas de GB'],
      ['Arquivos de desenvolvimento', 'Library → Developer: simuladores, builds'],
    ]],
    'large-files-safe': ['Posso apagar este arquivo grande?', [
      ['Apagar', 'Instaladores antigos, zips já descompactados, vídeos já vistos, cópias extras'],
      ['Conferir antes', 'Seus vídeos, backups do iPhone, máquinas virtuais. Se precisar deles, mova para um disco externo.'],
      ['Manter', 'Arquivos do sistema, o conteúdo dos apps, bibliotecas de fotos e vídeos'],
    ]],
  },
  tr: {
    'duplicate-check': ['Gerçekten yinelenen mi?', [
      ['Aynı ad mı?', 'Hiçbir şeyi kanıtlamaz. İki farklı dosyanın adı aynı olabilir.'],
      ['Bayt olarak aynı boyut mu?', 'İyi bir ipucu. Şimdi içeriği karşılaştırın.'],
      ['Aynı sağlama toplamı mı?', 'Kanıt budur. İçerik aynı: birini tutun, diğerini kaldırın.'],
    ]],
    'duplicate-where': ['Yinelenenleri nerede silebilirsiniz?', [
      ['İndirilenler, Masaüstü, Belgeler', 'Evet, içerik aynıysa.'],
      ['iCloud Drive, Dropbox, projeler', 'Dikkatle. Tüm aygıtlardan silinir ve bir projeyi bozabilir.'],
      ['Fotoğraf ve müzik arşivleri', 'Yalnızca Fotoğraflar veya Müzik uygulamasında.'],
      ['Sistem, Library, uygulama içleri', 'Asla. macOS ve uygulamalarınız bu dosyalara ihtiyaç duyar.'],
    ]],
    'large-files-where': ['Büyük dosyalar nerede saklanır', [
      ['İndirilenler', 'Yükleyiciler, zip arşivleri, eski videolar'],
      ['Filmler', 'Ekran kayıtları, dışa aktarmalar, video arşivleri'],
      ['iPhone yedekleri', 'Library → Application Support → MobileSync'],
      ['Sanal makineler ve Docker', 'Tek bir disk görüntüsü onlarca GB olabilir'],
      ['Geliştirici dosyaları', 'Library → Developer: simülatörler, derlemeler'],
    ]],
    'large-files-safe': ['Bu büyük dosya silinebilir mi?', [
      ['Sil', 'Eski yükleyiciler, açılmış zip arşivleri, izlenen videolar, fazla kopyalar'],
      ['Önce kontrol et', 'Kendi videolarınız, iPhone yedekleri, sanal makineler. Gerekliyse harici bir diske taşıyın.'],
      ['Tut', 'Sistem dosyaları, uygulamaların içi, fotoğraf ve video arşivleri'],
    ]],
  },
  nl: {
    'duplicate-check': ['Is het echt een duplicaat?', [
      ['Dezelfde naam?', 'Bewijst niets. Twee verschillende bestanden kunnen dezelfde naam hebben.'],
      ['Even groot in bytes?', 'Een goede aanwijzing. Vergelijk nu de inhoud.'],
      ['Hetzelfde controlegetal?', 'Het bewijs. De inhoud is gelijk: bewaar er één en verwijder de andere.'],
    ]],
    'duplicate-where': ['Waar kun je duplicaten verwijderen?', [
      ['Downloads, Bureaublad, Documenten', 'Ja, als de inhoud gelijk is.'],
      ['iCloud Drive, Dropbox, projecten', 'Voorzichtig. Het verdwijnt op al je apparaten en kan een project breken.'],
      ['Foto- en muziekbibliotheken', 'Alleen in de app Foto\'s of Muziek.'],
      ['Systeem, Library, in apps', 'Nooit. macOS en je apps hebben deze bestanden nodig.'],
    ]],
    'large-files-where': ['Waar grote bestanden zich verstoppen', [
      ['Downloads', 'Installatiebestanden, zip-archieven, oude video\'s'],
      ['Films', 'Schermopnamen, exports, videobibliotheken'],
      ['iPhone-back-ups', 'Library → Application Support → MobileSync'],
      ['Virtuele machines en Docker', 'Eén schijfkopie kan tientallen GB groot zijn'],
      ['Developerbestanden', 'Library → Developer: simulators, builds'],
    ]],
    'large-files-safe': ['Kan dit grote bestand weg?', [
      ['Verwijderen', 'Oude installatiebestanden, uitgepakte zips, bekeken video\'s, extra kopieën'],
      ['Eerst controleren', 'Je eigen video\'s, iPhone-back-ups, virtuele machines. Heb je ze nodig, zet ze dan op een externe schijf.'],
      ['Bewaren', 'Systeembestanden, alles in apps, foto- en videobibliotheken'],
    ]],
  },
  ja: {
    'duplicate-check': ['本当に重複ファイル？', [
      ['同じ名前？', '証明にはなりません。違うファイルが同じ名前のこともあります。'],
      ['バイト単位で同じサイズ？', 'よい手がかりです。次に中身を比べましょう。'],
      ['同じチェックサム？', 'これが証明です。中身が同じなので、1つを残してもう1つを削除できます。'],
    ]],
    'duplicate-where': ['重複を削除してよい場所は？', [
      ['ダウンロード、デスクトップ、書類', '中身が同じなら削除できます。'],
      ['iCloud Drive、Dropbox、制作データ', '注意が必要です。ほかのデバイスからも消え、プロジェクトが壊れることがあります。'],
      ['写真と音楽のライブラリ', '写真アプリかミュージックアプリの中だけで削除します。'],
      ['システム、Library、アプリの中', '削除しないでください。macOSとアプリに必要なファイルです。'],
    ]],
    'large-files-where': ['大きいファイルが隠れている場所', [
      ['ダウンロード', 'インストーラ、zipアーカイブ、古い動画'],
      ['ムービー', '画面収録、書き出したファイル、動画ライブラリ'],
      ['iPhoneのバックアップ', 'Library → Application Support → MobileSync'],
      ['仮想マシンとDocker', '1つのディスクイメージが数十GBになることも'],
      ['開発用ファイル', 'Library → Developer：シミュレータ、ビルド'],
    ]],
    'large-files-safe': ['この大きいファイル、消していい？', [
      ['削除する', '古いインストーラ、展開済みのzip、見終わった動画、余分なコピー'],
      ['先に確認する', '自分で撮った動画、iPhoneのバックアップ、仮想マシン。必要なら外付けディスクに移します。'],
      ['残す', 'システムファイル、アプリの中身、写真と動画のライブラリ'],
    ]],
  },
  ko: {
    'duplicate-check': ['정말 중복 파일일까요?', [
      ['이름이 같나요?', '증거가 되지 않습니다. 다른 파일도 이름이 같을 수 있습니다.'],
      ['바이트 크기가 같나요?', '좋은 단서입니다. 이제 내용을 비교하세요.'],
      ['체크섬이 같나요?', '이것이 증거입니다. 내용이 같으니 하나만 남기고 나머지는 지워도 됩니다.'],
    ]],
    'duplicate-where': ['중복 파일, 어디서 지워도 될까요?', [
      ['다운로드, 데스크탑, 문서', '내용이 같으면 지워도 됩니다.'],
      ['iCloud Drive, Dropbox, 프로젝트', '주의하세요. 다른 기기에서도 지워지고 프로젝트가 망가질 수 있습니다.'],
      ['사진 및 음악 보관함', '사진 앱이나 음악 앱 안에서만 지우세요.'],
      ['시스템, Library, 앱 내부', '지우지 마세요. macOS와 앱에 필요한 파일입니다.'],
    ]],
    'large-files-where': ['Mac에서 큰 파일이 숨은 곳', [
      ['다운로드', '설치 파일, zip 압축 파일, 오래된 동영상'],
      ['동영상', '화면 기록, 내보낸 파일, 동영상 보관함'],
      ['iPhone 백업', 'Library → Application Support → MobileSync'],
      ['가상 머신과 Docker', '디스크 이미지 하나가 수십 GB일 수 있습니다'],
      ['개발 파일', 'Library → Developer: 시뮬레이터, 빌드'],
    ]],
    'large-files-safe': ['이 큰 파일, 지워도 될까요?', [
      ['삭제', '오래된 설치 파일, 압축을 푼 zip, 다 본 동영상, 남는 복사본'],
      ['먼저 확인', '직접 찍은 동영상, iPhone 백업, 가상 머신. 필요하면 외장 디스크로 옮기세요.'],
      ['보관', '시스템 파일, 앱 내부 파일, 사진 및 동영상 보관함'],
    ]],
  },
  'zh-hant': {
    'duplicate-check': ['這真的是重複檔案嗎？', [
      ['名稱相同？', '不能證明什麼。兩個不同的檔案也可能同名。'],
      ['位元組大小相同？', '很好的線索。接著比對內容。'],
      ['檢查碼相同？', '這就是證據。內容相同，可以保留一份、移除另一份。'],
    ]],
    'duplicate-where': ['哪裡的重複檔案可以刪除？', [
      ['下載項目、桌面、文件', '可以，只要內容相同。'],
      ['iCloud Drive、Dropbox、專案', '要小心。其他裝置上也會一併刪除，還可能弄壞專案。'],
      ['照片和音樂資料庫', '只能在「照片」或「音樂」App 裡刪除。'],
      ['系統、Library、App 內部', '絕對不要。macOS 和你的 App 需要這些檔案。'],
    ]],
    'large-files-where': ['大型檔案藏在 Mac 的哪裡', [
      ['下載項目', '安裝檔、zip 壓縮檔、舊影片'],
      ['影片', '螢幕錄影、輸出檔案、影片資料庫'],
      ['iPhone 備份', 'Library → Application Support → MobileSync'],
      ['虛擬機和 Docker', '一個磁碟映像檔可能有幾十 GB'],
      ['開發檔案', 'Library → Developer：模擬器、建置資料'],
    ]],
    'large-files-safe': ['這個大型檔案可以刪嗎？', [
      ['刪除', '舊安裝檔、已解壓縮的 zip、看過的影片、多餘的副本'],
      ['先確認', '自己的影片、iPhone 備份、虛擬機。如果需要，請移到外接磁碟。'],
      ['保留', '系統檔案、App 內部的檔案、照片和影片資料庫'],
    ]],
  },
}

// The other languages keep their text in scripts/infographics/<locale>.json.
const MORE = path.join(ROOT, 'scripts', 'infographics')
if (fs.existsSync(MORE)) {
  for (const file of fs.readdirSync(MORE)) COPY[path.basename(file, '.json')] = JSON.parse(fs.readFileSync(path.join(MORE, file), 'utf8'))
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const WIDE = /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uff60]/
// Japanese and Chinese break between characters, but a line may not start with
// closing punctuation or a small kana, or end with an opening bracket.
const NO_START = '、。，．：；？！」』）ー・ぁぃぅぇぉっゃゅょァィゥェォッャュョ'
const NO_END = '「『（'

// Thai has no spaces between words, so the word list built into Node splits it.
const thaiWords = new Intl.Segmenter('th', { granularity: 'word' })

function pieces(text) {
  if (/[\u0e00-\u0e7f]/.test(text)) return [...thaiWords.segment(text)].map((s) => s.segment)
  if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(text)) return text.split(/(?<= )/)
  const out = []
  // Katakana words, Latin words and numbers stay whole.
  for (const p of text.match(/[\u30a0-\u30ff]+|[^\s\u2e80-\u9fff\uff00-\uff60]+ ?|\s|./gu)) {
    const last = out[out.length - 1]
    if (last && (NO_START.includes(p[0]) || NO_END.includes(last.at(-1)))) out[out.length - 1] += p
    else out.push(p)
  }
  return out
}

// Average glyph width is about 0.49 em for the system font (0.53 em in bold);
// Japanese, Chinese and Korean characters are a full em.
const LETTER = { ru: 1.14, ka: 1.2, th: 1.05 }
// Vowel and tone marks above or below a letter take no width of their own.
const MARK = /\p{Mn}/u

function wrap(text, size, width, em = 0.49) {
  const measure = (s) => [...s.trimEnd()].filter((c) => !MARK.test(c)).reduce((n, c) => n + (WIDE.test(c) ? 1 : em), 0) * size
  const lines = ['']
  // No-break spaces stay with their word ("doublon ?").
  for (const piece of pieces(text)) {
    const line = lines[lines.length - 1]
    if (line && measure(line + piece) > width) lines.push(piece.trimStart())
    else lines[lines.length - 1] = line + piece
  }
  return lines.map((l) => l.trimEnd()).filter(Boolean)
}

const EXTRA_FONTS = {
  ja: "'Hiragino Sans', 'Yu Gothic', Meiryo, 'Noto Sans JP', ",
  ko: "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', ",
  'zh-hans': "'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', ",
  ar: "'SF Arabic', 'Geeza Pro', 'Noto Sans Arabic', ",
  he: "'SF Hebrew', 'Arial Hebrew', 'Noto Sans Hebrew', ",
  th: "Thonburi, 'Leelawadee UI', 'Noto Sans Thai', ",
  ka: "'SF Georgian', Sylfaen, 'Noto Sans Georgian', ",
  'zh-hant': "'PingFang TC', 'Microsoft JhengHei', 'Noto Sans TC', ",
}

function draw(name, [title, cards], locale) {
  const parts = []
  // Arabic and Hebrew are mirrored: text starts at the right edge.
  const rtl = locale === 'ar' || locale === 'he'
  const X = (x) => (rtl ? W - x : x)
  const em = LETTER[locale] ?? 1
  let y = 34
  for (const line of wrap(title, 36, W - 2 * M, 0.53 * em)) {
    y += 34
    parts.push(`<text x="${X(M)}" y="${y}" font-size="36" font-weight="800" fill="#1D1D1F">${esc(line)}</text>`)
    y += 10
  }
  y += 18
  cards.forEach(([heading, body], i) => {
    const [c, badge] = LAYOUT[name][i]
    const head = wrap(heading, 28, W - 2 * M - 2 * PAD - 60, 0.53 * em)
    const text = wrap(body, 25, W - 2 * M - 2 * PAD, 0.49 * em)
    const headH = Math.max(44, head.length * 34)
    const h = PAD + headH + 12 + text.length * 34 + PAD - 8
    parts.push(`<rect x="${M}" y="${y}" width="${W - 2 * M}" height="${h}" rx="22" fill="${c.fill}" stroke="${c.line}" stroke-width="2"/>`)
    parts.push(`<circle cx="${X(M + PAD + 22)}" cy="${y + PAD + 22}" r="22" fill="${c.ink}"/>`)
    parts.push(`<text x="${X(M + PAD + 22)}" y="${y + PAD + 31}" font-size="26" font-weight="800" fill="#fff" text-anchor="middle">${badge}</text>`)
    head.forEach((l, n) => parts.push(`<text x="${X(M + PAD + 60)}" y="${y + PAD + 32 + n * 34}" font-size="28" font-weight="700" fill="${c.ink}">${esc(l)}</text>`))
    text.forEach((l, n) => parts.push(`<text x="${X(M + PAD)}" y="${y + PAD + headH + 34 + n * 34}" font-size="25" fill="#3A3A3C">${esc(l)}</text>`))
    y += h + 18
  })
  y += 14
  parts.push(`<text x="${X(M)}" y="${y + 8}" font-size="21" fill="#6E6E73">macdiskcleaner.com</text>`)
  const height = y + 32
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${height}" width="${W}" height="${height}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, ${EXTRA_FONTS[locale] ?? ''}sans-serif"${rtl ? ' direction="rtl"' : ''}><title>${esc(title)}</title><rect width="${W}" height="${height}" rx="28" fill="#fff"/><rect x="1" y="1" width="${W - 2}" height="${height - 2}" rx="27" fill="none" stroke="#E5E5EA" stroke-width="2"/>${parts.join('')}</svg>\n`
  return { svg, height }
}

fs.mkdirSync(OUT, { recursive: true })
const heights = {}
for (const [locale, set] of Object.entries(COPY)) {
  for (const [name, copy] of Object.entries(set)) {
    const { svg, height } = draw(name, copy, locale)
    fs.writeFileSync(path.join(OUT, `${name}-${locale}.svg`), svg)
    heights[`${name}-${locale}`] = height
  }
}

for (const locale of Object.keys(COPY)) {
  for (const file of fs.readdirSync(path.join(BLOG, locale))) {
    const full = path.join(BLOG, locale, file)
    const before = fs.readFileSync(full, 'utf8')
    const after = before.replace(
      /(<Figure src="\/infographics\/([a-z-]+)\.svg" width=")\d+(" height=")\d+"/g,
      (m, a, name, b) => (heights[name] ? `${a}${W}${b}${heights[name]}"` : m),
    )
    if (after !== before) fs.writeFileSync(full, after)
  }
}
console.log(`Wrote ${Object.keys(heights).length} infographics`)
