import { StrategyCategory, ImprovementItem, RoadmapStep } from './types';

export const KPI_DATA = [
  { name: '신규 사업자', value: 100, unit: '명', target: 100 },
  { name: 'Daily 접속', value: 85, unit: '%', target: 100 },
  { name: '재구매율', value: 60, unit: '%', target: 80 },
];

export const STRATEGIES: StrategyCategory[] = [
  {
    id: 'A',
    title: '검색 및 유입 극대화',
    subtitle: 'SA & SEO Strategy',
    colorClass: 'bg-emerald-900 text-white',
    iconName: 'Search',
    items: [
      { title: '네이버 파워링크', description: '메인 키워드 선점 및 즉각적인 트래픽 유입' },
      { title: '구글 파워링크', description: '타겟 확장 및 정교한 리마케팅 재방문 유도' },
      { title: '네이버 브랜드 검색', description: '신뢰도 구축 및 최적화된 브랜드 이미지 노출' },
      { title: '네이버 상위노출', description: '핵심 키워드 검색 시 최상단 점유율 확보' },
      { title: '사이트 SEO 최적화', description: '메타 태그 및 키워드 작업으로 자연 유입 증대' },
    ],
  },
  {
    id: 'B',
    title: '커뮤니티 침투 및 바이럴',
    subtitle: 'Viral Marketing',
    colorClass: 'bg-[#d4af37] text-black',
    iconName: 'Share2',
    items: [
      { title: '커뮤니티(카페) 배포', description: '미용인 밀집 카페 타겟 접점 확보' },
      { title: '네이버 밴드 운영', description: '원장/디자이너 대상 폐쇄형 커뮤니티 구축' },
      { title: '공식 블로그 운영', description: '전문성을 보여줄 수 있는 정보성 콘텐츠 발행' },
      { title: '블로그 배포', description: '단기간 내 검색 결과 점유를 위한 집중 배포' },
      { title: '지식인 답변 대응', description: '전문 Q&A 대응을 통한 신뢰 기반 유입' },
    ],
  },
  {
    id: 'C',
    title: '브랜딩 및 권위 구축',
    subtitle: 'PR & Branding',
    colorClass: 'bg-purple-900 text-white',
    iconName: 'Award',
    items: [
      { title: '언론보도', description: '보도자료 송출로 공신력 및 신뢰도 확보' },
      { title: '브랜드 대상 활용', description: '공식 인증 타이틀 획득 및 마케팅 활용' },
      { title: 'AI 기반 디자인', description: '나노바나나 등 AI 툴 활용 고퀄리티 비주얼' },
      { title: '유튜브 콘텐츠', description: '제품 시연 및 미용 실무 팁 영상 브랜딩' },
    ],
  },
  {
    id: 'D',
    title: '채널 확장 및 이벤트',
    subtitle: 'Expansion',
    colorClass: 'bg-slate-800 text-white',
    iconName: 'TrendingUp',
    items: [
      { title: '카카오톡 채널', description: '상담 및 알림톡을 통한 고객 관리(CRM)' },
      { title: '공식 인스타그램', description: '트렌디한 콘텐츠 및 사이트 연동 이벤트' },
      { title: '스마트스토어 운영', description: '외부 채널 확보 및 자사몰 전환 유도' },
      { title: '오픈마켓 입점', description: '판매 접점 다각화 및 신규 고객 발굴' },
    ],
  },
];

export const IMPROVEMENTS: ImprovementItem[] = [
  { title: '가입 프로세스 최적화', description: '이탈 최소화를 위한 직관적인 동선 재구성', iconName: 'UserCheck' },
  { title: '브랜드 경쟁력 부각', description: '독점 혜택 및 공급 안정성 강조 메인 기획', iconName: 'Star' },
  { title: '전문가 전용관', description: '원장님 전용 혜택 페이지로 소속감 부여', iconName: 'Key' },
  { title: 'SEO 키워드 배치', description: "'미용재료', '도매' 등 핵심 키워드 전략적 삽입", iconName: 'Search' },
  { title: '어드민 인증 개선', description: '사업자 승인 절차 효율화로 즉시 구매 환경', iconName: 'ShieldCheck' },
  { title: '구인구직/정보 신설', description: '트렌드 레시피, 경영 팁 등 체류 시간 극대화', iconName: 'BookOpen' },
  { title: '플로팅 상담 버튼', description: '카카오톡/톡톡 상시 노출로 즉각 대응', iconName: 'MessageCircle' },
  { title: 'CS 카테고리 고도화', description: 'FAQ/Q&A 세분화로 운영 효율화', iconName: 'Headphones' },
];

export const ROADMAP: RoadmapStep[] = [
  {
    month: '1 Month',
    phase: 'Setup & Foundation',
    tasks: ['사이트 개편 및 UI/UX 고도화', '광고 채널 세팅 (SA/DA)', '프리미엄 체험 상품 소싱 확정'],
  },
  {
    month: '2 Month',
    phase: 'Growth & Viral',
    tasks: ['커뮤니티 바이럴 확산', '미용 실무 콘텐츠 정기 업로드', '블로그/SNS 채널 활성화'],
  },
  {
    month: '3 Month',
    phase: 'Expansion & Stabilize',
    tasks: ['구인구직 섹션 정식 런칭', '가입자 100명 목표 달성', '매출 성과 분석 및 전략 수정'],
  },
];