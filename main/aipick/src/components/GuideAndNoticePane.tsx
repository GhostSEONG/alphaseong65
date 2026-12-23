import React from 'react';
import { GUIDE_SECTIONS } from '../data/aiPickData';
import type { NoticeItem } from '../types/aiPickTypes';

interface GuideAndNoticePaneProps {
  mode: 'guide' | 'notice';
  notices: NoticeItem[];
}

const GuideAndNoticePane: React.FC<GuideAndNoticePaneProps> = ({ mode, notices }) => {
  if (mode === 'guide') {
    return (
      <div className="pane-col">
        <div className="pane-head">
          <span>도움말 / 프리뷰 — 프롬프트 작성 가이드</span>
        </div>
        {GUIDE_SECTIONS.map((g) => (
          <div key={g.title} className="code-view" style={{ marginBottom: 12 }}>
            <strong style={{ color: 'var(--blue)' }}>{g.title}</strong>
            <p style={{ margin: '6px 0' }}>{g.desc}</p>
            <span className="mono" style={{ color: 'var(--green)' }}>
              {g.example}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="pane-col">
      <div className="pane-head">
        <span>공지사항 / 이벤트</span>
      </div>
      {notices.map((n) => (
        <div key={n.id} className="code-view" style={{ marginBottom: 12 }}>
          <span className="tag-pill">{n.type}</span>
          <strong>{n.title}</strong>
          <p style={{ marginTop: 8, color: 'var(--muted)' }}>{n.content}</p>
        </div>
      ))}
    </div>
  );
};

export default GuideAndNoticePane;
