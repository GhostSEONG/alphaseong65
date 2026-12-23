import React from 'react';

interface TitleBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  loggedInUser: string | null;
  isAdmin: boolean;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
  onLogout: () => void;
}

const TitleBar: React.FC<TitleBarProps> = ({
  search,
  onSearchChange,
  loggedInUser,
  isAdmin,
  onOpenLogin,
  onOpenSignup,
  onLogout,
}) => {
  return (
    <header className="titlebar">
      <div className="dots">
        <span className="dot" style={{ background: 'var(--red)' }} />
        <span className="dot" style={{ background: 'var(--yellow)' }} />
        <span className="dot" style={{ background: 'var(--green)' }} />
        <span className="mono" style={{ marginLeft: 10, fontSize: 13, fontWeight: 700 }}>
          AI-Pick · 프롬프트 공유 및 결과물 제공 플랫폼
        </span>
      </div>

      <div className="cmd-palette">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="프롬프트 제목, 작성자, 내용 검색..."
        />
        <span className="kbd mono">Search</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {isAdmin && <span className="tag-pill">관리자</span>}
        <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
          {loggedInUser ? `${loggedInUser}님` : '비회원'}
        </span>
        {loggedInUser ? (
          <button className="gh-btn" onClick={onLogout}>
            로그아웃
          </button>
        ) : (
          <>
            <button className="gh-btn" onClick={onOpenLogin}>
              로그인
            </button>
            <button className="gh-btn green" onClick={onOpenSignup}>
              회원가입
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default TitleBar;
