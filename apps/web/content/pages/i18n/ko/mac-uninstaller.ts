import type { ToolCopy } from '@/content/pages/tools/types'

export const macUninstallerCopy: ToolCopy = {
  metaTitle: 'Mac 앱 제거: 앱과 남은 파일까지 삭제 | MacDiskCleaner',
  metaDescription: 'Mac 앱을 완전히 제거하세요. MacDiskCleaner가 앱이 남기는 캐시, 환경설정, 컨테이너, 지원 파일을 찾아 함께 삭제합니다.',
  keywords: [
    '맥 앱 제거 프로그램',
    '맥 앱 완전 삭제',
    '맥북 앱 삭제',
    '맥 앱 잔여 파일 삭제',
    '맥 앱 완전히 삭제하는 방법',
    '맥 application support 삭제',
    '맥 프로그램 삭제',
  ],
  breadcrumb: 'Mac 앱 제거',
  h1: 'Mac 앱을',
  h1Accent: '남기는 파일까지 모두 제거하세요.',
  lead: '앱을 휴지통으로 끌어다 놓아도 캐시, 환경설정, 지원 파일은 Mac에 남습니다. MacDiskCleaner는 남은 파일을 찾아 하나씩 크기와 함께 보여 주고 앱과 함께 삭제합니다.',
  heroPoints: ['남은 파일 찾기', '모든 파일을 먼저 표시', '먼저 휴지통으로', 'Apple Silicon 및 Intel'],
  imageAlt: '앱의 버전, 마지막으로 연 날짜, 남은 파일을 Application Support, Caches, Preferences, Logs로 나눠 보여 주는 MacDiskCleaner 앱 제거 화면',
  whatIsTitle: 'Mac 앱 제거 도구란?',
  whatIsText: '앱을 앱 바깥에 만든 파일(Application Support, Caches, Preferences, Containers, Group Containers, Logs)과 함께 삭제하는 도구입니다. 휴지통으로 끌어다 놓으면 앱만 삭제되므로 남은 파일이 시간이 지나며 수 GB까지 쌓일 수 있습니다.',
  featuresTitle: '파일 하나까지 깨끗한 제거',
  featuresLead: '삭제하기 전에 앱이 실제로 차지하는 공간을 확인하세요.',
  features: [
    { title: '앱의 전체 크기', text: '앱마다 ‘앱 + 데이터’ 합계를 보여 주므로 실제로 얼마나 되찾는지 알 수 있습니다.' },
    {
      title: '남은 파일 찾기',
      text: 'Application Support, Caches, Preferences, Containers, Group Containers, Logs의 파일을 앱 이름과 번들 식별자로 찾습니다.',
    },
    {
      title: '삭제할 항목 선택',
      text: '남은 파일은 위치와 크기와 함께 종류별로 표시됩니다. 남기고 싶은 항목은 선택을 해제하세요. 남은 파일만 삭제해 앱을 초기화할 수도 있습니다.',
    },
    {
      title: '쓰지 않는 앱 찾기',
      text: '“Unused”(90일 동안 열지 않음)나 “Large”(1 GB 이상)로 거르고, 이름이나 크기로 정렬하고, 앱을 마지막으로 연 날짜를 확인하세요.',
    },
    { title: '먼저 휴지통으로', text: '앱과 파일은 휴지통으로 가므로, 비우기 전까지는 되돌려 놓을 수 있습니다.' },
    { title: 'Apple 앱 보호', text: 'Apple 기본 앱은 목록에 없으므로 실수로 삭제할 수 없습니다. 모든 파일은 앱의 다른 기능과 같은 안전 검사를 거칩니다.' },
  ],
  stepsTitle: '3단계로 앱 완전히 제거하기',
  steps: [
    { title: '앱 선택', text: '“Uninstaller”(앱 제거)를 열고 앱을 고르세요. “Unused”, “Large”나 검색 필드로 삭제할 만한 앱을 찾으세요.' },
    { title: '남은 파일 확인', text: '앱의 버전, 위치, 마지막으로 연 날짜와 함께 지원 파일, 캐시, 환경설정을 종류별로 모두 확인하세요.' },
    { title: '제거', text: '“Uninstall…”(제거)을 클릭하고 확인하세요. 앱과 선택한 파일이 함께 휴지통으로 이동합니다.' },
  ],
  compareTitle: 'MacDiskCleaner와 앱을 제거하는 다른 방법',
  compareLead: '사람들이 가장 많이 비교하는 앱의 앱 제거 기능을 비교했습니다.',
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '구독(연 약 $39.95부터)', '무료', '$9.99 한 번 결제'] },
    { label: '앱 제거(남은 파일까지 삭제)', values: ['Pro', true, false, false] },
    { label: '삭제 전 남은 파일을 하나씩 표시', values: [true, true, false, false] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true, true, false] },
    { label: '중복 파일 찾기', values: [true, true, false, false] },
    { label: '악성 코드 검사', values: [false, true, false, false] },
  ],
  faq: [
    {
      q: 'Mac에서 앱을 완전히 제거하려면?',
      a: '앱을 종료하고 응용 프로그램에서 휴지통으로 끌어다 놓은 다음, ~/Library의 Application Support, Caches, Preferences, Containers, Group Containers, Logs에서 남은 파일을 삭제하세요. MacDiskCleaner의 앱 제거는 이 파일을 찾아 앱과 함께 한 번에 삭제합니다.',
    },
    {
      q: '앱을 휴지통으로 끌면 완전히 제거되나요?',
      a: '앱은 삭제되지만 라이브러리 폴더에 만든 파일은 남습니다. 캐시, 환경설정, 지원 파일은 직접 삭제할 때까지 Mac에 남아 있습니다.',
    },
    { q: '앱 제거 기능은 무료인가요?', a: '앱 제거는 Pro($12.99 한 번 결제)에 포함됩니다. 무료 버전에서도 대시보드에서 앱의 개수와 데이터를 합친 용량을 볼 수 있습니다.' },
    { q: 'Apple 기본 앱도 제거할 수 있나요?', a: '아니요. Safari처럼 macOS에 포함된 앱은 시스템이 보호하며 MacDiskCleaner도 삭제하지 않습니다.' },
    {
      q: '어떤 앱을 찾아 주나요?',
      a: '응용 프로그램 폴더와 개인 응용 프로그램 폴더에 있는 앱이며, 한 단계 아래 폴더의 앱도 포함합니다. Apple 앱은 제외되고, MacDiskCleaner는 실행 중인 자신을 제거할 수 없습니다.',
    },
    {
      q: '제거하지 않고 앱을 초기화할 수 있나요?',
      a: '네. 앱 자체의 선택을 해제하고 남은 파일만 선택한 채 “Remove Selected…”(선택 항목 삭제)를 클릭하세요. 앱은 그대로 남고 처음 연 것처럼 새로 시작합니다.',
    },
    { q: '실수로 삭제했다면?', a: '모두 먼저 휴지통으로 갑니다. Finder에서 휴지통을 열고 항목을 선택한 다음 ‘되돌려 놓기’를 선택하세요.' },
    {
      q: '남은 파일을 삭제해도 안전한가요?',
      a: '이미 삭제한 앱이라면 안전합니다. 그 앱의 캐시, 설정, 데이터입니다. 다시 설치할 수도 있어 설정을 남기고 싶다면 제거하기 전에 Preferences와 Application Support 폴더의 선택을 해제하세요.',
    },
  ],
  related: [
    { href: '/blog/how-to-delete-files-mac-wont-delete', label: 'Mac에서 삭제되지 않는 파일' },
    { href: '/blog/how-to-uninstall-apps-on-mac', label: 'Mac에서 앱 제거하는 방법' },
    { href: '/mac-cleaner', label: 'Mac 클리너 앱' },
    { href: '/mac-optimizer', label: 'Mac 저장 공간 최적화' },
  ],
  ctaTitle: '앱을 완전하게 제거하세요',
  ctaText: '무료로 다운로드하고 앱과 남은 파일이 실제로 차지하는 공간을 확인하세요.',
}
