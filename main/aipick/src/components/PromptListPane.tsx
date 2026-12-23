import React from 'react';
import type { MenuKey, PromptPost } from '../types/aiPickTypes';

interface PromptListPaneProps {
  isBoardView: boolean;
  activeMenu: MenuKey;
  posts: PromptPost[];
  selectedPostId?: string;
  onSelectPost: (id: string) => void;
  onCreatePost: () => void;
}

const PromptListPane: React.FC<PromptListPaneProps> = ({
  isBoardView,
  activeMenu,
  posts,
  selectedPostId,
  onSelectPost,
  onCreatePost,
}) => {
  return (
    <section className="list-pane">
      {isBoardView ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
              {activeMenu === 'ranking'
                ? 'RANKING TOP'
                : activeMenu === 'mypage'
                ? 'MY ARCHIVE'
                : 'PROMPT LIST'}
            </span>
            <button className="gh-btn green" onClick={onCreatePost}>
              + 등록
            </button>
          </div>
          {posts.map((item, idx) => (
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
                  ★{item.rating} · {item.output ? '결과물O' : '미등록'}
                </span>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div style={{ padding: 8, color: 'var(--muted)', fontSize: 12.5, lineHeight: 1.6 }}>
          <p style={{ color: 'var(--text)', fontWeight: 600, marginBottom: 8 }}>메뉴 안내</p>
          <p>오른쪽 화면에서 각 항목의 클릭 기능을 바로 테스트할 수 있습니다.</p>
        </div>
      )}
    </section>
  );
};

export default PromptListPane;
