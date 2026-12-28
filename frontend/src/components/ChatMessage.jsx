import { useState } from "react";
import Icon from "./Icon.jsx";

export default function ChatMessage({ role, content }) {
  const [copied, setCopied] = useState(false);
  const user = role === "user";
  const error = role === "error";
  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }
  return <article className={"message-row " + role}>
    <div className={"avatar " + role}><Icon name={user ? "user" : "brain"} size={19}/></div>
    <div className="message-body">
      <div className="message-author">{user ? "You" : error ? "연결 오류" : "Research AI"}</div>
      <div className="message-content">{content}</div>
      {!user && !error && <button className="copy-button" onClick={copy} aria-label="응답 복사"><Icon name={copied ? "check" : "copy"} size={15}/>{copied ? "복사됨" : "복사"}</button>}
    </div>
  </article>;
}
