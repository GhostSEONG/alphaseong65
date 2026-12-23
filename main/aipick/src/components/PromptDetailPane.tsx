import React from 'react';
import type { PromptPost } from '../types/aiPickTypes';

interface PromptDetailPaneProps {
  post: PromptPost;
  isFavorite: boolean;
  isFollowing: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleFollow: (author: string) => void;
  onReport: (post: PromptPost) => void;
  onCopy: () => void;
  onRate: (id: string, score: number) => void;
  onRequestExecution: (post: PromptPost) => void;
}

const PromptDetailPane: React.FC<PromptDetailPaneProps> = ({
  post,
  isFavorite,
  isFollowing,
  onToggleFavorite,
  onToggleFollow,
  onReport,
  onCopy,
  onRate,
  onRequestExecution,
}) => {
  return (
    <>
      <div className="tab-bar">
        <div className="tab-active">
          <span className="tag-pill">{post.category}</span>
          <span>{post.title}</span>
          <span className="mono" style={{ color: 'var(--yellow)', fontSize: 12 }}>
            ★ {post.rating} ({post.ratingCount})
          </span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="gh-btn" onClick={() => onToggleFavorite(post.id)}>
            {isFavorite ? '★ 즐겨찾기됨' : '☆ 즐겨찾기'}
          </button>
          <button className="gh-btn" onClick={() => onToggleFollow(post.author)}>
            {isFollowing ? `✓ ${post.author} 팔로잉` : `+ ${post.author} 팔로우`}
          </button>
          <button className="gh-btn" onClick={() => onReport(post)}>
            신고
          </button>
          <button className="gh-btn green" onClick={onCopy}>
            프롬프트 복사
          </button>
        </div>
      </div>

      <div className="diff-grid">
        <div className="pane-col">
          <div className="pane-head">
            <span>Prompt (프롬프트 원문)</span>
            <span className="mono">작성자: {post.author}</span>
          </div>
          <pre className="code-view mono">{post.prompt}</pre>

          <div style={{ marginTop: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', marginRight: 8 }}>
              별점 평가:
            </span>
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                className="gh-btn"
                style={{ marginRight: 4 }}
                onClick={() => onRate(post.id, score)}
              >
                ★{score}
              </button>
            ))}
          </div>
        </div>

        <div className="pane-col">
          <div className="pane-head">
            <span>Output Preview (실행 결과물)</span>
            <span className="mono">{post.output ? 'Verified' : 'Pending'}</span>
          </div>
          {post.output ? (
            <pre className="code-view mono">{post.output}</pre>
          ) : (
            <div className="code-view">
              <p style={{ marginBottom: 12, color: 'var(--muted)' }}>
                아직 등록된 실행 결과물이 없습니다.
              </p>
              <button className="gh-btn green" onClick={() => onRequestExecution(post)}>
                관리자 대리 실행 신청하기
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PromptDetailPane;
