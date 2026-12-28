import { useEffect, useRef } from "react";

import {
    BrainCircuit,
    LoaderCircle,
    Code2,
    Database,
    Bot,
    Activity
} from "lucide-react";

import ChatMessage from "./ChatMessage";

const examples = [
    {
        icon: Code2,
        title: "코드 생성",
        prompt: "Python으로 REST API 호출 코드를 작성해줘."
    },
    {
        icon: Database,
        title: "데이터 분석",
        prompt: "연구 데이터를 분석하는 방법을 설명해줘."
    },
    {
        icon: Bot,
        title: "Agent AI",
        prompt: "LLM 기반 Agent AI의 구조를 설명해줘."
    },
    {
        icon: Activity,
        title: "시스템 분석",
        prompt: "시스템 상태 분석 절차를 설명해줘."
    }
];

function ChatWindow({
    messages,
    loading,
    onSelectPrompt
}) {

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    return (
        <section className="chat-window">

            {messages.length === 0 && (

                <div className="welcome">

                    <BrainCircuit
                        size={64}
                        className="welcome-logo"
                    />

                    <h1>Research AI Studio</h1>

                    <p>
                        Local LLM & Intelligent Agent Platform
                    </p>

                    <div className="example-grid">

                        {examples.map((item) => {

                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.title}
                                    className="example-card"
                                    onClick={() =>
                                        onSelectPrompt(item.prompt)
                                    }
                                >
                                    <Icon size={22} />
                                    <span>{item.title}</span>
                                </button>
                            );
                        })}

                    </div>

                </div>

            )}

            <div className="messages">

                {messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        role={message.role}
                        content={message.content}
                    />
                ))}

                {loading && (
                    <div className="loading">

                        <LoaderCircle
                            size={20}
                            className="spinner"
                        />

                        연구실 LLM에서 추론 중...

                    </div>
                )}

                <div ref={bottomRef} />

            </div>

        </section>
    );
}

export default ChatWindow;