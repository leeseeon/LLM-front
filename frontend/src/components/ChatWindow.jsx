import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import ChatMessage from "./ChatMessage.jsx";

const examples = [
  ["code", "코드 생성", "Python으로 REST API 호출 코드를 작성해줘."],
  ["database", "데이터 분석", "연구 데이터를 분석하는 방법을 설명해줘."],
  ["brain", "Agent AI", "LLM 기반 Agent AI의 구조를 설명해줘."],
  ["activity", "시스템 분석", "시스템 상태 분석 절차를 설명해줘."]
];
export default function ChatWindow({ messages, loading, status, onSelectPrompt }) {
  const bottom = useRef(null);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, loading]);
  return <section className="chat-window" aria-label="채팅 내용">
    {messages.length === 0 && <div className="welcome">
      <span className="welcome-mark"><Icon name="brain" size={40}/></span>
      <p className="eyebrow">RESEARCH WORKSPACE / 01</p>
      <h1>Research AI Studio</h1>
      <p className="welcome-subtitle">연구실 LLM에 연결하여 새로운 아이디어를 탐색하세요.</p>
      <div className="example-grid">{examples.map(([icon, title, prompt]) =>
        <button key={title} className="example-card" onClick={() => onSelectPrompt(prompt)}><Icon name={icon} size={22}/><span><strong>{title}</strong><small>{prompt}</small></span><span className="card-arrow">↗</span></button>
      )}</div>
    </div>}
    <div className="messages">
      {messages.map(m => <ChatMessage key={m.id} role={m.role} content={m.content}/>)}
      {loading && <div className="loading" role="status"><span className="spinner"/>{status}</div>}
      <div ref={bottom}/>
    </div>
  </section>;
}
