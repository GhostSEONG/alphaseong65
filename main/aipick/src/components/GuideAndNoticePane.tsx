import React from 'react';
import type { GuideItem } from '../data/aiPickData';
import type { NoticeItem } from '../types/aiPickTypes';

interface GuideAndNoticePaneProps {
  mode: 'guide' | 'notice';
  guide?: GuideItem;
  notice?: NoticeItem;
}

const GuideAndNoticePane: React.FC<GuideAndNoticePaneProps> = ({ mode, guide, notice }) => {
  if (mode === 'guide') {
    return (
      <>
        <div className="tab-bar">
          <div className="tab-active">
            <span className="tag-pill">GUIDE</span>
            <span>{guide ? guide.title : '도움말 / 프리뷰'}</span>
          </div>
        </div>
        <div className="pane-col">
          <div className="pane-head">
            <span>도움말 / 프리뷰 — 상세 내용</span>
            <span className="mono">AI-Pick Guide</span>
          </div>
          {guide ? (
            <div className="code-view" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <strong style={{ fontSize: 16, color: 'var(--blue)' }}>{guide.title}</strong>
              <p style={{ lineHeight: 1.7 }}>{guide.desc}</p>
              <div
                className="mono"
                style={{
                  padding: 12,
                  borderRadius: 6,
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--green)',
                }}
              >
                {guide.example}
              </div>
            </div>
          ) : (
            <div className="code-view" style={{ color: 'var(--muted)' }}>
              목록에서 도움말 항목을 선택해 주세요.
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="tab-bar">
        <div className="tab-active">
          <span className="tag-pill">{notice?.type || 'NOTICE'}</span>
          <span>{notice ? notice.title : '공지사항 / 이벤트'}</span>
        </div>
      </div>
      <div className="pane-col">
        <div className="pane-head">
          <span>공지사항 / 이벤트 — 상세 내용</span>
          <span className="mono">{notice?.date || ''}</span>
        </div>
        {notice ? (
          <div className="code-view" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <span className="tag-pill">{notice.type}</span>
              <strong style={{ fontSize: 16 }}>{notice.title}</strong>
            </div>
            <p style={{ lineHeight: 1.7, color: 'var(--text)' }}>{notice.content}</p>
          </div>
        ) : (
          <div className="code-view" style={{ color: 'var(--muted)' }}>
            목록에서 공지사항을 선택해 주세요.
          </div>
        )}
      </div>
    </>
  );
};

export default GuideAndNoticePane;
