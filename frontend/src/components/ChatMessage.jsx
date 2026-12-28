import {
    Bot,
    User,
    Copy,
    Check
} from "lucide-react";

import { useState } from "react";

function ChatMessage({ role, content }) {

    const [copied, setCopied] = useState(false);

    const isUser = role === "user";

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(content);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1500);

        } catch {
            setCopied(false);
        }
    }

    return (
        <div className={`message-row ${role}`}>

            <div className={`avatar ${role}`}>
                {isUser
                    ? <User size={20} />
                    : <Bot size={20} />
                }
            </div>

            <div className="message-body">

                <div className="message-author">
                    {isUser ? "You" : "Research AI"}
                </div>

                <div className="message-content">
                    {content}
                </div>

                {!isUser && (
                    <button
                        className="copy-button"
                        onClick={handleCopy}
                        aria-label="응답 복사"
                    >
                        {copied
                            ? <Check size={16} />
                            : <Copy size={16} />
                        }
                    </button>
                )}

            </div>

        </div>
    );
}

export default ChatMessage;