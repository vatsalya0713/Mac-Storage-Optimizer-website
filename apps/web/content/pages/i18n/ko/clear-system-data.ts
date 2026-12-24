import type { ClearSystemDataCopy } from '@/content/pages/clear-system-data'

export const clearSystemDataCopy: ClearSystemDataCopy = {
  metaTitle: 'Mac 시스템 데이터 안전하게 줄이는 방법(단계별 가이드, 2026)',
  metaDescription: 'Mac의 ‘시스템 데이터’에 실제로 무엇이 들어 있고 어떻게 안전하게 줄이는지 스냅샷, 캐시, 로그, iPhone 백업, Xcode별로 정확한 명령어와 함께 알려 드립니다.',
  breadcrumb: '시스템 데이터 줄이기',
  h1: 'Mac의 ‘시스템 데이터’를',
  h1Accent: '안전하게 줄이는 방법.',
  lead: '시스템 데이터는 Mac 저장 공간 화면에서 가장 크면서도 설명이 가장 적은 항목인 경우가 많습니다. 실제로 무엇이 들어 있는지, 아무것도 망가뜨리지 않고 줄이는 방법을 알려 드립니다.',
  quickTitle: '간단한 답변',
  quick: '‘시스템 데이터’를 통째로 삭제할 수는 없지만 줄일 수는 있습니다. 오래된 Time Machine 로컬 스냅샷을 제거하고, ~/Library의 앱 캐시와 로그를 지우고, 오래된 iPhone/iPad 백업을 삭제하고, Xcode 등 개발 데이터를 정리한 뒤 재시동해 임시 스왑 파일을 비우세요. 결과는 시스템 설정 → 일반 → 저장 공간에서 확인합니다.',
  insideTitle: '시스템 데이터에 주로 들어 있는 것',
  inside: [
    { name: 'Time Machine 로컬 스냅샷', where: 'macOS가 관리하며 tmutil로 목록을 볼 수 있음' },
    { name: '앱 캐시', where: '~/Library/Caches' },
    { name: '로그 및 진단 리포트', where: '~/Library/Logs' },
    { name: 'iPhone 및 iPad 백업', where: '~/Library/Application Support/MobileSync/Backup' },
    { name: 'Xcode, 시뮬레이터 등 개발 데이터', where: '~/Library/Developer' },
    { name: '삭제한 앱의 남은 파일', where: '~/Library/Application Support, ~/Library/Containers' },
    { name: '스왑 및 임시 파일', where: 'macOS가 실행 중에 만들며 재시동하면 지워짐' },
  ],
  manualTitle: '단계별로: 시스템 데이터 직접 줄이기',
  manualLead: '위에서부터 차례로 진행하세요. 보통 앞 단계에서 가장 많은 공간이 확보됩니다. 앱 캐시를 지우기 전에 해당 앱을 종료하세요.',
  manual: [
    {
      title: '1. macOS가 표시하는 내용 확인',
      text: '시스템 설정 → 일반 → 저장 공간을 열고 막대 계산이 끝날 때까지 기다리세요. 결과를 비교할 수 있게 시스템 데이터 크기를 적어 두세요.',
    },
    {
      title: '2. 오래된 Time Machine 로컬 스냅샷 제거',
      text: 'Time Machine을 쓰면 macOS가 디스크에 로컬 스냅샷을 보관하고 시스템 데이터로 계산합니다. 목록을 확인한 뒤 이름의 날짜 부분을 사용해 필요 없는 것을 삭제하세요(공간이 부족하면 macOS가 자동으로 지우기도 합니다).',
      code: "tmutil listlocalsnapshots /\nsudo tmutil deletelocalsnapshots 2026-10-01-120000",
    },
    {
      title: '3. 앱 캐시 지우기',
      text: 'Finder에서 이동 → 폴더로 이동…을 선택하고 ~/Library/Caches를 입력한 다음, 자주 쓰는 앱(브라우저, Spotify, Slack, Adobe 등)의 폴더를 휴지통으로 옮기세요. 필요한 것은 앱이 다시 만듭니다.',
    },
    {
      title: '4. 오래된 로그 삭제',
      text: '~/Library/Logs로 이동해 오래된 로그 폴더와 DiagnosticReports를 삭제하세요. 문제를 해결할 때만 쓰이는 파일입니다.',
    },
    {
      title: '5. 오래된 iPhone 및 iPad 백업 삭제',
      text: 'iPhone이나 iPad를 연결하고 Finder 사이드바에서 선택한 뒤 ‘백업 관리’를 클릭해 필요 없는 백업을 삭제하세요. 기기가 없다면 ~/Library/Application Support/MobileSync/Backup을 열고 오래된 백업 폴더를 휴지통으로 옮기세요. 전체 백업은 수십 GB가 될 수 있습니다.',
    },
    {
      title: '6. Xcode 및 시뮬레이터 데이터 지우기(개발자)',
      text: 'DerivedData와 오래된 시뮬레이터는 삭제해도 안전합니다. 필요한 것은 Xcode가 다시 만듭니다.',
      code: "rm -rf ~/Library/Developer/Xcode/DerivedData\nxcrun simctl delete unavailable",
    },
    {
      title: '7. 삭제한 앱의 남은 파일 제거',
      text: '~/Library/Application Support와 ~/Library/Containers에서 더 이상 없는 앱 이름의 폴더를 찾아 휴지통으로 옮기세요.',
    },
    {
      title: '8. 휴지통을 비우고 재시동',
      text: '휴지통을 비우기 전까지는 공간이 확보되지 않습니다. 그다음 재시동하면 스왑과 임시 파일이 지워집니다. 저장 공간을 다시 확인하세요. 시스템 데이터 수치가 업데이트되는 데 몇 분 걸릴 수 있습니다.',
    },
  ],
  avoidTitle: '이것은 삭제하지 마세요',
  avoid: [
    '/System, /Library/Apple, /private 안의 모든 것. macOS가 보호하는 데는 이유가 있습니다.',
    '키체인(~/Library/Keychains)과 환경설정(~/Library/Preferences).',
    '아직 쓰는 앱의 Containers. 문서와 설정이 들어 있습니다.',
  ],
  fastTitle: '더 빠른 방법: MacDiskCleaner에 맡기기',
  fast: [
    { title: '실제 내역 확인', text: '한 번 스캔하면 시스템 데이터를 이루는 캐시, 로그, 개발 데이터, 앱의 남은 파일을 크기와 함께 보여 줍니다.' },
    { title: '삭제할 항목 선택', text: '안전한 항목에는 표시가 있습니다. 한 번 더 확인해야 하는 항목은 “Review first”(먼저 확인)로 표시되고 선택되지 않습니다.' },
    { title: '안전하게 정리', text: '모든 항목은 먼저 휴지통으로 이동하고 보호된 시스템 경로는 차단되므로 중요한 것을 잃지 않습니다.' },
  ],
  guideLink: '시스템 데이터가 왜 이렇게 클까요(100 GB 이상)? 자세한 설명 읽기',
  faq: [
    {
      q: 'Mac의 ‘시스템 데이터’는 정확히 무엇인가요?',
      a: '저장 공간에서 응용 프로그램, 문서, 사진, iCloud Drive 등 이름 있는 항목에 속하지 않는 모든 것을 모은 분류입니다. 캐시, 로그, Time Machine 로컬 스냅샷, 기기 백업, 개발 데이터, 앱 지원 파일, 임시 파일이 포함됩니다.',
    },
    {
      q: 'Mac에서 시스템 데이터를 지울 수 있나요?',
      a: '통째로는 안 되지만 구성 요소를 삭제해 안전하게 줄일 수 있습니다. 오래된 로컬 스냅샷, 캐시, 로그, 기기 백업, 개발 데이터, 앱의 남은 파일이 해당됩니다. /System 안의 파일이나 키체인은 절대 삭제하지 마세요.',
    },
    {
      q: '시스템 데이터가 왜 100 GB를 넘나요?',
      a: '보통 한두 가지가 원인입니다. 지워지지 않은 Time Machine 로컬 스냅샷, 여러 개의 오래된 iPhone/iPad 백업, 또는 Xcode와 시뮬레이터 데이터입니다. 이 세 가지를 먼저 확인하세요.',
    },
    {
      q: '재시동하면 시스템 데이터가 줄어드나요?',
      a: '네, 조금 줄어듭니다. 재시동하면 스왑과 일부 임시 파일이 지워지고 macOS가 필요 없는 스냅샷을 정리할 기회도 생깁니다. 캐시, 백업, 개발 데이터는 지워지지 않습니다.',
    },
    {
      q: '~/Library/Caches를 삭제해도 안전한가요?',
      a: '개별 앱의 캐시 폴더를 지우는 것은 안전합니다. 자동으로 다시 만들어지지만 처음 열 때 앱이 느릴 수 있습니다. 먼저 앱을 종료하고, 바로 지우지 말고 휴지통으로 옮기세요.',
    },
    {
      q: '시스템 데이터가 왜 자꾸 다시 늘어나나요?',
      a: '캐시, 로그, 스냅샷은 Mac을 쓰는 동안 다시 생깁니다. 정상입니다. 한두 달에 한 번 정리하면 충분하고, MacDiskCleaner Pro는 예약 스캔을 할 수 있습니다.',
    },
  ],
  ctaTitle: '시스템 데이터 안에 실제로 무엇이 있는지 확인하세요',
}
