import React from 'react';
import type { GuideItem } from '../data/aiPickData';
import type { MenuKey, NoticeItem, PromptPost } from '../types/aiPickTypes';

interface PromptListPaneProps {
  isBoardView: boolean;
  activeMenu: MenuKey;
  posts: PromptPost[];
  selectedPostId?: string;
  onSelectPost: (id: string) => void;
  onCreatePost: () => void;
  guides: GuideItem[];
  selectedGuideId: string;
  onSelectGuide: (id: string) => void;
  notices: NoticeItem[];
  selectedNoticeId: string;
  onSelectNotice: (id: string) => void;
}

const PromptListPane: React.FC<PromptListPaneProps> = ({
  isBoardView,
  activeMenu,
  posts,
  selectedPostId,
  onSelectPost,
  onCreatePost,
  guides,
  selectedGuideId,
  onSelectGuide,
  notices,
  selectedNoticeId,
  onSelectNotice,
}) => {
  return (
    <section className="list-pane">
      {isBoardView && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
              {activeMenu === 'ranking'
                ? 'RANKING TOP'
                : activeMenu === 'mypage-posts'
                ? 'MY POSTS'
                : 'PROMPT LIST'}
            </span>
            <button className="gh-btn green" onClick={onCreatePost}>
              + 등록
            </button>
          </div>
          {posts.length === 0 ? (
            <div style={{ padding: 8, color: 'var(--muted)', fontSize: 12.5 }}>
              표시할 게시글이 없습니다.
            </div>
          ) : (
            posts.map((item, idx) => (
              <div
                key={item.id}
                className={`file-row ${selectedPostId === item.id ? 'active' : ''}`}
                onClick={() => onSelectPost(item.id)}
              >
                <h4>
                  {activeMenu === 'ranking' ? `${idx + 1}위. ` : ''}
                  {item.title}
                </h4>
                <div className="file-meta mono">
                  <span>
                    {item.category} · {item.author}
                  </span>
                  <span>
                    ★{item.rating} ·{' '}
                    {item.output ? '결과물O' : item.execRequested ? '요청중' : '미등록'}
                  </span>
                </div>
              </div>
            ))
          )}
        </>
      )}

      {activeMenu === 'guide' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
              GUIDE LIST
            </span>
          </div>
          {guides.map((g, idx) => (
            <div
              key={g.id}
              className={`file-row ${selectedGuideId === g.id ? 'active' : ''}`}
              onClick={() => onSelectGuide(g.id)}
            >
              <h4>{g.title}</h4>
              <div className="file-meta mono">
                <span>프롬프트 가이드 #{idx + 1}</span>
                <span>도움말</span>
              </div>
            </div>
          ))}
        </>
      )}

      {activeMenu === 'notice' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
              NOTICE &amp; EVENT
            </span>
          </div>
          {notices.map((n) => (
            <div
              key={n.id}
              className={`file-row ${selectedNoticeId === n.id ? 'active' : ''}`}
              onClick={() => onSelectNotice(n.id)}
            >
              <h4>{n.title}</h4>
              <div className="file-meta mono">
                <span>{n.type}</span>
                <span>{n.date}</span>
              </div>
            </div>
          ))}
        </>
      )}

      {!isBoardView && activeMenu !== 'guide' && activeMenu !== 'notice' && (
        <div style={{ padding: 8, color: 'var(--muted)', fontSize: 12.5, lineHeight: 1.6 }}>
          <p style={{ color: 'var(--text)', fontWeight: 600, marginBottom: 8 }}>메뉴 안내</p>
          <p>오른쪽 화면에서 각 항목의 클릭 기능을 바로 테스트할 수 있습니다.</p>
        </div>
      )}
    </section>
  );
};

export default PromptListPane;
