// AI-Pick Shared Mock Dataset (PPT 기획서 기반)
window.AI_PICK_DATA = {
  brand: {
    name: "AI-Pick",
    subtitle: "AI 프롬프트 공유 및 결과물 제공 플랫폼",
    tagline: "나에게 딱 맞는 검증된 프롬프트를 고르다 (Pick) — 실행 결과물 공유와 크리에이터 커뮤니티",
    date: "2026. 12"
  },
  categories: [
    { id: "all", label: "전체", count: 8 },
    { id: "텍스트", label: "텍스트", count: 2 },
    { id: "이미지", label: "이미지", count: 2 },
    { id: "영상·오디오", label: "영상·오디오", count: 2 },
    { id: "코드", label: "코드", count: 2 }
  ],
  prompts: [
    {
      id: 101,
      title: "B2B SaaS 투자유치 IR 피치덱 10장 스토리라인 자동 생성기",
      category: "텍스트",
      model: "Claude 3.5 Sonnet",
      author: "김민서",
      authorHandle: "@minseo_pm",
      authorBadge: "Master Picker",
      authorFollowers: 1420,
      rating: 4.9,
      ratingCount: 318,
      bookmarks: 892,
      views: 6420,
      createdAt: "2시간 전",
      hasOutput: true,
      verified: true,
      tags: ["기획서", "IR", "스타트업", "문서작성"],
      promptText: `당신은 시드~시리즈A 스타트업 전문 VC 심사역이자 IR 컨설턴트입니다.\n아래 [서비스 정보]를 바탕으로 투자자의 시선을 사로잡는 10장 분량의 IR 피치덱 구성을 작성하세요.\n\n[제약 조건]\n1. 각 슬라이드는 (핵심 메시지 1줄 / 근거 데이터 / 시각자료 제안) 3단 구조로 출력\n2. 1~3장: 문제 정의 & 시장 규모(TAM/SAM/SOM)\n3. 4~7장: 솔루션, 차별점, 트랙션, 비즈니스 모델\n4. 8~10장: 로드맵, 팀 역량, 투자금 사용 계획\n\n[서비스 정보]: {여기에 서비스 한 줄 소개 입력}`,
      outputType: "text",
      outputTitle: "실행 결과물 미리보기 — AI-Pick IR 피치덱 발췌",
      outputContent: `[Slide 01 · Hook] "프롬프트는 넘치지만, 검증된 결과물은 없다"\n• 핵심 메시지: 생성형 AI 사용자의 73%가 원하는 결과를 얻기까지 평균 6.4회 재질문\n• 시각자료: 사용자 시행착오 시간 손실 인포그래픽\n\n[Slide 04 · Solution] "프롬프트 + 실제 결과물 + 대리 실행의 결합"\n• 차별점: 초보자도 결과물을 먼저 보고 검증된 프롬프트를 1클릭 Pick\n• 핵심 KPI: 초기 리텐션 48%, 크리에이터 재업로드율 62%`
    },
    {
      id: 102,
      title: "스튜디오 매크로 제품 사진 — 미니멀 유리 코스메틱 조명 세팅",
      category: "이미지",
      model: "Midjourney v6.1",
      author: "박서연",
      authorHandle: "@sy_visual",
      authorBadge: "Visual Pro",
      authorFollowers: 2180,
      rating: 4.95,
      ratingCount: 512,
      bookmarks: 1540,
      views: 11200,
      createdAt: "5시간 전",
      hasOutput: true,
      verified: true,
      tags: ["제품사진", "광고", "미니멀", "조명"],
      promptText: `Commercial luxury skincare glass serum bottle resting on wet travertine stone, morning caustic light reflections through crystal water ripples, soft diffused studio softbox lighting, subtle mint and warm champagne palette, shot on Hasselblad X2D 100C, 90mm macro lens, f/4, ultra crisp typography-free editorial composition --ar 4:5 --stylize 250 --v 6.1`,
      outputType: "image",
      outputTitle: "Midjourney v6.1 렌더링 결과물 (4:5 · Upscaled 2x)",
      outputVisual: {
        gradient: "linear-gradient(135deg, #d8f3dc 0%, #f8edeb 45%, #fae1dd 75%, #cdeac0 100%)",
        accent: "#2d6a4f",
        label: "STUDIO MACRO · 4:5 RENDER",
        caption: "자연 채광 커스틱 반사 + 트래버틴 질감 98% 일치"
      }
    },
    {
      id: 103,
      title: "React + TypeScript 클린 아키텍처 커스텀 훅 & 에러 바운더리 리팩토링",
      category: "코드",
      model: "GPT-4o",
      author: "이도현",
      authorHandle: "@dohyun_dev",
      authorBadge: "Code Architect",
      authorFollowers: 980,
      rating: 4.8,
      ratingCount: 204,
      bookmarks: 745,
      views: 5190,
      createdAt: "어제",
      hasOutput: true,
      verified: true,
      tags: ["React", "TypeScript", "리팩토링", "클린코드"],
      promptText: `다음 React 컴포넌트의 비동기 데이터 페칭 로직을 TanStack Query v5 스타일의 커스텀 훅으로 분리해 주세요.\n- 요구사항: Strict TypeScript 타입 추론, 낙관적 업데이트(Optimistic UI), 재시도(exponential backoff), 접근성(aria-live) 에러 상태 포함\n- 출력 형식: 1) 개선 포인트 요약 2) 분리된 훅 코드 3) 단위 테스트(Vitest) 예시`,
      outputType: "code",
      outputTitle: "실행 결과물 — usePromptRating.ts",
      outputContent: `export function usePromptRating(promptId: string) {\n  const queryClient = useQueryClient();\n  return useMutation({\n    mutationFn: (score: 1 | 2 | 3 | 4 | 5) =>\n      api.post(\`/prompts/\${promptId}/rate\`, { score }),\n    onMutate: async (score) => {\n      await queryClient.cancelQueries({ queryKey: ['prompt', promptId] });\n      const prev = queryClient.getQueryData(['prompt', promptId]);\n      // 낙관적 평균 별점 즉시 반영\n      return { prev };\n    },\n    retry: 2,\n  });\n}`
    },
    {
      id: 104,
      title: "시네마틱 서울 야경 드론 하이퍼랩스 & 앰비언트 신스 BGM 프롬프트",
      category: "영상·오디오",
      model: "Sora + Suno v4",
      author: "정우진",
      authorHandle: "@woojin_film",
      authorBadge: "Motion Director",
      authorFollowers: 1750,
      rating: 4.85,
      ratingCount: 169,
      bookmarks: 610,
      views: 4830,
      createdAt: "1일 전",
      hasOutput: true,
      verified: true,
      tags: ["드론영상", "하이퍼랩스", "BGM", "시네마틱"],
      promptText: `[Video - Sora]\nSweeping low-altitude FPV drone shot gliding over rainy Euljiro and Namsan skyline at blue hour, neon Korean signage reflecting on wet asphalt, smooth hyperlapse transition into starry night, anamorphic lens flare, 24fps film grain.\n\n[Audio - Suno]\nLo-fi ambient synthwave, warm Rhodes chords, subtle city rain texture, 88 BPM, instrumental only.`,
      outputType: "media",
      outputTitle: "실행 결과물 — 12초 4K 프리뷰 + 88BPM 오디오 트랙",
      outputVisual: {
        gradient: "linear-gradient(135deg, #0f172a 0%, #312e81 50%, #ec4899 100%)",
        accent: "#38bdf8",
        label: "00:12 · 4K 24FPS + AUDIO",
        caption: "네온 아스팔트 반사 + 빗소리 신스 웨이브 싱크 완료"
      }
    },
    {
      id: 105,
      title: "고해상도 아이소메트릭 3D 핀테크 앱 아이콘 12종 일괄 생성 세트",
      category: "이미지",
      model: "Flux.1 Pro",
      author: "최유나",
      authorHandle: "@yuna_3d",
      authorBadge: "Rising Creator",
      authorFollowers: 640,
      rating: 4.7,
      ratingCount: 94,
      bookmarks: 412,
      views: 2940,
      createdAt: "2일 전",
      hasOutput: false,
      verified: false,
      tags: ["3D아이콘", "아이소메트릭", "UI디자인", "Flux"],
      promptText: `3D isometric clay & frosted glass icon of a {아이콘 주제: 지갑/보안방패/차트}, soft studio lighting, pastel cobalt blue and emerald mint accents, smooth rounded bevels, pure white background #FFFFFF, Blender Cycles render, clean minimal UI asset style`,
      outputType: "pending",
      outputTitle: "결과물 미등록 — 관리자 대리 실행 신청 가능",
      outputContent: "작성자가 프롬프트만 등록한 게시물입니다. 유료 AI 모델이 없거나 직접 실행이 어렵다면 [프롬프트 대리 실행 신청]을 통해 관리자에게 결과물 생성을 요청할 수 있습니다."
    },
    {
      id: 106,
      title: "고객 CS VOC 1,000건 자동 감성 분류 및 주간 리포트 요약 템플릿",
      category: "텍스트",
      model: "Gemini 2.5 Pro",
      author: "한지훈",
      authorHandle: "@jihoon_ops",
      authorBadge: "Data Picker",
      authorFollowers: 820,
      rating: 4.75,
      ratingCount: 142,
      bookmarks: 528,
      views: 3810,
      createdAt: "2일 전",
      hasOutput: true,
      verified: true,
      tags: ["데이터분석", "VOC", "리포트", "업무자동화"],
      promptText: `첨부된 고객 문의 내역을 아래 5개 카테고리(결제/배송/UX불편/기능요청/칭찬)로 분류하고, 긴급도(상/중/하)와 감성 점수(-1.0~+1.0)를 JSON 및 마크다운 요약표로 출력하세요. 마지막에 이번 주 제품팀이 최우선 해결해야 할 Top 3 액션 아이템을 제시하세요.`,
      outputType: "text",
      outputTitle: "실행 결과물 — 주간 VOC 자동 분류 요약",
      outputContent: `• 총 분석 건수: 1,024건 (긍정 41% / 중립 34% / 부정 25%)\n• 최우선 이슈 #1 [UX불편 · 긴급]: 모바일 즐겨찾기 동기화 지연 (87건, 전주 대비 +140%)\n• 최우선 이슈 #2 [기능요청 · 높음]: 프롬프트 변수 자동 입력 폼 지원 요청 (64건)`
    },
    {
      id: 107,
      title: "SQL 쿼리 성능 병목 진단 및 복합 인덱스 자동 추천 어시스턴트",
      category: "코드",
      model: "Claude 3.5 Sonnet",
      author: "오준석",
      authorHandle: "@junseok_db",
      authorBadge: "DB Specialist",
      authorFollowers: 1150,
      rating: 4.9,
      ratingCount: 231,
      bookmarks: 904,
      views: 5720,
      createdAt: "3일 전",
      hasOutput: true,
      verified: true,
      tags: ["PostgreSQL", "SQL튜닝", "인덱스", "백엔드"],
      promptText: `PostgreSQL 16 DBA 관점에서 아래 EXPLAIN ANALYZE 실행 계획과 테이블 스키마를 분석하세요.\n1. Full Table Scan 및 Nested Loop 병목 지점 특정\n2. 카디널리티를 고려한 최적 복합 인덱스 DDL 제안\n3. 개선 전/후 예상 응답 시간 비교`,
      outputType: "code",
      outputTitle: "실행 결과물 — 인덱스 최적화 DDL",
      outputContent: `-- 기존 Seq Scan (482ms) -> Index Only Scan (3.4ms)\nCREATE INDEX CONCURRENTLY idx_prompts_cat_rating\nON prompts (category_id, avg_rating DESC, created_at DESC)\nWHERE status = 'PUBLISHED';\n-- 예상 성능 개선: 약 141x 향상`
    },
    {
      id: 108,
      title: "유튜브 쇼츠 15초 내레이션 + 자막 타이밍 + 효과음 큐시트 생성기",
      category: "영상·오디오",
      model: "GPT-4o + ElevenLabs",
      author: "윤하린",
      authorHandle: "@harin_tube",
      authorBadge: "Shorts Creator",
      authorFollowers: 1340,
      rating: 4.65,
      ratingCount: 118,
      bookmarks: 470,
      views: 3420,
      createdAt: "4일 전",
      hasOutput: false,
      verified: false,
      tags: ["쇼츠", "내레이션", "큐시트", "ElevenLabs"],
      promptText: `주제 [{주제}]로 15초 유튜브 쇼츠 대본을 작성하세요.\n- 0~3초: 이탈 방지 충격 후킹 멘트\n- 3~12초: 3단계 핵심 정보 (문장당 12자 이내)\n- 12~15초: 댓글 유도 CTA\n- 각 타임스탬프별 [화면 연출], [효과음 SFX], [TTS 톤] 태그를 포함하세요.`,
      outputType: "pending",
      outputTitle: "결과물 미등록 — 대리 실행 신청 대기 가능",
      outputContent: "아직 음성·영상 샘플이 등록되지 않았습니다. 대리 실행을 신청하면 관리자가 ElevenLabs 음성 샘플과 큐시트 결과물을 회신해 드립니다."
    }
  ],
  guides: [
    {
      step: "01",
      title: "역할(Role)과 맥락 명확히 지정하기",
      desc: "단순 질문보다 '10년 차 B2B 마케터'처럼 구체적 페르소나를 부여하면 품질이 2배 이상 올라갑니다.",
      example: "Bad: 홍보글 써줘 → Good: 2030 직장인 대상 SaaS 런칭 인스타 카피 3안 작성해줘"
    },
    {
      step: "02",
      title: "출력 형식(Format)과 제약 조건 걸기",
      desc: "표, JSON, 마크다운, 글자 수 제한 등 원하는 결과물 구조를 명시하세요.",
      example: "마크다운 표 형식, 각 항목 50자 이내, 전문 용어 배제"
    },
    {
      step: "03",
      title: "실행 결과물을 함께 등록해 신뢰도 높이기",
      desc: "AI-Pick에서는 실제 실행 결과물을 첨부한 프롬프트가 평균 별점 +0.7점, 즐겨찾기 3.4배 높습니다.",
      example: "프롬프트(필수) + 결과물 스크린샷/텍스트(선택)"
    },
    {
      step: "04",
      title: "유료 모델이 없다면 '대리 실행 신청' 활용",
      desc: "결과물이 없는 게시물에서 [대리 실행 신청]을 누르면 관리자가 직접 실행 후 결과물을 회신합니다.",
      example: "FLOW 02: 실행 신청 접수 → 관리자 대리 실행 → 결과물 등록·회신"
    }
  ],
  notices: [
    { id: 1, type: "이벤트", title: "[12월 챌린지] 올해의 베스트 AI 프롬프트 어워즈 — 총 상금 300만원", date: "2026.12.20", pinned: true },
    { id: 2, type: "공지", title: "AI-Pick v1.2 업데이트: 프롬프트 대리 실행 신청 평균 처리시간 2시간 단축", date: "2026.12.16", pinned: true },
    { id: 3, type: "안내", title: "커뮤니티 신고 및 블라인드 처리 기준 개정 안내 (저작권·유해 프롬프트)", date: "2026.12.10", pinned: false },
    { id: 4, type: "이벤트", title: "첫 프롬프트 + 결과물 등록 시 'Verified Picker' 프로필 뱃지 증정", date: "2026.12.04", pinned: false }
  ],
  admin: {
    stats: {
      totalUsers: 12480,
      pendingProxy: 14,
      pendingReports: 5,
      todayPrompts: 186
    },
    proxyRequests: [
      { id: "REQ-2041", promptTitle: "고해상도 아이소메트릭 3D 핀테크 앱 아이콘 12종", requester: "박준영", model: "Flux.1 Pro", requestedAt: "18분 전", status: "대기중" },
      { id: "REQ-2040", promptTitle: "유튜브 쇼츠 15초 내레이션 + 효과음 큐시트", requester: "김수빈", model: "ElevenLabs", requestedAt: "42분 전", status: "실행중" },
      { id: "REQ-2039", promptTitle: "법률 계약서 독소조항 자동 검토 프롬프트", requester: "이현우", model: "Claude 3.5", requestedAt: "2시간 전", status: "회신완료" }
    ],
    reports: [
      { id: "RPT-882", targetTitle: "무료 유료계정 우회 프롬프트 공유", reporter: "최민지", reason: "부적절/정책위반", date: "35분 전", status: "검토중" },
      { id: "RPT-881", targetTitle: "광고성 외부 링크 도배 게시글", reporter: "정다은", reason: "스팸/광고", date: "3시간 전", status: "블라인드" },
      { id: "RPT-880", targetTitle: "출처 미표기 타인 프롬프트 무단 복제", reporter: "박서연", reason: "저작권 침해", date: "어제", status: "삭제완료" }
    ],
    members: [
      { name: "박서연", handle: "@sy_visual", role: "크리에이터", prompts: 42, rating: 4.95, status: "정상" },
      { name: "김민서", handle: "@minseo_pm", role: "크리에이터", prompts: 31, rating: 4.90, status: "정상" },
      { name: "user_spam99", handle: "@spam99", role: "일반회원", prompts: 3, rating: 1.20, status: "이용제한" }
    ]
  }
};
