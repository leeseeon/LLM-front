import Icon from "./Icon.jsx";
export default function ChatInput({ message, setMessage, onSend, loading }) {
  function keydown(event) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (!loading && message.trim()) onSend();
    }
  }
  return <div className="input-container">
    <div className="input-box">
      <textarea aria-label="사용자 프롬프트" value={message} onChange={e => setMessage(e.target.value)} onKeyDown={keydown} placeholder="프롬프트를 입력하세요…" rows={3} maxLength={32000}/>
      <div className="input-toolbar"><span>Qwen3:4B <span className="separator">·</span> Shift + Enter 줄바꿈</span><button className="send-button" onClick={onSend} disabled={loading || !message.trim()} aria-label="메시지 전송"><Icon name="arrow" size={22}/></button></div>
    </div>
    <div className="input-caption">Codespaces → Render → Laboratory LLM · 각 질문은 독립적으로 처리됩니다.</div>
  </div>;
}
