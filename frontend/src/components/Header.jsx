import Icon from "./Icon.jsx";
export default function Header({ onSettings, onNewChat, loading }) {
  return <header className="header">
    <div className="model-info"><Icon name="brain" size={23}/><div><strong>Qwen3:4B</strong><span className="model-description">Laboratory LLM · Remote inference</span></div></div>
    <div className="header-actions">
      <button className="icon-button mobile-new" onClick={onNewChat} disabled={loading} aria-label="새 채팅"><Icon name="plus"/></button>
      <button className="icon-button" onClick={onSettings} aria-label="모델 설정"><Icon name="settings"/></button>
    </div>
  </header>;
}
