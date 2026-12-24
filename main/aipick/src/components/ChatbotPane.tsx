import React, { useState } from 'react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'c1',
    sender: 'ai',
    text: '안녕하세요! AI-Pick 프롬프트 도우미 챗봇입니다. 원하시는 프롬프트 주제나 개선하고 싶은 문장을 입력해 보세요.',
  },
];

const ChatbotPane: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: input.trim() };
    const aiReply: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'ai',
      text: `[챗봇 프리뷰 응답] "${input.trim()}"에 대한 추천 프롬프트 구조를 준비할 수 있습니다.`,
    };
    setMessages((prev) => [...prev, userMsg, aiReply]);
    setInput('');
  };

  return (
    <div className="pane-col" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="pane-head">
        <span>AI 챗봇 (Prompt Assistant)</span>
        <span className="mono">UI Shell</span>
      </div>

      <div
        className="code-view"
        style={{
          flex: 1,
          overflowY: 'auto',
          marginBottom: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '78%',
              padding: '10px 12px',
              borderRadius: 8,
              background: m.sender === 'user' ? 'rgba(88, 166, 255, 0.18)' : 'var(--code-bg)',
              border: '1px solid var(--border)',
            }}
          >
            <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>
              {m.sender === 'user' ? 'USER' : 'AI BOT'}
            </div>
            <div>{m.text}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="AI 챗봇에게 프롬프트 작성을 요청해 보세요..."
          style={{
            flex: 1,
            padding: '9px 12px',
            background: 'var(--code-bg)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            color: 'var(--text)',
          }}
        />
        <button type="submit" className="gh-btn green" style={{ padding: '8px 16px' }}>
          전송
        </button>
      </form>
    </div>
  );
};

export default ChatbotPane;
