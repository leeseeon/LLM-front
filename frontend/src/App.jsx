import { useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import ChatInput from "./components/ChatInput.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import { sendMessage } from "./services/api.js";
import "./App.css";

const DEFAULT_SYSTEM = "너는 유용한 AI Assistant이다.";
const entry = (role, content) => ({ id: crypto.randomUUID(), role, content });

export default function App() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_SYSTEM);
  const busy = useRef(false);

  async function handleSend() {
    const prompt = message.trim();
    if (!prompt || busy.current) return;
    busy.current = true;
    setMessages(prev => [...prev, entry("user", prompt)]);
    setMessage("");
    setLoading(true);
    setStatus("요청 준비 중…");
    try {
      const answer = await sendMessage(prompt, systemPrompt, setStatus);
      setMessages(prev => [...prev, entry("assistant", answer || "(빈 응답)")]);
    } catch (error) {
      setMessages(prev => [...prev, entry("error", error.message || "알 수 없는 오류")]);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  function newChat() {
    if (busy.current) return;
    setMessages([]);
    setMessage("");
  }

  return <div className="app">
    <Sidebar messages={messages} loading={loading} onNewChat={newChat} onSettings={() => setSettingsOpen(true)}/>
    <main className="main">
      <Header loading={loading} onNewChat={newChat} onSettings={() => setSettingsOpen(true)}/>
      <ChatWindow messages={messages} loading={loading} status={status} onSelectPrompt={setMessage}/>
      <ChatInput message={message} setMessage={setMessage} loading={loading} onSend={handleSend}/>
    </main>
    {settingsOpen && <SettingsPanel systemPrompt={systemPrompt} onClose={() => setSettingsOpen(false)} onApply={value => { setSystemPrompt(value); setSettingsOpen(false); }}/>}
  </div>;
}
