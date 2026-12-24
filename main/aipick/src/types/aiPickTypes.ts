export type PromptCategory = '텍스트' | '이미지' | '영상·오디오' | '코드';

export type MenuKey =
  | 'guide'
  | 'board-all'
  | 'board-text'
  | 'board-image'
  | 'board-media'
  | 'board-code'
  | 'ranking'
  | 'notice'
  | 'mypage'
  | 'mypage-profile'
  | 'mypage-posts'
  | 'mypage-archive'
  | 'write'
  | 'chatbot'
  | 'auth-login'
  | 'auth-signup'
  | 'admin-members'
  | 'admin-reports'
  | 'admin-exec'
  | 'admin-notices';

export interface PromptPost {
  id: string;
  category: PromptCategory;
  title: string;
  author: string;
  rating: number;
  ratingCount: number;
  views: number;
  prompt: string;
  output: string | null;
  execRequested?: boolean;
  blinded?: boolean;
}

export interface NoticeItem {
  id: string;
  title: string;
  type: '공지' | '이벤트';
  date: string;
  content: string;
}

export interface MemberItem {
  id: string;
  name: string;
  role: '일반회원' | '크리에이터' | '관리자';
  status: '정상' | '이용제한';
}

export interface ReportItem {
  id: string;
  postId: string;
  postTitle: string;
  reason: string;
  status: '대기' | '블라인드' | '삭제' | '반려';
}

export interface ExecRequestItem {
  id: string;
  postId: string;
  postTitle: string;
  requester: string;
  status: '대기' | '완료';
  resultText?: string;
}
