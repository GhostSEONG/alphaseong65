import React, { useState } from 'react';

interface AuthPaneProps {
  mode: 'auth-login' | 'auth-signup';
  onSwitchMode: (mode: 'auth-login' | 'auth-signup') => void;
  onLoginSuccess: (username: string, isAdmin: boolean) => void;
}

const AuthPane: React.FC<AuthPaneProps> = ({ mode, onSwitchMode, onLoginSuccess }) => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = userId.trim();
    const adminLogin = mode === 'auth-login' && id === 'admin' && password === 'admin';
    onLoginSuccess(adminLogin ? 'admin' : id || nickname.trim() || '김기획', adminLogin);
  };

  return (
    <div className="pane-col">
      <div className="pane-head">
        <span>{mode === 'auth-login' ? '로그인 (Login)' : '회원가입 (Sign Up)'}</span>
        <span className="mono">AI-Pick Auth</span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="code-view"
        style={{ maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <div>
          <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
            아이디 / 이메일
          </label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="user@aipick.kr"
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

        {mode === 'auth-signup' && (
          <div>
            <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
              닉네임
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="크리에이터 닉네임"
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
        )}

        <div>
          <label style={{ display: 'block', marginBottom: 6, color: 'var(--muted)' }}>
            비밀번호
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

        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <button type="submit" className="gh-btn green" style={{ flex: 1, padding: '8px 12px' }}>
            {mode === 'auth-login' ? '로그인' : '회원가입 완료'}
          </button>
          <button
            type="button"
            className="gh-btn"
            onClick={() => onSwitchMode(mode === 'auth-login' ? 'auth-signup' : 'auth-login')}
          >
            {mode === 'auth-login' ? '회원가입으로' : '로그인으로'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AuthPane;
