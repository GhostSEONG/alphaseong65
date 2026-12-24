import React, { useMemo, useState } from 'react';
import AdminPane from './components/AdminPane';
import AuthPane from './components/AuthPane';
import ChatbotPane from './components/ChatbotPane';
import ExplorerSidebar from './components/ExplorerSidebar';
import GuideAndNoticePane from './components/GuideAndNoticePane';
import MyPagePane from './components/MyPagePane';
import PromptDetailPane from './components/PromptDetailPane';
import PromptListPane from './components/PromptListPane';
import PromptWritePane from './components/PromptWritePane';
import TitleBar from './components/TitleBar';
import {
  GUIDE_SECTIONS,
  INITIAL_EXEC_REQUESTS,
  INITIAL_MEMBERS,
  INITIAL_NOTICES,
  INITIAL_POSTS,
  INITIAL_REPORTS,
} from './data/aiPickData';
import type {
  ExecRequestItem,
  MemberItem,
  MenuKey,
  NoticeItem,
  PromptCategory,
  PromptPost,
  ReportItem,
} from './types/aiPickTypes';

const CATEGORY_FILTER_MAP: Partial<Record<MenuKey, PromptCategory>> = {
  'board-text': '텍스트',
  'board-image': '이미지',
  'board-media': '영상·오디오',
  'board-code': '코드',
};

function App() {
  const [activeMenu, setActiveMenu] = useState<MenuKey>('board-all');
  const [search, setSearch] = useState('');
  const [loggedInUser, setLoggedInUser] = useState<string | null>('김기획');
  const [isAdmin, setIsAdmin] = useState(false);

  const [posts, setPosts] = useState<PromptPost[]>(INITIAL_POSTS);
  const [selectedPostId, setSelectedPostId] = useState<string>(INITIAL_POSTS[0].id);
  const [favorites, setFavorites] = useState<string[]>(['p1']);
  const [following, setFollowing] = useState<string[]>(['최개발']);

  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [selectedGuideId, setSelectedGuideId] = useState<string>(GUIDE_SECTIONS[0].id);
  const [selectedNoticeId, setSelectedNoticeId] = useState<string>(INITIAL_NOTICES[0].id);
  const [members, setMembers] = useState<MemberItem[]>(INITIAL_MEMBERS);
  const [reports, setReports] = useState<ReportItem[]>(INITIAL_REPORTS);
  const [execRequests, setExecRequests] = useState<ExecRequestItem[]>(INITIAL_EXEC_REQUESTS);

  const [toastMsg, setToastMsg] = useState('');
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 1800);
  };

  const visiblePosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = posts.filter((p) => !p.blinded);

    const targetCat = CATEGORY_FILTER_MAP[activeMenu];
    if (targetCat) list = list.filter((p) => p.category === targetCat);
    if (activeMenu === 'ranking') {
      list = [...list].sort((a, b) => b.rating * b.views - a.rating * a.views);
    }
    if (activeMenu === 'mypage-posts') {
      list = list.filter((p) => p.author === loggedInUser);
    }
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.prompt.toLowerCase().includes(q)
      );
    }
    return list;
  }, [posts, activeMenu, search, loggedInUser, favorites]);

  const selectedPost =
    visiblePosts.find((p) => p.id === selectedPostId) || visiblePosts[0] || posts[0];

  const isBoardView =
    activeMenu === 'board-all' ||
    activeMenu === 'board-text' ||
    activeMenu === 'board-image' ||
    activeMenu === 'board-media' ||
    activeMenu === 'board-code' ||
    activeMenu === 'ranking' ||
    activeMenu === 'mypage-posts';

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(selectedPost.prompt);
      showToast('프롬프트가 복사되었습니다.');
    } catch {
      showToast('복사 권한이 필요합니다.');
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? '즐겨찾기에서 해제되었습니다.' : '보관함(즐겨찾기)에 저장되었습니다.');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleToggleFollow = (author: string) => {
    setFollowing((prev) => {
      const exists = prev.includes(author);
      showToast(exists ? `${author}님 팔로우 취소` : `${author}님을 팔로우했습니다.`);
      return exists ? prev.filter((x) => x !== author) : [...prev, author];
    });
  };

  const handleRatePost = (id: string, score: number) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const total = p.rating * p.ratingCount + score;
        const nextCount = p.ratingCount + 1;
        return {
          ...p,
          rating: Number((total / nextCount).toFixed(1)),
          ratingCount: nextCount,
        };
      })
    );
    showToast(`${score}점 별점이 반영되었습니다.`);
  };

  const handleReportPost = (post: PromptPost) => {
    setReports((prev) => [
      {
        id: `r-${Date.now()}`,
        postId: post.id,
        postTitle: post.title,
        reason: '부적절한 콘텐츠 신고',
        status: '대기',
      },
      ...prev,
    ]);
    showToast('게시물 신고가 접수되었습니다.');
  };

  const handleCreateQuickPost = () => {
    setActiveMenu('write');
  };

  const handleSubmitNewPost = (
    draft: Omit<PromptPost, 'id' | 'rating' | 'ratingCount' | 'views'>
  ) => {
    const newPost: PromptPost = {
      ...draft,
      id: `p-${Date.now()}`,
      rating: 5.0,
      ratingCount: 1,
      views: 1,
    };
    setPosts((prev) => [newPost, ...prev]);
    setSelectedPostId(newPost.id);
    setActiveMenu('board-all');
    showToast('새 프롬프트 게시물이 등록되었습니다.');
  };

  const handleSubmitAndRequestExec = (
    draft: Omit<PromptPost, 'id' | 'rating' | 'ratingCount' | 'views'>
  ) => {
    const newPost: PromptPost = {
      ...draft,
      output: null,
      id: `p-${Date.now()}`,
      rating: 5.0,
      ratingCount: 1,
      views: 1,
    };
    setPosts((prev) => [newPost, ...prev]);
    setExecRequests((prev) => [
      {
        id: `e-${Date.now()}`,
        postId: newPost.id,
        postTitle: newPost.title,
        requester: draft.author,
        status: '대기',
      },
      ...prev,
    ]);
    setSelectedPostId(newPost.id);
    setActiveMenu('board-all');
    showToast('게시물 등록 및 관리자 대리 실행 신청이 완료되었습니다.');
  };

  const handleToggleMemberStatus = (id: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: m.status === '정상' ? '이용제한' : '정상' } : m
      )
    );
    showToast('회원 상태가 변경되었습니다.');
  };

  const handleReportAction = (report: ReportItem, action: '블라인드' | '삭제' | '반려') => {
    setReports((prev) => prev.map((r) => (r.id === report.id ? { ...r, status: action } : r)));
    if (action === '블라인드' || action === '삭제') {
      setPosts((prev) =>
        prev.map((p) => (p.id === report.postId ? { ...p, blinded: true } : p))
      );
    }
    showToast(`신고 처리 완료: ${action}`);
  };

  const handleCompleteExec = (req: ExecRequestItem) => {
    const sampleResult = `[관리자 대리 실행 완료] "${req.postTitle}"에 대한 AI 실행 결과물입니다.`;
    setExecRequests((prev) =>
      prev.map((r) =>
        r.id === req.id ? { ...r, status: '완료', resultText: sampleResult } : r
      )
    );
    setPosts((prev) =>
      prev.map((p) =>
        p.id === req.postId ? { ...p, output: sampleResult, execRequested: false } : p
      )
    );
    showToast('대리 실행 결과물이 등록·회신되었습니다.');
  };

  const handleAddNotice = () => {
    const next: NoticeItem = {
      id: `n-${Date.now()}`,
      title: `신규 공지사항 #${notices.length + 1}`,
      type: '공지',
      date: '2026-12-23',
      content: '관리자 페이지에서 클릭으로 등록된 공지사항입니다.',
    };
    setNotices((prev) => [next, ...prev]);
    showToast('공지사항이 등록되었습니다.');
  };

  return (
    <>
      <TitleBar
        search={search}
        onSearchChange={setSearch}
        loggedInUser={loggedInUser}
        isAdmin={isAdmin}
        onOpenLogin={() => setActiveMenu('auth-login')}
        onOpenSignup={() => setActiveMenu('auth-signup')}
        onLogout={() => {
          setLoggedInUser(null);
          setIsAdmin(false);
          if (activeMenu.startsWith('admin-')) {
            setActiveMenu('board-all');
          }
          showToast('로그아웃 되었습니다.');
        }}
      />

      <div className="ide-shell">
        <ExplorerSidebar
          activeMenu={activeMenu}
          onSelectMenu={setActiveMenu}
          isAdmin={isAdmin}
          totalPostsCount={posts.filter((p) => !p.blinded).length}
          favoritesCount={favorites.length}
          pendingReportsCount={reports.filter((r) => r.status === '대기').length}
          pendingExecCount={execRequests.filter((e) => e.status === '대기').length}
        />

        <PromptListPane
          isBoardView={isBoardView}
          activeMenu={activeMenu}
          posts={visiblePosts}
          selectedPostId={selectedPost?.id}
          onSelectPost={setSelectedPostId}
          onCreatePost={handleCreateQuickPost}
          guides={GUIDE_SECTIONS}
          selectedGuideId={selectedGuideId}
          onSelectGuide={setSelectedGuideId}
          notices={notices}
          selectedNoticeId={selectedNoticeId}
          onSelectNotice={setSelectedNoticeId}
        />

        <main className="editor-pane">
          {isBoardView && selectedPost && (
            <PromptDetailPane
              post={selectedPost}
              isFavorite={favorites.includes(selectedPost.id)}
              isFollowing={following.includes(selectedPost.author)}
              onToggleFavorite={handleToggleFavorite}
              onToggleFollow={handleToggleFollow}
              onReport={handleReportPost}
              onCopy={handleCopyPrompt}
              onRate={handleRatePost}
            />
          )}

          {activeMenu === 'guide' && (
            <GuideAndNoticePane
              mode="guide"
              guide={GUIDE_SECTIONS.find((g) => g.id === selectedGuideId) || GUIDE_SECTIONS[0]}
            />
          )}

          {activeMenu === 'notice' && (
            <GuideAndNoticePane
              mode="notice"
              notice={notices.find((n) => n.id === selectedNoticeId) || notices[0]}
            />
          )}

          {(activeMenu === 'mypage' ||
            activeMenu === 'mypage-profile' ||
            activeMenu === 'mypage-archive') && (
            <MyPagePane
              activeSection={activeMenu === 'mypage-archive' ? 'archive' : 'profile'}
              loggedInUser={loggedInUser}
              posts={posts}
              favorites={favorites}
              following={following}
              onUpdateProfile={(newName) => {
                setLoggedInUser(newName);
                showToast('개인정보가 수정되었습니다.');
              }}
              onSelectPost={(postId) => {
                setSelectedPostId(postId);
                setActiveMenu('board-all');
              }}
              onToggleFavorite={handleToggleFavorite}
              onToggleFollow={handleToggleFollow}
            />
          )}

          {activeMenu === 'write' && (
            <PromptWritePane
              defaultCategory={CATEGORY_FILTER_MAP[activeMenu] || '텍스트'}
              author={loggedInUser || '게스트'}
              onSubmitPost={handleSubmitNewPost}
              onSubmitAndRequestExec={handleSubmitAndRequestExec}
              onCancel={() => setActiveMenu('board-all')}
            />
          )}

          {activeMenu === 'chatbot' && <ChatbotPane />}

          {(activeMenu === 'auth-login' || activeMenu === 'auth-signup') && (
            <AuthPane
              mode={activeMenu}
              onSwitchMode={setActiveMenu}
              onLoginSuccess={(username, adminFlag) => {
                setLoggedInUser(username);
                setIsAdmin(adminFlag);
                setActiveMenu('board-all');
                showToast(
                  adminFlag
                    ? '관리자(admin) 권한으로 로그인되었습니다.'
                    : `${username}님으로 로그인되었습니다.`
                );
              }}
            />
          )}

          {isAdmin && activeMenu.startsWith('admin-') && (
            <AdminPane
              activeMenu={activeMenu}
              members={members}
              reports={reports}
              execRequests={execRequests}
              notices={notices}
              onToggleMemberStatus={handleToggleMemberStatus}
              onReportAction={handleReportAction}
              onCompleteExec={handleCompleteExec}
              onAddNotice={handleAddNotice}
            />
          )}
        </main>
      </div>

      <footer className="statusbar mono">
        <span>AI-Pick · Front-Office & Back-Office Interactive Prototype</span>
        <span>팔로잉 {following.length}명 · 즐겨찾기 {favorites.length}건</span>
      </footer>

      <div className={`toast ${toastMsg ? 'show' : ''}`}>{toastMsg}</div>
    </>
  );
}

export default App;
