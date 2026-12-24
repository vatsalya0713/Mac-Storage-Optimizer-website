import type { DownloadsCopy } from '@/content/pages/downloads'

export const downloadsCopy: DownloadsCopy = {
  metaTitle: 'Mac용 MacDiskCleaner 무료 다운로드 — Apple Silicon 및 Intel',
  metaDescription: '최신 MacDiskCleaner 다운로드: macOS 12 이상의 Apple Silicon 및 Intel Mac을 위한 무료 유니버설 앱. 계정 불필요, SHA-256 체크섬으로 확인 가능.',
  breadcrumb: '다운로드',
  h1: '다운로드는 하나.',
  h1Accent: '모든 Mac에서.',
  lead: 'MacDiskCleaner는 Apple Silicon과 Intel 모두를 네이티브로 지원하는 하나의 유니버설 앱입니다. 버전을 고를 필요 없이 어떤 Mac에서든 빠르게 실행됩니다.',
  versionLine: '버전 {version} · {size} MB · {date} 출시',
  whatsNew: '새로운 기능',
  verify: '체크섬 확인',
  recommended: '권장 · APPLE 서명 및 공증 완료',
  dmgTitle: '3단계로 다운로드 및 설치',
  dmgText: 'Apple Developer ID로 서명하고 Apple의 공증을 받았습니다. 다운로드한 파일을 열고 MacDiskCleaner를 응용 프로그램으로 드래그한 뒤 여세요. 터미널이나 관리자 암호는 필요 없습니다.',
  dmgButton: 'MacDiskCleaner 다운로드',
  steps: [
    { title: '다운로드', text: '위 버튼을 클릭하세요. 유니버설 파일은 약 8 MB이며 Apple Silicon과 Intel에서 작동합니다.' },
    { title: '응용 프로그램으로 드래그', text: '다운로드한 파일을 열고 MacDiskCleaner를 응용 프로그램 폴더로 드래그합니다.' },
    { title: '열기', text: '응용 프로그램이나 Launchpad에서 실행하세요. 인터넷에서 받은 앱인지 macOS가 한 번 확인할 수 있습니다. ‘열기’를 클릭하세요.' },
  ],
  trust: '<b>Apple 공증 완료.</b> 모든 버전은 공개 전에 Apple의 공증 서비스로 검사합니다. 업데이트는 앱 안에서 설치되며 공개된 체크섬과 대조해 확인합니다.',
  terminalTitle: '터미널이 편하신가요?',
  terminalText: '한 줄로 최신 버전을 다운로드하고, 공개된 SHA-256 체크섬을 확인한 뒤, 응용 프로그램에 설치하고 엽니다. 여러 대의 Mac을 설정할 때 편리합니다.',
  terminalHint: '터미널(응용 프로그램 → 유틸리티)을 열고 붙여넣은 다음 Return 키를 누르세요.',
  viewScript: '스크립트 보기',
  reqTitle: '시스템 요구 사항',
  requirements: ['macOS 12 Monterey 이상', 'Apple Silicon(M1 이상) 또는 Intel 프로세서', '약 50 MB의 디스크 여유 공간', '계정이나 가입 불필요'],
  afterTitle: '설치 후: 첫 번째 스캔',
  afterSteps: [
    {
      title: '전체 디스크 접근 권한 허용(선택 사항)',
      text: 'macOS는 허용하기 전까지 Safari, Mail, 일부 앱 데이터 폴더를 숨깁니다. 앱에 “Open Settings”(설정 열기) 버튼이 있는 배너가 나타납니다. 아무것도 업로드되지 않으며 이 단계는 건너뛸 수 있습니다.',
    },
    {
      title: '스캔 실행',
      text: 'Dashboard(대시보드)와 Storage(저장 공간) 화면은 디스크를 무엇이 쓰는지 종류별로 보여 줍니다. Space Lens는 폴더를 크기순으로 보여 주어 공간이 어디에 쓰였는지 알 수 있습니다.',
    },
    {
      title: '찾은 항목 검토',
      text: '중복 파일, 대용량 파일, 오래된 파일, 오래된 다운로드, 불필요한 파일, 개발 데이터를 확인하세요. 항목마다 크기와 위치가 표시되므로 무엇을 지울지 직접 결정합니다.',
    },
    {
      title: '안전하게 정리',
      text: '삭제한 파일은 먼저 휴지통으로 갑니다. 마음이 바뀌었나요? “Recently Deleted”(최근 삭제된 항목)에서 복원하세요. 무료 버전은 총 2 GB까지 정리합니다.',
    },
  ],
  faq: [
    {
      q: '다운로드는 무료인가요?',
      a: '네. 다운로드는 무료이고 무료 버전은 만료되지 않습니다. 모두 스캔하고 총 2 GB까지 무료로 정리할 수 있습니다. Pro는 $12.99를 한 번 결제하는 선택형 업그레이드입니다.',
    },
    {
      q: 'M 시리즈 Mac과 Intel Mac에는 어떤 버전이 필요한가요?',
      a: '버전은 하나뿐입니다. Apple Silicon과 Intel용 네이티브 코드가 모두 들어 있는 유니버설 앱이므로 같은 파일이 양쪽에서 네이티브로 실행됩니다.',
    },
    {
      q: '열 때 macOS가 경고하나요?',
      a: 'MacDiskCleaner는 Apple Developer ID로 서명하고 Apple의 공증을 받았으므로 ‘확인되지 않은 개발자’나 ‘확인할 수 없음’ 경고가 나타나지 않습니다. 처음 열 때 인터넷에서 다운로드한 앱을 열지 확인하는데, App Store 밖의 앱에서는 표준 절차입니다. ‘열기’를 클릭하세요.',
    },
    { q: 'MacDiskCleaner는 어떻게 업데이트하나요?', a: '앱이 자동으로 업데이트를 확인하고 앱 안에서 클릭 한 번으로 설치하므로, 웹사이트에서 다시 받을 필요가 없습니다.' },
    {
      q: '어떻게 제거하나요?',
      a: '앱을 종료하고 응용 프로그램의 MacDiskCleaner를 휴지통으로 드래그하세요. 설정은 ~/Library/Application Support/MacStorageOptimizer에 있으며 같은 방법으로 삭제할 수 있습니다.',
    },
    {
      q: 'MacDiskCleaner는 안전하게 다운로드할 수 있나요?',
      a: '네. 모든 버전은 Apple Developer ID로 서명하고 Apple의 공증을 받았으며, SHA-256 체크섬을 보안 페이지에 공개합니다. 다운로드에는 앱만 들어 있습니다. 광고도, 끼워 넣은 소프트웨어도, 계정도 없습니다.',
    },
    {
      q: '전체 디스크 접근 권한이 필요한가요?',
      a: '아니요, 선택 사항입니다. 없어도 사용자 폴더는 스캔하지만 Safari와 Mail 데이터 같은 일부 위치는 macOS가 숨깁니다. 나중에 앱의 배너나 시스템 설정 › 개인정보 보호 및 보안 › 전체 디스크 접근 권한에서 허용할 수 있습니다.',
    },
    {
      q: '여러 대의 Mac에 설치할 수 있나요?',
      a: '네. 무료 버전은 Mac 대수에 제한이 없습니다. Pro 라이선스($12.99)는 Mac 1대, 패밀리 플랜($24.99)은 최대 5대에서 활성화됩니다.',
    },
  ],
}
