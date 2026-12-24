import type { ComparisonCopy } from '@/content/pages/vs'

export const vsCleanMyMac: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs CleanMyMac(2026): $12.99 한 번 결제 vs 구독',
  metaDescription: 'MacDiskCleaner와 CleanMyMac 비교(OnyX 참고): 구독과 한 번 결제, 무료 버전, 기능, 악성 코드 도구, 안전성을 나란히 살펴봅니다.',
  breadcrumb: 'vs. CleanMyMac',
  h1: 'MacDiskCleaner와 CleanMyMac 비교',
  lead: '인기 있는 두 Mac 클리너는 가격 방식이 크게 다릅니다. 하나는 연간 구독, 하나는 $12.99 한 번 결제입니다. 참고로 무료인 OnyX도 넣었습니다. 알맞은 앱을 고를 수 있도록 솔직하게 비교했습니다.',
  columns: ['MacDiskCleaner', 'CleanMyMac', 'OnyX'],
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '구독(연 약 $39.95부터) 또는 더 비싼 한 번 결제 라이선스', '무료'] },
    { label: '무료 사용 범위', values: ['평생 무료: 전체 스캔 + 2 GB 정리', '7일 체험 후 유료 플랜', '완전 무료'] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true, true] },
    { label: '중복 파일 찾기', values: [true, true, false] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, true, false] },
    { label: '앱 제거(남은 파일까지 삭제)', values: ['Pro', true, false] },
    { label: '개발 데이터 정리(Xcode, node_modules 등)', values: [true, '일부', false] },
    { label: '악성 코드 검사', values: [false, true, false] },
    { label: '고급 시스템 유지 관리 스크립트', values: [false, '일부', true] },
    { label: '초보자도 쉬운 안내형 화면', values: [true, true, false] },
    { label: '파일을 먼저 휴지통으로 이동', values: [true, true, '작업에 따라 다름'] },
  ],
  tableNote: '경쟁사 가격은 대략적인 정가이며 지역과 할인에 따라 다릅니다. 최신 가격은 각 회사 사이트에서 확인하세요.',
  differencesTitle: '주요 차이점',
  differences: [
    {
      title: '가격 방식',
      text: 'CleanMyMac은 주로 연간 구독으로 판매되며, 한 번 결제 라이선스는 현재 주요 버전에만 적용됩니다. OnyX는 무료입니다. MacDiskCleaner는 만료되지 않는 무료 버전과, 평생 업데이트가 포함된 $12.99 한 번 결제 Pro가 있습니다.',
    },
    {
      title: '기능 범위',
      text: 'CleanMyMac은 정리에 더해 악성 코드 검사, 성능 도구, 앱 업데이트까지 가장 폭넓습니다. MacDiskCleaner는 저장 공간에 집중합니다. 불필요한 파일, 중복, 대용량 및 오래된 파일, 개발 캐시, 앱 제거, 개인정보를 다룹니다. OnyX는 숙련자를 위한 유지 관리 도구입니다.',
    },
    {
      title: '사용 편의성',
      text: 'CleanMyMac과 MacDiskCleaner는 과정을 안내하고 삭제 전에 각 항목이 무엇인지 보여 줍니다. OnyX는 강력한 시스템 작업을 설명 없이 제공하는 편이라, 무엇을 하는지 아는 사람에게 맞습니다.',
    },
  ],
  verdictTitle: '무엇을 선택해야 할까요?',
  verdicts: [
    {
      name: 'MacDiskCleaner',
      text: '구독 없이 저장 공간 정리에 집중한 앱을 원한다면 가장 좋습니다. 실제로 쓸 수 있는 무료 버전이 있고, 이후 $12.99 한 번 결제입니다.',
    },
    { name: 'CleanMyMac', text: '악성 코드 검사까지 포함한 가장 폭넓은 기능을 원하고 연간 요금이 괜찮다면 가장 좋습니다.' },
    { name: 'OnyX', text: '기술에 자신 있고 무료 수동 유지 관리 도구를 원하며, 중복이나 대용량 파일 찾기가 필요 없다면 가장 좋습니다.' },
  ],
  faq: [
    {
      q: 'CleanMyMac이 OnyX보다 나은가요?',
      a: '하는 일이 다릅니다. CleanMyMac은 악성 코드 검사가 있는 안내형 유료 올인원 클리너이고, OnyX는 숙련자용 무료 유지 관리 도구입니다. 주로 디스크 공간을 되찾고 싶다면 MacDiskCleaner 같은 전문 클리너가 $12.99 한 번 결제로 해결해 줍니다.',
    },
    {
      q: 'CleanMyMac을 대신할 무료 앱이 있나요?',
      a: '네. OnyX는 완전 무료지만 어렵습니다. MacDiskCleaner는 기간 제한 없는 무료 버전으로 모두 스캔하고 2 GB까지 정리할 수 있으며, 더 필요하면 $12.99를 한 번만 결제하면 됩니다.',
    },
    {
      q: 'CleanMyMac은 구독인가요?',
      a: '대부분 그렇습니다. MacPaw는 CleanMyMac을 연간 구독으로 판매하며, 현재 주요 버전의 업데이트만 포함된 한 번 결제 라이선스도 제공합니다.',
    },
    {
      q: 'MacDiskCleaner와 OnyX를 함께 써도 되나요?',
      a: '네. 가끔 필요한 유지 관리에는 OnyX를, 실제로 공간을 차지하는 파일을 찾아 안전하게 삭제하는 데는 MacDiskCleaner를 쓰면 됩니다.',
    },
  ],
  ctaTitle: '결정하기 전에 MacDiskCleaner를 써 보세요',
  ctaText: '무료 다운로드, 계정 불필요. 내 Mac에서 무엇을 찾는지 직접 확인하세요.',
  related: [
    { href: '/vs/onyx', label: 'MacDiskCleaner와 OnyX 자세히 비교' },
    { href: '/vs/daisydisk', label: 'MacDiskCleaner와 DaisyDisk 비교' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '최고의 무료 Mac 클리너' },
  ],
}

export const vsDaisyDisk: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs DaisyDisk(2026): 디스크 지도 vs 안내형 클리너',
  metaDescription: 'DaisyDisk($9.99)는 디스크를 지도로 보여 주고 직접 삭제합니다. MacDiskCleaner는 불필요한 파일, 중복, 대용량 파일을 찾아 주고 무료 버전도 있습니다.',
  breadcrumb: 'vs. DaisyDisk',
  h1: 'MacDiskCleaner와 DaisyDisk 비교',
  lead: 'DaisyDisk는 디스크를 아름다운 지도로 그려 주고, 무엇을 삭제할지는 사용자가 정합니다. MacDiskCleaner는 불필요한 파일, 중복, 대용량 파일을 대신 찾아 주며 진짜 무료 버전이 있습니다.',
  columns: ['MacDiskCleaner', 'DaisyDisk'],
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '$9.99 한 번 결제'] },
    { label: '무료 사용 범위', values: ['모두 스캔 + 2 GB까지 정리', '체험판은 스캔만, 삭제 불가'] },
    { label: '대화형 디스크 지도', values: [false, true] },
    { label: '폴더 크기 탐색', values: ['Space Lens', true] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, false] },
    { label: '중복 파일 찾기', values: [true, false] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, '지도를 보며 직접'] },
    { label: '앱 제거(남은 파일까지 삭제)', values: ['Pro', false] },
    { label: '개발 데이터 정리(Xcode, node_modules 등)', values: [true, false] },
    { label: '삭제 전 파일 확인', values: [true, true] },
  ],
  tableNote: 'DaisyDisk 가격은 개발사 사이트 기준이며, 라이선스 하나로 개인 Mac 최대 5대까지 사용할 수 있습니다.',
  differencesTitle: '주요 차이점',
  differences: [
    {
      title: '둘러보기와 찾아 주기',
      text: 'DaisyDisk는 공간이 어디로 갔는지 보기에 가장 좋습니다. 방사형 지도에서 어느 폴더든 들어가 볼 수 있습니다. MacDiskCleaner는 대신 중복, 캐시, 오래된 다운로드, 개발 데이터처럼 특정한 낭비를 찾아 목록으로 보여 줍니다.',
    },
    {
      title: '정리 방식',
      text: 'DaisyDisk에서는 항목을 모아 직접 삭제합니다. MacDiskCleaner는 안전한 항목을 제안하고, 주의가 필요한 항목은 “Review first”(먼저 확인)로 표시하며, 모두 휴지통으로 옮깁니다.',
    },
    {
      title: '무료로 쓸 수 있는 범위',
      text: 'DaisyDisk 체험판은 스캔만 되고 삭제는 안 됩니다. MacDiskCleaner 무료 버전은 모두 스캔하고 기간 제한 없이 총 2 GB까지 정리합니다.',
    },
  ],
  deepDive: {
    title: 'DaisyDisk와 MacDiskCleaner 실제 사용',
    sections: [
      {
        h: 'DaisyDisk의 작동 방식',
        p: [
          '디스크를 고르면 DaisyDisk가 스캔해 방사형 지도를 그립니다. 각 고리는 폴더 단계, 각 조각의 크기는 차지하는 공간을 뜻하므로 지나치게 큰 폴더가 한눈에 보입니다. 클릭해 들어가고, 필요 없는 항목을 아래 수집함으로 끌어다 놓은 뒤 한꺼번에 삭제합니다.',
          '살펴보기에 훌륭한 방법입니다. 다만 판단은 모두 사용자의 몫입니다. DaisyDisk는 폴더가 40 GB라는 것은 보여 주지만 내용물을 지워도 안전한지는 알려 주지 않습니다.',
        ],
      },
      {
        h: 'MacDiskCleaner의 작동 방식',
        p: [
          'MacDiskCleaner는 보통 Mac을 채우는 낭비의 종류에서 출발해 직접 찾습니다. 중복은 파일 내용으로 비교하므로 이름을 바꾼 복사본도 찾습니다. 대용량 및 오래된 파일, 잊은 다운로드, 불필요한 파일과 캐시, Xcode DerivedData·시뮬레이터·node_modules 같은 개발 데이터가 각각 크기와 위치가 있는 목록으로 나옵니다.',
          '삭제한 항목은 먼저 휴지통으로 가고 “Recently Deleted”(최근 삭제된 항목)에서 복원할 수 있습니다. 폴더별로 보고 싶다면 Space Lens가 폴더를 크기순으로 보여 줍니다. 다만 방사형 지도는 아닙니다.',
        ],
      },
      {
        h: '각각의 아쉬운 점',
        p: [
          'DaisyDisk는 어떤 사진 두 장이 같은지, 어떤 캐시가 다시 만들어지는지 알려 주지 못하므로 보고 있는 것을 알아야 합니다. MacDiskCleaner에는 DaisyDisk 같은 지도가 없고, 무료 버전은 총 2 GB를 정리하면 멈춥니다. 스캔은 계속 무료입니다.',
        ],
      },
      {
        h: '시스템 데이터는 어떤가요?',
        p: [
          '두 앱 모두 그냥 열 수 없는 큰 ‘시스템 데이터’나 ‘숨겨진’ 용량을 보여 줍니다. 보통 캐시, 로그, Time Machine 로컬 스냅샷, 앱 지원 파일입니다. 어느 앱으로든 시스템 폴더를 무작정 삭제하면 안 됩니다. 무엇을 어떻게 지워야 안전한지는 시스템 데이터 가이드에서 설명합니다.',
        ],
      },
    ],
  },
  verdictTitle: '무엇을 선택해야 할까요?',
  verdicts: [
    { name: 'MacDiskCleaner', text: '중복, 불필요한 파일, 개발 캐시 같은 낭비를 앱이 찾아 안전하게 삭제해 주기를 원한다면 가장 좋습니다.' },
    { name: 'DaisyDisk', text: '디스크를 눈으로 살펴보는 것을 좋아하고 모든 것을 직접 결정하고 싶다면 가장 좋습니다.' },
  ],
  faq: [
    {
      q: 'DaisyDisk는 무엇이 다른가요?',
      a: 'DaisyDisk의 강점은 디스크를 보여 주는 대화형 방사형 지도입니다. 폴더를 눈으로 살펴보고 직접 삭제합니다. 중복, 불필요한 파일, 앱의 남은 파일을 자동으로 찾지는 않습니다.',
    },
    {
      q: '둘 다 쓸 수 있나요?',
      a: '물론입니다. DaisyDisk로 저장 공간을 살펴보고, 중복과 불필요한 파일 자동 찾기와 휴지통을 거치는 안전한 삭제는 MacDiskCleaner에 맡겨도 됩니다.',
    },
    {
      q: 'MacDiskCleaner에도 시각적인 분석이 있나요?',
      a: '네. Storage(저장 공간) 화면은 종류별 사용량을, Space Lens는 폴더를 크기순으로 보여 주어 안으로 들어가 볼 수 있습니다. DaisyDisk 같은 방사형 지도는 아닙니다.',
    },
    { q: 'DaisyDisk는 무료인가요?', a: '무료 체험판으로 디스크를 스캔할 수 있지만, 파일을 삭제하려면 $9.99 라이선스가 필요합니다.' },
    {
      q: 'DaisyDisk가 중복 파일을 찾나요?',
      a: '아니요. 폴더와 파일이 차지하는 공간은 보여 주지만 파일 내용을 비교하지는 않습니다. MacDiskCleaner는 내용으로 비교하므로 이름이 다른 복사본도 찾습니다.',
    },
    {
      q: 'DaisyDisk와 MacDiskCleaner 중 무엇이 더 좋나요?',
      a: '작업 방식에 따라 다릅니다. 디스크를 눈으로 살펴보고 모두 직접 결정하고 싶다면 DaisyDisk가 훌륭합니다. 중복, 불필요한 파일, 오래된 다운로드, 개발 데이터를 앱이 찾아 주기를 원한다면 MacDiskCleaner가 더 맞고, 무료로 써 볼 수 있습니다.',
    },
  ],
  ctaTitle: '낭비를 찾는 일은 MacDiskCleaner에 맡기세요',
  ctaText: '무료 다운로드. 중복, 불필요한 파일, 대용량 파일을 스캔 한 번으로.',
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Mac에서 대용량 파일 찾는 방법' },
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-mac-storage-cleaner-apps-2026', label: '최고의 Mac 저장 공간 정리 앱' },
    { href: '/clear-system-data-mac', label: 'Mac 시스템 데이터 줄이는 방법' },
  ],
}

export const vsOnyx: ComparisonCopy = {
  metaTitle: 'MacDiskCleaner vs OnyX(2026): 나에게 맞는 무료 Mac 클리너는?',
  metaDescription: 'OnyX와 MacDiskCleaner 비교: 숙련자용 무료 유지 관리 도구와, 중복·대용량 파일 찾기와 무료 버전이 있는 안내형 클리너.',
  breadcrumb: 'vs. OnyX',
  h1: 'MacDiskCleaner와 OnyX 비교',
  lead: 'OnyX는 기술에 자신 있는 사용자를 위한 무료의 강력한 유지 관리 도구입니다. MacDiskCleaner는 초보자도 쉬운 안내형이며, OnyX가 찾지 않는 중복 파일과 대용량 파일을 찾습니다.',
  columns: ['MacDiskCleaner', 'OnyX'],
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '무료'] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true] },
    { label: '중복 파일 찾기', values: [true, false] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, false] },
    { label: '폴더 크기 탐색', values: ['Space Lens', false] },
    { label: '앱 제거(남은 파일까지 삭제)', values: ['Pro', false] },
    { label: '개발 데이터 정리(Xcode, node_modules 등)', values: [true, false] },
    { label: '시작 항목 관리', values: ['Pro', false] },
    { label: '유지 관리 스크립트, Spotlight/Launch Services 재구성', values: [false, true] },
    { label: 'macOS 숨은 설정', values: [false, true] },
    { label: '최근 모든 macOS에 하나의 앱', values: [true, 'macOS 버전마다 별도 앱'] },
    { label: '삭제할 항목을 먼저 표시', values: [true, '일부'] },
  ],
  tableNote: 'OnyX는 Titanium Software가 개발하며 macOS 주요 버전마다 전용 버전을 제공합니다.',
  differencesTitle: '주요 차이점',
  differences: [
    {
      title: '목적',
      text: 'OnyX는 유지 관리 도구입니다. 스크립트를 실행하고, 데이터베이스와 색인을 다시 만들고, 캐시를 지우고, 숨은 설정을 바꿉니다. MacDiskCleaner는 ‘무엇이 내 공간을 쓰고 있을까?’에 답하고 이를 안전하게 삭제하도록 만들었습니다.',
    },
    {
      title: '공간 찾기',
      text: 'MacDiskCleaner는 중복, 대용량 및 오래된 파일, 오래된 다운로드, 개발 캐시, 앱의 남은 파일을 찾아 각각의 크기를 보여 줍니다. OnyX에는 중복이나 대용량 파일 찾기가 없습니다.',
    },
    {
      title: '맞는 사람',
      text: 'OnyX는 각 작업이 무엇인지 안다고 가정합니다. MacDiskCleaner는 모든 항목을 설명하고, 주의가 필요한 항목은 “Review first”(먼저 확인)로 표시하며, 모두 휴지통으로 옮깁니다.',
    },
  ],
  deepDive: {
    title: 'OnyX와 MacDiskCleaner 실제 사용',
    sections: [
      {
        h: 'OnyX가 잘하는 일',
        p: [
          'OnyX는 macOS 자체에 문제가 있을 때 빛을 발합니다. Spotlight가 파일을 찾지 못하면 색인을 다시 만들 수 있습니다. ‘다음으로 열기’ 메뉴에 앱이 중복되어 보이면 Launch Services 데이터베이스를 다시 만들 수 있습니다. macOS 유지 관리 작업을 실행하고, 시스템 및 사용자 캐시를 지우고, 시스템 설정에 없는 Finder, Dock, 스크린샷의 숨은 설정도 바꿀 수 있습니다.',
          'OnyX는 macOS 버전별로 만들어지므로 내 시스템에 맞는 버전을 다운로드하세요. 처음 실행하면 시동 디스크 구조를 검사할지 물어보고, 일부 작업은 관리자 암호나 재시동이 필요합니다.',
        ],
      },
      {
        h: 'MacDiskCleaner가 잘하는 일',
        p: [
          'MacDiskCleaner는 다른 질문에 답합니다. 무엇이 디스크를 채우고 있고, 무엇을 안전하게 지울 수 있을까? 스캔 한 번이면 종류별 사용량이 보이고, Space Lens는 폴더를 크기순으로 보여 줍니다. 중복 파일(이름뿐 아니라 내용으로 비교), 대용량 및 오래된 파일, 잊은 다운로드, 불필요한 파일과 캐시, Xcode DerivedData·시뮬레이터·node_modules 폴더 같은 개발 데이터를 각각의 화면에서 찾습니다.',
          '모든 항목은 삭제 전에 크기와 위치가 표시되고, 삭제한 파일은 먼저 휴지통으로 가므로 마음이 바뀌면 “Recently Deleted”(최근 삭제된 항목)에서 복원할 수 있습니다.',
        ],
      },
      {
        h: '캐시 정리에 대해',
        p: [
          '두 앱 모두 캐시를 지울 수 있지만, 캐시는 Mac을 쓰는 동안 다시 만들어집니다. 지우면 한동안 공간이 생기지만 직후에는 앱의 첫 실행이 조금 느려질 수 있습니다. 대부분의 Mac에서 더 큰 효과는 다른 곳에 있습니다. 중복된 사진과 비디오, 오래된 설치 파일과 디스크 이미지, 큰 다운로드, 개발 빌드 데이터입니다. MacDiskCleaner는 바로 여기에 집중합니다.',
        ],
      },
      {
        h: '둘 다 쓸 수 있나요?',
        p: [
          '네, 충돌하지 않습니다. 저장 공간이 부족할 때는 MacDiskCleaner를 쓰고, macOS의 무언가가 제대로 작동하지 않을 때를 위해 OnyX를 두는 것이 합리적입니다. 다만 두 앱에서 동시에 캐시를 정리하지는 마세요.',
        ],
      },
    ],
  },
  verdictTitle: '무엇을 선택해야 할까요?',
  verdicts: [
    { name: 'MacDiskCleaner', text: '안내형 스캔과 만료되지 않는 무료 버전으로 디스크 공간을 안전하게 되찾고 싶다면 가장 좋습니다.' },
    { name: 'OnyX', text: '무료로 직접 시스템을 유지 관리하고 설정을 바꾸고 싶고, 기술적인 옵션이 익숙하다면 가장 좋습니다.' },
  ],
  faq: [
    {
      q: 'OnyX는 안전한가요?',
      a: 'OnyX는 오래되고 잘 알려진 무료 도구입니다. 용도에 맞게 쓰면 안전하지만 각 작업을 이해한다고 가정하며, ‘이것은 지워도 안전합니다’라고 안내하는 화면은 없습니다.',
    },
    {
      q: 'OnyX가 중복이나 대용량 파일을 찾나요?',
      a: '아니요. OnyX는 유지 관리, 캐시 정리, 설정에 집중합니다. 중복과 대용량 파일을 찾으려면 MacDiskCleaner 같은 별도 도구가 필요합니다.',
    },
    { q: 'OnyX는 무료인가요?', a: '네, 무료입니다. 개발사인 Titanium Software에서만 다운로드하고 macOS 버전에 맞는 것을 고르세요.' },
    {
      q: 'OnyX가 무료인데 왜 MacDiskCleaner Pro에 돈을 내야 하나요?',
      a: '필요 없을 수도 있습니다. 무료 버전으로 모두 스캔하고 2 GB까지 정리할 수 있습니다. Pro($12.99 한 번 결제)는 한도를 없애고 안내형 앱 제거, 개인정보 클리너, 시작 항목 관리, 예약 스캔을 더합니다.',
    },
    {
      q: 'OnyX는 최신 macOS에서 작동하나요?',
      a: 'OnyX는 macOS 주요 버전마다 별도 버전을 내며, Apple이 새 macOS를 낸 뒤 시간이 지나서 나올 수도 있습니다. 개발사 사이트에서 내 Mac에 맞는 버전을 확인하세요. MacDiskCleaner는 macOS 12 Monterey 이상에서 쓰는 하나의 앱입니다.',
    },
    {
      q: '같은 Mac에서 OnyX와 MacDiskCleaner를 함께 쓸 수 있나요?',
      a: '네, 충돌하지 않습니다. 공간을 차지하는 항목을 찾아 삭제할 때는 MacDiskCleaner를, 가끔 필요한 시스템 유지 관리에는 OnyX를 쓰세요. 두 앱에서 동시에 캐시를 정리하지는 마세요.',
    },
  ],
  ctaTitle: 'OnyX가 보여 주지 못하는 것을 확인하세요',
  ctaText: '무료 다운로드. 중복, 대용량 파일, 앱의 남은 파일을 스캔 한 번으로 찾습니다.',
  related: [
    { href: '/vs/cleanmymac', label: 'MacDiskCleaner vs CleanMyMac vs OnyX' },
    { href: '/blog/best-free-mac-cleaner-apps-2026', label: '최고의 무료 Mac 클리너' },
    { href: '/blog/how-to-clean-junk-files-mac', label: 'Mac에서 불필요한 파일을 정리하는 방법' },
  ],
}
