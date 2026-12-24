import type {
  ExecRequestItem,
  MemberItem,
  NoticeItem,
  PromptPost,
  ReportItem,
} from '../types/aiPickTypes';

export const INITIAL_POSTS: PromptPost[] = [
  {
    id: 'p1',
    category: '텍스트',
    title: '기획서 핵심 요약 및 3단 구조화 프롬프트',
    author: '김기획',
    rating: 4.9,
    ratingCount: 38,
    views: 420,
    prompt:
      '당신은 10년 차 IT 서비스 기획자입니다.\n아래 문서를 [1. 목적 / 2. 핵심 기능 / 3. 기대 효과] 3단 표로 요약해 주세요.\n- 불필요한 수식어 제거\n- 각 항목 3줄 이내',
    output:
      '1. 목적: 검증된 AI 프롬프트와 실행 결과물을 공유하는 커뮤니티 구축\n2. 핵심 기능: 카테고리 게시판, 별점 랭킹, 대리 실행 신청, 즐겨찾기/팔로우\n3. 기대 효과: 초보자 시행착오 감소 및 양질의 프롬프트 생태계 활성화',
  },
  {
    id: 'p2',
    category: '이미지',
    title: '스튜디오 제품 누끼 & 소프트 라이팅 생성',
    author: '박디자인',
    rating: 4.8,
    ratingCount: 24,
    views: 315,
    prompt:
      'Minimalist studio product photography, soft diffused key light, clean pastel backdrop, 85mm lens, ultra sharp texture --ar 1:1',
    output:
      '[이미지 결과물 프리뷰]\n해상도: 1024x1024 | 배경: 파스텔 스튜디오 | 조명: 소프트 디퓨즈 라이트 적용 완료',
  },
  {
    id: 'p3',
    category: '영상·오디오',
    title: '30초 숏폼 내레이션 스크립트 & 컷 분할',
    author: '이영상',
    rating: 4.6,
    ratingCount: 15,
    views: 198,
    prompt:
      '주제: AI-Pick 서비스 소개\n30초 분량의 숏폼 영상용 5컷 내레이션과 화면 자막을 시간대별로 작성해 주세요.',
    output: null, // 결과물 미등록 -> 실행 신청 테스트 가능!
    execRequested: true,
  },
  {
    id: 'p4',
    category: '코드',
    title: 'React + TypeScript 커스텀 훅 리팩토링',
    author: '최개발',
    rating: 5.0,
    ratingCount: 51,
    views: 610,
    prompt:
      '다음 React 컴포넌트의 fetch 로직을 제네릭 커스텀 훅(useFetch<T>)으로 분리하고 로딩/에러 상태를 함께 반환하도록 작성해 주세요.',
    output:
      'export function useFetch<T>(url: string) {\n  const [data, setData] = useState<T | null>(null);\n  const [loading, setLoading] = useState(true);\n  ...\n}',
  },
];

export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    title: 'AI-Pick 베타 서비스 오픈 안내',
    type: '공지',
    date: '2026-12-23',
    content: '프롬프트 공유 및 실행 결과물 확인 플랫폼 AI-Pick 베타가 오픈되었습니다.',
  },
  {
    id: 'n2',
    title: '우수 프롬프트 크리에이터 선정 이벤트',
    type: '이벤트',
    date: '2026-12-23',
    content: '별점 4.5 이상 프롬프트를 3건 이상 등록한 크리에이터에게 특별 배지를 지급합니다.',
  },
];

export const INITIAL_MEMBERS: MemberItem[] = [
  { id: 'm1', name: '김기획', role: '크리에이터', status: '정상' },
  { id: 'm2', name: '박디자인', role: '크리에이터', status: '정상' },
  { id: 'm3', name: '이영상', role: '일반회원', status: '정상' },
  { id: 'm4', name: '관리자01', role: '관리자', status: '정상' },
];

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'r1',
    postId: 'p3',
    postTitle: '30초 숏폼 내레이션 스크립트 & 컷 분할',
    reason: '결과물 미첨부 테스트 신고',
    status: '대기',
  },
];

export const INITIAL_EXEC_REQUESTS: ExecRequestItem[] = [
  {
    id: 'e1',
    postId: 'p3',
    postTitle: '30초 숏폼 내레이션 스크립트 & 컷 분할',
    requester: '이영상',
    status: '대기',
  },
];

export interface GuideItem {
  id: string;
  title: string;
  desc: string;
  example: string;
}

export const GUIDE_SECTIONS: GuideItem[] = [
  {
    id: 'g1',
    title: '1. 역할(Role) 지정하기',
    desc: 'AI에게 구체적인 전문가 페르소나를 부여하면 답변의 깊이와 어조가 일관됩니다.',
    example: '예: "당신은 10년 차 IT 서비스 기획자입니다."',
  },
  {
    id: 'g2',
    title: '2. 출력 형식(Format) 명시하기',
    desc: '표, JSON, 마크다운 목록 등 원하는 결과물 구조를 명확히 적어주세요.',
    example: '예: "[목적 / 핵심 기능 / 기대 효과] 3단 표로 정리해 주세요."',
  },
  {
    id: 'g3',
    title: '3. 제약 조건(Constraints) 추가하기',
    desc: '글자 수 제한, 제외할 표현, 톤앤매너를 지정해 품질을 높입니다.',
    example: '예: "불필요한 수식어는 제거하고 각 항목 3줄 이내로 작성하세요."',
  },
];
