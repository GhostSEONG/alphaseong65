import React from 'react';
import type {
  ExecRequestItem,
  MemberItem,
  MenuKey,
  NoticeItem,
  ReportItem,
} from '../types/aiPickTypes';

interface AdminPaneProps {
  activeMenu: MenuKey;
  members: MemberItem[];
  reports: ReportItem[];
  execRequests: ExecRequestItem[];
  notices: NoticeItem[];
  onToggleMemberStatus: (id: string) => void;
  onReportAction: (report: ReportItem, action: '블라인드' | '삭제' | '반려') => void;
  onCompleteExec: (req: ExecRequestItem) => void;
  onAddNotice: () => void;
}

const AdminPane: React.FC<AdminPaneProps> = ({
  activeMenu,
  members,
  reports,
  execRequests,
  notices,
  onToggleMemberStatus,
  onReportAction,
  onCompleteExec,
  onAddNotice,
}) => {
  if (activeMenu === 'admin-members') {
    return (
      <div className="pane-col">
        <div className="pane-head">
          <span>[관리자] 회원 관리</span>
        </div>
        {members.map((m) => (
          <div
            key={m.id}
            className="code-view"
            style={{
              marginBottom: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <strong>{m.name}</strong> <span className="tag-pill">{m.role}</span>
              <span
                className="mono"
                style={{ color: m.status === '정상' ? 'var(--green)' : 'var(--red)' }}
              >
                {m.status}
              </span>
            </div>
            <button className="gh-btn" onClick={() => onToggleMemberStatus(m.id)}>
              {m.status === '정상' ? '이용 제한' : '제한 해제'}
            </button>
          </div>
        ))}
      </div>
    );
  }

  if (activeMenu === 'admin-reports') {
    return (
      <div className="pane-col">
        <div className="pane-head">
          <span>[관리자] 신고 게시물 처리</span>
        </div>
        {reports.map((r) => (
          <div key={r.id} className="code-view" style={{ marginBottom: 10 }}>
            <div style={{ marginBottom: 8 }}>
              <span className="tag-pill">{r.status}</span>
              <strong>{r.postTitle}</strong>
              <p style={{ color: 'var(--muted)', marginTop: 4 }}>사유: {r.reason}</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="gh-btn" onClick={() => onReportAction(r, '블라인드')}>
                블라인드
              </button>
              <button className="gh-btn" onClick={() => onReportAction(r, '삭제')}>
                삭제
              </button>
              <button className="gh-btn" onClick={() => onReportAction(r, '반려')}>
                반려
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeMenu === 'admin-exec') {
    return (
      <div className="pane-col">
        <div className="pane-head">
          <span>[관리자] AI 프롬프트 요청 처리</span>
        </div>
        {execRequests.map((req) => (
          <div key={req.id} className="code-view" style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="tag-pill">{req.status}</span>
                <strong>{req.postTitle}</strong>
                <p style={{ color: 'var(--muted)', marginTop: 4 }}>신청자: {req.requester}</p>
              </div>
              {req.status === '대기' && (
                <button className="gh-btn green" onClick={() => onCompleteExec(req)}>
                  실행 결과물 회신
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="pane-col">
      <div className="pane-head">
        <span>[관리자] 공지사항 / 이벤트 관리</span>
        <button className="gh-btn green" onClick={onAddNotice}>
          + 공지 등록
        </button>
      </div>
      {notices.map((n) => (
        <div key={n.id} className="code-view" style={{ marginBottom: 10 }}>
          <span className="tag-pill">{n.type}</span>
          <strong>{n.title}</strong>
          <span className="mono" style={{ marginLeft: 8, color: 'var(--muted)' }}>
            {n.date}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AdminPane;
