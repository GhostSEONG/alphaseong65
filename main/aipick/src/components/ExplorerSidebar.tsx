import React, { useState } from 'react';
import type { MenuKey } from '../types/aiPickTypes';

interface ExplorerSidebarProps {
  activeMenu: MenuKey;
  onSelectMenu: (menu: MenuKey) => void;
  isAdmin: boolean;
  totalPostsCount: number;
  favoritesCount: number;
  pendingReportsCount: number;
  pendingExecCount: number;
}

const ExplorerSidebar: React.FC<ExplorerSidebarProps> = ({
  activeMenu,
  onSelectMenu,
  isAdmin,
  totalPostsCount,
  favoritesCount,
  pendingReportsCount,
  pendingExecCount,
}) => {
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);

  const handleToggleMyPage = () => {
    setIsMyPageOpen((prev) => !prev);
    onSelectMenu('mypage-profile');
  };

  const handleToggleAllPrompts = () => {
    setIsPromptOpen((prev) => !prev);
    onSelectMenu('board-all');
  };

  return (
    <aside className="explorer">
      <div className="tree-group">FRONT-OFFICE (사용자)</div>
      <button
        className={`tree-item ${activeMenu.startsWith('mypage') ? 'active' : ''}`}
        onClick={handleToggleMyPage}
      >
        <span>{isMyPageOpen ? '▾' : '▸'} 마이페이지 (보관함)</span>
        <span className="mono">{favoritesCount}</span>
      </button>
      {isMyPageOpen && (
        <>
          <button
            className={`tree-item ${activeMenu === 'mypage-profile' ? 'active' : ''}`}
            onClick={() => onSelectMenu('mypage-profile')}
          >
            <span>└ 개인정보 수정</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'mypage-posts' ? 'active' : ''}`}
            onClick={() => onSelectMenu('mypage-posts')}
          >
            <span>└ 내가 작성한 글</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'mypage-archive' ? 'active' : ''}`}
            onClick={() => onSelectMenu('mypage-archive')}
          >
            <span>└ 보관함</span>
          </button>
        </>
      )}
      <button
        className={`tree-item ${activeMenu === 'board-all' ? 'active' : ''}`}
        onClick={handleToggleAllPrompts}
      >
        <span>{isPromptOpen ? '▾' : '▸'} 전체 프롬프트</span>
        <span className="mono">{totalPostsCount}</span>
      </button>
      {isPromptOpen && (
        <>
          <button
            className={`tree-item ${activeMenu === 'board-text' ? 'active' : ''}`}
            onClick={() => onSelectMenu('board-text')}
          >
            <span>└ 텍스트</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'board-image' ? 'active' : ''}`}
            onClick={() => onSelectMenu('board-image')}
          >
            <span>└ 이미지</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'board-media' ? 'active' : ''}`}
            onClick={() => onSelectMenu('board-media')}
          >
            <span>└ 영상·오디오</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'board-code' ? 'active' : ''}`}
            onClick={() => onSelectMenu('board-code')}
          >
            <span>└ 코드</span>
          </button>
        </>
      )}
      <button
        className={`tree-item ${activeMenu === 'guide' ? 'active' : ''}`}
        onClick={() => onSelectMenu('guide')}
      >
        <span>도움말 / 프리뷰</span>
      </button>
      <button
        className={`tree-item ${activeMenu === 'ranking' ? 'active' : ''}`}
        onClick={() => onSelectMenu('ranking')}
      >
        <span>랭킹 게시판</span>
      </button>
      <button
        className={`tree-item ${activeMenu === 'notice' ? 'active' : ''}`}
        onClick={() => onSelectMenu('notice')}
      >
        <span>공지사항 / 이벤트</span>
      </button>

      {isAdmin && (
        <>
          <div className="tree-group" style={{ marginTop: 12 }}>
            BACK-OFFICE (관리자)
          </div>
          <button
            className={`tree-item ${activeMenu === 'admin-members' ? 'active' : ''}`}
            onClick={() => onSelectMenu('admin-members')}
          >
            <span>회원 관리</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'admin-reports' ? 'active' : ''}`}
            onClick={() => onSelectMenu('admin-reports')}
          >
            <span>신고 게시물 처리</span>
            <span className="mono">{pendingReportsCount}</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'admin-exec' ? 'active' : ''}`}
            onClick={() => onSelectMenu('admin-exec')}
          >
            <span>AI 프롬프트 요청 처리</span>
            <span className="mono">{pendingExecCount}</span>
          </button>
          <button
            className={`tree-item ${activeMenu === 'admin-notices' ? 'active' : ''}`}
            onClick={() => onSelectMenu('admin-notices')}
          >
            <span>공지사항 / 이벤트 관리</span>
          </button>
        </>
      )}
    </aside>
  );
};

export default ExplorerSidebar;
