import { useState } from "react";
import Icon from "./Icon.jsx";
export default function SettingsPanel({ systemPrompt, onApply, onClose }) {
  const [draft, setDraft] = useState(systemPrompt);
  return <div className="settings-overlay" onClick={onClose}>
    <aside className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title" onClick={event => event.stopPropagation()} onKeyDown={event => { if (event.key === "Escape") onClose(); }}>
      <div className="settings-header"><h2 id="settings-title">모델 설정</h2><button className="icon-button" onClick={onClose} aria-label="설정 닫기"><Icon name="close"/></button></div>
      <div className="setting-group"><label>Model</label><div className="setting-value">Qwen3:4B</div></div>
      <div className="setting-group"><label htmlFor="system-prompt">System Prompt</label><textarea id="system-prompt" value={draft} onChange={e => setDraft(e.target.value)} rows={10} maxLength={8000} autoFocus/><p className="muted">{draft.length} / 8000</p></div>
      <div className="setting-group"><label>Inference engine</label><div className="setting-value">Ollama / Laboratory PC</div></div>
      <div className="setting-group"><label>API gateway</label><div className="setting-value">Render FastAPI</div></div>
      <button className="primary-button" onClick={() => onApply(draft)}>설정 적용</button>
      <p className="muted">다음 요청부터 적용됩니다. 추론 파라미터는 아직 지원하지 않습니다.</p>
    </aside>
  </div>;
}
