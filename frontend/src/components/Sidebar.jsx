import Icon from "./Icon.jsx";

export default function Sidebar({ onNewChat, onSettings, messages, loading }) {
  return <aside className="sidebar">
    <div className="logo"><span className="brand-mark"><Icon name="brain" size={23}/></span><div>Research AI<small>LAB WORKSPACE</small></div></div>
    <button className="new-chat" onClick={onNewChat} disabled={loading}><Icon name="plus" size={18}/> 새 채팅</button>
    <div className="sidebar-label">WORKSPACE</div>
    <div className="nav-item active"><Icon name="chat" size={18}/> Chat</div>
    <div className="sidebar-label history-label">현재 대화 · 질문 목록</div>
    <div className="chat-history">
      {messages.filter(m => m.role === "user").slice(-10).map(m => <div className="history-item" key={m.id} title={m.content}>{m.content}</div>)}
      {!messages.length && <p className="muted">아직 질문이 없습니다.</p>}
    </div>
    <div className="sidebar-bottom">
      <button className="nav-item" onClick={onSettings}><Icon name="settings" size={18}/> 모델 설정</button>
      <div className="version">Research AI Studio · v1.0</div>
    </div>
  </aside>;
}
