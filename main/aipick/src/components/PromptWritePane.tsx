import React, { useEffect, useState } from 'react';
import type { PromptCategory, PromptPost } from '../types/aiPickTypes';

interface PromptWritePaneProps {
  defaultCategory: PromptCategory;
  author: string;
  onSubmitPost: (post: Omit<PromptPost, 'id' | 'rating' | 'ratingCount' | 'views'>) => void;
  onSubmitAndRequestExec: (post: Omit<PromptPost, 'id' | 'rating' | 'ratingCount' | 'views'>) => void;
  onCancel: () => void;
}

const CATEGORIES: PromptCategory[] = ['텍스트', '이미지', '영상·오디오', '코드'];

const PromptWritePane: React.FC<PromptWritePaneProps> = ({
  defaultCategory,
  author,
  onSubmitPost,
  onSubmitAndRequestExec,
  onCancel,
}) => {
  const [category, setCategory] = useState<PromptCategory>(defaultCategory);
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [requestAdminExec, setRequestAdminExec] = useState(false);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState('');

  useEffect(() => {
    if (!mediaFile) {
      setMediaPreview('');
      return;
    }
    const url = URL.createObjectURL(mediaFile);
    setMediaPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [mediaFile]);

  const handleCategoryChange = (nextCategory: PromptCategory) => {
    setCategory(nextCategory);
    setOutput('');
    setMediaFile(null);
  };

  const handleToggleAdminExec = (checked: boolean) => {
    setRequestAdminExec(checked);
    if (checked) {
      setOutput('');
      setMediaFile(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setMediaFile(file);
    if (file) {
      setOutput(`[첨부된 ${category} 파일: ${file.name}]`);
    } else {
      setOutput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !prompt.trim()) {
      alert('제목과 프롬프트 내용을 입력해 주세요.');
      return;
    }
    if (requestAdminExec) {
      onSubmitAndRequestExec({
        category,
        title: title.trim(),
        author,
        prompt: prompt.trim(),
        output: null,
        execRequested: true,
      });
      return;
    }
    onSubmitPost({
      category,
      title: title.trim(),
      author,
      prompt: prompt.trim(),
      output: output.trim() ? output.trim() : null,
      execRequested: false,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}
    >
      <div className="tab-bar">
        <div className="tab-active">
          <span className="tag-pill">{category}</span>
          <span>새 프롬프트 & 결과물 등록</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="gh-btn" onClick={onCancel}>
            취소
          </button>
          <button type="submit" className="gh-btn green">
            게시물 등록하기
          </button>
        </div>
      </div>

      <div className="diff-grid">
        {/* 왼쪽: 프롬프트 작성 */}
        <div className="pane-col" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="pane-head">
            <span>1. 프롬프트 작성 (필수)</span>
            <span className="mono">작성자: {author}</span>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 12, color: 'var(--muted)' }}>
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value as PromptCategory)}
              style={{
                width: '100%',
                padding: '8px 10px',
                background: 'var(--code-bg)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--text)',
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 12, color: 'var(--muted)' }}>
              제목 (필수)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`예: ${category} 프롬프트 제목`}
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

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'block', marginBottom: 6, fontSize: 12, color: 'var(--muted)' }}>
              프롬프트 내용 (필수)
            </label>
            <textarea
              rows={10}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`${category} 생성을 위한 프롬프트 원문을 입력하세요.`}
              className="mono"
              style={{
                flex: 1,
                width: '100%',
                padding: '10px',
                background: 'var(--code-bg)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                color: 'var(--text)',
                resize: 'vertical',
              }}
            />
          </div>
        </div>

        {/* 오른쪽: 선택된 카테고리에 맞는 결과물 등록 영역만 활성화 */}
        <div className="pane-col" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="pane-head">
            <span>2. {category} 결과물 등록 (선택)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="mono">
                {requestAdminExec ? '요청중' : output.trim() ? '등록 준비됨' : '미등록'}
              </span>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                  fontSize: 12,
                  color: 'var(--text)',
                }}
              >
                <input
                  type="checkbox"
                  checked={requestAdminExec}
                  onChange={(e) => handleToggleAdminExec(e.target.checked)}
                />
                관리자에게 신청
              </label>
            </div>
          </div>

          {category === '텍스트' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="code-view" style={{ fontSize: 12, color: 'var(--muted)' }}>
                텍스트 카테고리에서는 AI가 생성한 <strong>텍스트 결과물</strong>만 입력할 수 있습니다.
              </div>
              <textarea
                rows={12}
                value={output}
                disabled={requestAdminExec}
                onChange={(e) => setOutput(e.target.value)}
                placeholder={
                  requestAdminExec
                    ? '관리자에게 대리 실행 신청 시 결과물 입력이 비활성화됩니다.'
                    : '실행된 텍스트 결과물을 입력하세요.'
                }
                className="mono"
                style={{
                  flex: 1,
                  width: '100%',
                  padding: '10px',
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  color: 'var(--text)',
                  resize: 'vertical',
                  opacity: requestAdminExec ? 0.5 : 1,
                }}
              />
            </div>
          )}

          {category === '이미지' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="code-view" style={{ fontSize: 12, color: 'var(--muted)' }}>
                이미지 카테고리에서는 <strong>이미지 파일(png, jpg, webp 등)</strong>만 업로드할 수 있습니다.
              </div>
              <input
                type="file"
                accept="image/*"
                disabled={requestAdminExec}
                onChange={handleFileChange}
                style={{ fontSize: 12, color: 'var(--text)', opacity: requestAdminExec ? 0.5 : 1 }}
              />
              <div
                className="code-view"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 220,
                  opacity: requestAdminExec ? 0.5 : 1,
                }}
              >
                {mediaPreview ? (
                  <img
                    src={mediaPreview}
                    alt="이미지 결과물 미리보기"
                    style={{ maxWidth: '100%', maxHeight: 260, borderRadius: 6 }}
                  />
                ) : (
                  <span style={{ color: 'var(--muted)' }}>
                    {requestAdminExec
                      ? '관리자 신청으로 비활성화됨'
                      : '선택된 이미지가 없습니다.'}
                  </span>
                )}
              </div>
            </div>
          )}

          {category === '영상·오디오' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="code-view" style={{ fontSize: 12, color: 'var(--muted)' }}>
                영상·오디오 카테고리에서는 <strong>영상 또는 오디오 파일</strong>만 업로드할 수 있습니다.
              </div>
              <input
                type="file"
                accept="video/*,audio/*"
                disabled={requestAdminExec}
                onChange={handleFileChange}
                style={{ fontSize: 12, color: 'var(--text)', opacity: requestAdminExec ? 0.5 : 1 }}
              />
              <div
                className="code-view"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 220,
                  opacity: requestAdminExec ? 0.5 : 1,
                }}
              >
                {mediaPreview && mediaFile ? (
                  mediaFile.type.startsWith('audio/') ? (
                    <audio controls src={mediaPreview} style={{ width: '100%' }} />
                  ) : (
                    <video controls src={mediaPreview} style={{ maxWidth: '100%', maxHeight: 260 }} />
                  )
                ) : (
                  <span style={{ color: 'var(--muted)' }}>
                    {requestAdminExec
                      ? '관리자 신청으로 비활성화됨'
                      : '선택된 영상/오디오 파일이 없습니다.'}
                  </span>
                )}
              </div>
            </div>
          )}

          {category === '코드' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="code-view" style={{ fontSize: 12, color: 'var(--muted)' }}>
                코드 카테고리에서는 AI가 생성한 <strong>소스 코드 결과물</strong>만 입력할 수 있습니다.
              </div>
              <textarea
                rows={12}
                value={output}
                disabled={requestAdminExec}
                onChange={(e) => setOutput(e.target.value)}
                placeholder={
                  requestAdminExec
                    ? '// 관리자 신청으로 결과물 입력이 비활성화되었습니다.'
                    : '// 생성된 소스 코드를 입력하세요.'
                }
                className="mono"
                style={{
                  flex: 1,
                  width: '100%',
                  padding: '10px',
                  background: 'var(--code-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  color: 'var(--green)',
                  resize: 'vertical',
                  opacity: requestAdminExec ? 0.5 : 1,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </form>
  );
};

export default PromptWritePane;
