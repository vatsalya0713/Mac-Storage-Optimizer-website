import type { ToolCopy } from '@/content/pages/tools/types'

export const largeFileFinderCopy: ToolCopy = {
  metaTitle: 'Mac 대용량 파일 찾기 — 큰 파일을 빠르게 | MacDiskCleaner',
  metaDescription: 'Mac에서 가장 큰 파일을 몇 초 만에 찾으세요. 100 MB, 500 MB, 1 GB, 5 GB로 거르고, 열지 않는 오래된 파일을 찾아 안전하게 휴지통으로 옮기세요.',
  keywords: ['맥 대용량 파일 찾기', '맥 큰 파일 찾기', '맥북 용량 큰 파일 찾기', '맥 가장 큰 파일', '맥 파일 크기로 검색', '맥 대용량 파일 삭제', '맥 오래된 파일 정리'],
  breadcrumb: '대용량 파일 찾기',
  h1: 'Mac에 숨어 있는',
  h1Accent: '가장 큰 파일을 찾으세요.',
  lead: 'Mac을 채우는 것은 대개 오래된 비디오, 디스크 이미지, 압축 파일, 잊은 다운로드입니다. MacDiskCleaner는 대용량 파일을 크기순으로, 몇 달 동안 열지 않은 파일과 함께 보여 주므로 몇 번의 클릭으로 수 GB를 확보할 수 있습니다.',
  heroPoints: ['무료 스캔', '최대 5 GB 크기 필터', '오래된 파일 찾기', '먼저 휴지통으로'],
  imageAlt: 'Mac의 가장 큰 파일을 크기순으로 보여 주는 MacDiskCleaner 대용량 파일 찾기',
  whatIsTitle: '대용량 파일 찾기란?',
  whatIsText: 'Mac을 스캔해 정한 크기를 넘는 파일을 큰 순서로, 위치와 함께 보여 주는 도구입니다. 큰 파일 몇 개가 작은 파일 수천 개보다 공간을 더 차지하는 경우가 많으므로 저장 공간을 확보하는 가장 빠른 방법입니다.',
  featuresTitle: '큰 파일을 몇 초 만에',
  featuresLead: '삭제할 가치가 있는 파일부터 보세요.',
  features: [
    { title: '크기 필터', text: '100 MB, 500 MB, 1 GB, 5 GB가 넘는 파일을 큰 순서로 표시합니다.' },
    { title: '오래된 파일', text: '오랫동안 열지 않은 파일을 30일부터 1년까지 원하는 기간으로 볼 수 있습니다.' },
    {
      title: '말로 하는 검색',
      text: '“2 GB 초과 비디오”나 “1년이 넘은 zip”라고 입력하면 바로 목록이 나옵니다.',
    },
    { title: 'Space Lens 지도', text: '큰 파일이 폴더 어디에 있는지 사용 공간별 색상 지도로 확인하세요.' },
    { title: '열기 또는 위치 보기', text: '삭제하기 전에 파일을 열거나 Finder에서 볼 수 있습니다.' },
    { title: '먼저 휴지통으로', text: '삭제한 파일은 휴지통으로 가므로, 비우기 전까지는 되돌려 놓을 수 있습니다.' },
  ],
  stepsTitle: '3단계로 대용량 파일 찾아 삭제하기',
  steps: [
    { title: '스캔', text: '홈 폴더나 선택한 폴더를 스캔하세요.' },
    { title: '필터', text: '크기를 골라 큰 파일부터 보거나 “Old Files”(오래된 파일)로 전환하세요.' },
    { title: '삭제', text: '필요 없는 파일을 휴지통으로 옮겨 공간을 되찾으세요.' },
  ],
  compareTitle: 'MacDiskCleaner와 대용량 파일을 찾는 다른 방법',
  compareLead: '사람들이 가장 많이 비교하는 앱이 큰 파일을 어떻게 찾는지 비교했습니다.',
  rows: [
    { label: '가격', values: ['무료 버전 + Pro $12.99 한 번 결제', '구독(연 약 $39.95부터)', '무료', '$9.99 한 번 결제'] },
    { label: '대용량 및 오래된 파일 찾기', values: [true, true, false, '지도를 보며 직접'] },
    { label: '폴더 시각 지도', values: [true, true, false, true] },
    { label: '중복 파일 찾기', values: [true, true, false, false] },
    { label: '불필요한 파일 및 캐시 정리', values: [true, true, true, false] },
    { label: '무료 사용 범위', values: ['전체 스캔 + 2 GB 정리, 기간 제한 없음', '7일 체험판', '완전 무료', '체험판은 스캔만, 삭제 불가'] },
  ],
  faq: [
    {
      q: 'Mac에서 대용량 파일을 어떻게 찾나요?',
      a: 'Finder에서 ⌘F를 누르고 종류 → 기타 → 파일 크기를 고른 뒤 1 GB보다 큰 조건을 설정하세요. 시스템 설정 → 일반 → 저장 공간 → 문서에서도 큰 파일을 볼 수 있습니다. MacDiskCleaner는 Mac 전체의 대용량 파일을 한곳에 큰 순서로 보여 줍니다.',
    },
    {
      q: '어떤 대용량 파일을 삭제해도 안전한가요?',
      a: '오래된 설치 파일(.dmg, .pkg), 이미 압축을 푼 파일, 다 본 비디오, 오래된 iPhone 백업은 대개 안전합니다. 시스템 폴더와 앱 안의 파일은 피하세요. MacDiskCleaner가 이런 파일은 차단합니다.',
    },
    {
      q: '대용량 파일 찾기는 무료인가요?',
      a: '네, 찾는 것은 무료입니다. 대용량 및 오래된 파일 스캔과 목록 보기는 기간 제한 없이 무료입니다. 목록에서 대용량 파일을 휴지통으로 옮기는 기능은 Pro($12.99 한 번 결제)에 포함됩니다. 오래된 파일은 무료 2 GB 정리 한도에 포함됩니다.',
    },
    {
      q: '대용량 파일 삭제를 취소할 수 있나요?',
      a: '네. MacDiskCleaner는 파일을 휴지통으로 옮깁니다. 비우기 전까지 “Recently Deleted”(최근 삭제된 항목) 화면이나 Finder 휴지통에서 되돌려 놓을 수 있습니다.',
    },
    {
      q: '일부 폴더가 왜 보이지 않나요?',
      a: '전체 디스크 접근 권한을 허용하기 전까지 macOS가 일부 폴더를 보호합니다. 데스크탑, 문서, 다운로드를 포함하려면 시스템 설정 → 개인정보 보호 및 보안 → 전체 디스크 접근 권한에서 허용하세요.',
    },
  ],
  related: [
    { href: '/blog/find-delete-large-files-mac', label: 'Mac에서 대용량 파일을 찾아 삭제하는 방법' },
    { href: '/disk-space-analyzer-mac', label: 'Mac 디스크 공간 분석' },
    { href: '/duplicate-file-finder-mac', label: 'Mac 중복 파일 찾기' },
    { href: '/blog/mac-running-out-of-storage-fix-guide', label: 'Mac 저장 공간이 부족할 때 해결 방법' },
  ],
  ctaTitle: '가장 큰 파일을 찾으세요',
  ctaText: '무료로 다운로드하고 Mac에서 가장 큰 파일을 몇 초 만에 확인하세요.',
}
