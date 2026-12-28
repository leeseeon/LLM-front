export async function sendMessage(message, systemPrompt) {
    const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: message,
            system_prompt: systemPrompt
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || data.detail || "API 요청 실패"
        );
    }

    return data.response;
}