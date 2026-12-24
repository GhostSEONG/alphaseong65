import React, { useState } from 'react';
import type { PromptPost } from '../types/aiPickTypes';

type MyPageTab = 'profile' | 'my-posts' | 'archive';

interface MyPagePaneProps {
  activeSection: MyPageTab;
  loggedInUser: string | null;
  posts: PromptPost[];
  favorites: string[];
  following: string[];
  onUpdateProfile: (newName: string) => void;
  onSelectPost: (postId: string) => void;
  onToggleFavorite: (postId: string) => void;
  onToggleFollow: (author: string) => void;
}

const MyPagePane: React.FC<MyPagePaneProps> = ({
  activeSection,
  loggedInUser,
  posts,
  favorites,
  following,
  onUpdateProfile,
  onSelectPost,
  onToggleFavorite,
  onToggleFollow,
}) => {
  const [nickname, setNickname] = useState(loggedInUser || '');
  const [email, setEmail] = useState('user@aipick.kr');
  const [password, setPassword] = useState('');

  const myPosts = posts.filter((p) => !p.blinded && p.author === loggedInUser);
  const favoritePosts = posts.filter((p) => !p.blinded && favorites.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) {
      alert('닉네임을 입력해 주세요.');
      return;
    }
    onUpdateProfile(nickname.trim());
    setPassword('');
  };

  return (
    <>
      <div className="tab-bar">
        <div className="tab-active">
          <span className="tag-pill">MY PAGE</span>
          <span>마이페이지 (보관함)</span>
        </div>
      </div>

      {activeSection === 'profile' && (
        <div className="pane-col">
          <div className="pane-head">
            <span>개인정보 수정</span>
            <span className="mono">{loggedInUser ? `${loggedInUser}님` : '비회원'}</span>
          </div>
          <form
            onSubmit={handleSaveProfile}
            className="code-view"
            style={{ maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div>
              <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
                닉네임
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="닉네임 입력"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  color: 'var(--text)',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
                이메일
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  color: 'var(--text)',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
                새 비밀번호 (변경 시 입력)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  color: 'var(--text)',
                }}
              />
            </div>

            <button type="submit" className="gh-btn green" style={{ padding: '8px 14px' }}>
              개인정보 저장
            </button>
          </form>
        </div>
      )}

      {activeSection === 'my-posts' && (
        <div className="pane-col">
          <div className="pane-head">
            <span>내가 작성한 글</span>
            <span className="mono">{myPosts.length}건</span>
          </div>
          {myPosts.length === 0 ? (
            <div className="code-view" style={{ color: 'var(--muted)' }}>
              작성한 프롬프트가 없습니다.
            </div>
          ) : (
            myPosts.map((p) => (
              <div
                key={p.id}
                className="code-view"
                style={{
                  marginBottom: 10,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <span className="tag-pill">{p.category}</span>
                  <strong>{p.title}</strong>
                  <span className="mono" style={{ marginLeft: 8, color: 'var(--yellow)' }}>
                    ★ {p.rating}
                  </span>
                </div>
                <button className="gh-btn" onClick={() => onSelectPost(p.id)}>
                  보기
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {activeSection === 'archive' && (
        <div className="diff-grid">
          <div className="pane-col">
            <div className="pane-head">
              <span>즐겨찾기 프롬프트</span>
              <span className="mono">{favoritePosts.length}건</span>
            </div>
            {favoritePosts.length === 0 ? (
              <div className="code-view" style={{ color: 'var(--muted)' }}>
                즐겨찾기한 게시물이 없습니다.
              </div>
            ) : (
              favoritePosts.map((p) => (
                <div
                  key={p.id}
                  className="code-view"
                  style={{
                    marginBottom: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <span className="tag-pill">{p.category}</span>
                    <strong>{p.title}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="gh-btn" onClick={() => onSelectPost(p.id)}>
                      열기
                    </button>
                    <button className="gh-btn" onClick={() => onToggleFavorite(p.id)}>
                      해제
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pane-col">
            <div className="pane-head">
              <span>팔로우한 작성자</span>
              <span className="mono">{following.length}명</span>
            </div>
            {following.length === 0 ? (
              <div className="code-view" style={{ color: 'var(--muted)' }}>
                팔로우한 작성자가 없습니다.
              </div>
            ) : (
              following.map((author) => (
                <div
                  key={author}
                  className="code-view"
                  style={{
                    marginBottom: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <strong>{author}</strong>
                  <button className="gh-btn" onClick={() => onToggleFollow(author)}>
                    팔로우 취소
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MyPagePane;
