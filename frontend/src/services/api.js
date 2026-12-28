const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function request(path, method = "GET", body) {
  const response = await fetch(path, {
    method,
    ...(body === undefined ? {} : {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }),
    signal: AbortSignal.timeout(100000)
  });
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || "백엔드 연결 실패 (" + response.status + ")");
  if (!data) throw new Error("백엔드 응답 형식 오류");
  return data;
}

export async function sendMessage(message, systemPrompt, onStatus = () => {}) {
  onStatus("Render에 작업 등록 중…");
  const task = await request("/api/tasks", "POST", { message, system_prompt: systemPrompt });
  if (!task.task_id) throw new Error("작업 ID가 없습니다.");
  const path = "/api/tasks/" + encodeURIComponent(task.task_id);
  const deadline = Date.now() + 600000;
  while (Date.now() < deadline) {
    const result = await request(path);
    if (result.status === "completed" || result.status === "failed") {
      // Cleanup is best effort; never discard an answer if deletion fails.
      request(path, "DELETE").catch(() => {});
      if (result.status === "failed") throw new Error(result.error || "연구실 LLM 추론 실패");
      return result.response ?? "";
    }
    onStatus(result.status === "processing" ? "연구실 LLM 추론 중…" : "연구실 Worker 연결 대기 중…");
    await sleep(2500);
  }
  throw new Error("LLM 응답 시간 초과. 연구실 Worker 상태를 확인하세요.");
}
