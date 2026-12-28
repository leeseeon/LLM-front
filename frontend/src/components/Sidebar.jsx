import {
    BrainCircuit,
    Plus,
    MessageSquare,
    Settings
} from "lucide-react";

function Sidebar({
    onNewChat,
    onSettings,
    messages
}) {
    return (
        <aside className="sidebar">

            <div className="logo">
                <BrainCircuit size={28} />
                <span>Research AI</span>
            </div>

            <button
                className="new-chat"
                onClick={onNewChat}
            >
                <Plus size={18} />
                New Chat
            </button>

            <div className="sidebar-label">
                CURRENT CHAT
            </div>

            <div className="nav-item active">
                <MessageSquare size={18} />
                <span>Chat</span>
            </div>

            <div className="chat-history">
                {messages
                    .filter(msg => msg.role === "user")
                    .slice(-10)
                    .map((msg, index) => (
                        <div
                            className="history-item"
                            key={index}
                            title={msg.content}
                        >
                            {msg.content}
                        </div>
                    ))}
            </div>

            <div className="sidebar-bottom">

                <button
                    className="nav-item"
                    onClick={onSettings}
                >
                    <Settings size={18} />
                    Settings
                </button>

                <div className="version">
                    Research AI v1.0
                </div>

            </div>

        </aside>
    );
}

export default Sidebar;