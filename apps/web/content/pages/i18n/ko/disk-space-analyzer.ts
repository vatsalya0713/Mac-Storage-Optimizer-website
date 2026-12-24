import type { ToolCopy } from '@/content/pages/tools/types'

export const diskAnalyzerCopy: ToolCopy = {
  metaTitle: 'Mac 디스크 분석: 저장 공간을 차지하는 항목 확인 | MacDiskCleaner',
  metaDescription: '무료 Mac 디스크 분석 앱: 무엇이 공간을 차지하는지 폴더 색상 지도로 보고, 대용량 파일을 빨리 찾아 안전하게 삭제하세요.',
  keywords: [
    '맥 디스크 분석',
    '맥 용량 분석',
    '맥 저장공간 분석',
    '맥 디스크 용량 확인',
    '맥 디스크 사용량',
    '맥 용량 차지하는 것 확인',
    '맥 저장공간 지도',
    '맥 디스크 분석 프로그램',
    '맥 저장공간 분석 무료',
  ],
  breadcrumb: '디스크 공간 분석',
  h1: 'Mac에서 무엇이 공간을',
  h1Accent: '차지하는지 정확히 확인하세요.',
  lead: 'MacDiskCleaner는 디스크를 사용하는 공간만큼 큰 색상 블록으로 보여 줍니다. 가장 큰 폴더를 몇 초 만에 찾고, 안으로 들어가 필요 없는 항목을 지도에서 바로 삭제하세요.',
  heroPoints: ['무료 스캔', '폴더 지도', '지도에서 바로 삭제', 'Apple Silicon 및 Intel'],
  imageAlt: '종류별 Mac 저장 공간 사용량을 보여 주는 MacDiskCleaner 디스크 분석 화면',
  whatIsTitle: 'Mac 디스크 분석 앱이란?',
  whatIsText: '디스크(저장 공간) 분석 앱은 드라이브를 스캔해 폴더와 파일이 각각 얼마나 공간을 쓰는지 보여 주므로, 무엇이 Mac을 채우는지 한눈에 알 수 있습니다. 시스템 설정의 저장 공간 화면과 달리, 대략적인 분류만이 아니라 숨은 캐시와 큰 ‘시스템 데이터’ 항목까지 실제 폴더를 보여 줍니다.',
  featuresTitle: '저장 공간을 이해하는 데 필요한 모든 것',
  featuresLead: '한눈에 보는 개요부터 40 GB를 차지하는 파일 하나까지.',
  features: [
    { title: 'Space Lens 지도', text: '모든 폴더가 사용하는 공간만큼 큰 블록으로 표시됩니다. 클릭해 확대하고, 클릭 한 번으로 돌아가세요.' },
    { title: '종류별 저장 공간', text: '앱, 문서, 사진, 개발 파일, 캐시, 시스템 데이터를 각각 실제 크기로 보여 줍니다.' },
    { title: '대용량 파일 찾기', text: '100 MB, 500 MB, 1 GB, 5 GB가 넘는 파일을 큰 순서로 정렬합니다.' },
    {
      title: '말로 하는 검색',
      text: '“6개월이 넘은 1 GB 초과 비디오”라고 입력하면 해당 파일이 바로 나옵니다.',
    },
    { title: '지도에서 삭제', text: '블록을 오른쪽 클릭해 Finder에서 보거나, 확인 후 휴지통으로 옮기세요.' },
    { title: '실시간 디스크 활동', text: '읽기·쓰기 속도와 여유 공간 변화를 모니터에서 실시간으로 확인하세요.' },
  ],
  stepsTitle: '3단계로 디스크를 쓰는 항목 찾기',
  steps: [
    { title: '스캔', text: 'MacDiskCleaner를 열고 시동 디스크나 원하는 폴더를 스캔하세요.' },
    { title: '살펴보기', text: 'Space Lens에서 가장 큰 블록을 보거나 목록을 크기순으로 정렬해 공간이 어디로 갔는지 확인하세요.' },
    { title: '공간 확보', text: '필요 없는 항목을 휴지통으로 옮기세요. 비우기 전까지는 되돌려 놓을 수 있습니다.' },
  ],
  compareTitle: 'MacDiskCleaner와 다른 디스크 분석 앱',
  compareLead: '사람들이 가장 많이 비교하는 앱의 디스크 분석 기능을 비교했습니다.',
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '구독(연 약 $39.95부터)', '무료', '$9.99 한 번 결제'] },
    { label: '폴더 시각 지도', values: [true, true, false, true] },
    { label: '지도에서 바로 삭제', values: [true, true, false, true] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, true, false, '지도를 보며 직접'] },
    { label: '중복 파일 찾기', values: [true, true, false, false] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true, true, false] },
  ],
  faq: [
    {
      q: 'Mac에서 무엇이 공간을 차지하는지 어떻게 보나요?',
      a: 'Apple 메뉴 → 시스템 설정 → 일반 → 저장 공간에서 종류별 요약을 볼 수 있습니다. 폴더별로 보려면 MacDiskCleaner 같은 분석 앱을 쓰세요. 모든 폴더를 크기별 지도로 보여 주므로 가장 큰 폴더가 바로 보이고, 열어서 안의 파일을 확인할 수 있습니다.',
    },
    {
      q: 'Mac에 가장 좋은 디스크 분석 앱은?',
      a: '실제 폴더를 보여 주고 안전하게 처리할 수 있는 앱을 고르세요. MacDiskCleaner는 시각 지도와 대용량, 중복, 불필요한 파일 정리를 함께 제공하며, 스캔은 무료이고 무제한 정리는 $12.99 한 번 결제입니다. DaisyDisk는 지도 전용의 잘 알려진 앱이고, CleanMyMac은 구독에 비슷한 지도를 포함합니다.',
    },
    {
      q: '무료 Mac 디스크 분석 앱이 있나요?',
      a: '네. MacDiskCleaner는 기간 제한 없이 무료로 다운로드하고 스캔할 수 있으며 지도, 검색, 대용량 파일 목록도 모두 무료입니다. 총 2 GB까지 무료로 정리할 수도 있습니다.',
    },
    {
      q: 'Mac의 시스템 데이터는 왜 이렇게 큰가요?',
      a: '시스템 데이터에는 캐시, 로그, Time Machine 로컬 스냅샷, iPhone 백업, 앱 지원 파일이 들어 있습니다. 디스크 분석 앱은 이 중 어떤 폴더가 큰지 보여 줍니다. 무엇을 지워도 안전한지는 시스템 데이터 가이드에서 설명합니다.',
    },
    {
      q: '분석 앱이 스스로 파일을 삭제하나요?',
      a: '아니요. MacDiskCleaner는 스스로 아무것도 삭제하지 않습니다. 무엇을 삭제할지는 사용자가 고르고, 먼저 휴지통으로 가므로 되돌려 놓을 수 있습니다.',
    },
    {
      q: '외장 드라이브에서도 되나요?',
      a: '네. macOS가 앱에 읽기를 허용하는 폴더나 연결된 드라이브라면 무엇이든 스캔할 수 있습니다. 홈 폴더의 결과를 모두 보려면 요청이 나올 때 전체 디스크 접근 권한을 허용하세요.',
    },
  ],
  related: [
    { href: '/mac-storage-cleaner', label: 'Mac 저장 공간 클리너' },
    { href: '/large-file-finder-mac', label: 'Mac에서 대용량 파일 찾기' },
    { href: '/clear-system-data-mac', label: 'Mac 시스템 데이터 줄이는 방법' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac 저장 공간이 부족할 때 해결 방법' },
    { href: '/mac-optimizer', label: 'Mac 저장 공간 최적화' },
  ],
  ctaTitle: '무엇이 Mac을 채우는지 확인하세요',
  ctaText: '무료로 다운로드하고 디스크를 스캔해 모든 폴더를 크기별로 보세요. 계정이 필요 없습니다.',
}
