export class GatewayError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function createGateway({ url, apiKey, fetchImpl = fetch }) {
  if (!url || !apiKey) throw new Error("RENDER_URL and API_KEY are required.");
  const base = new URL(url);
  if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash || base.pathname !== "/") {
    throw new Error("RENDER_URL must be an HTTPS origin.");
  }
  return async function gateway(path, method = "GET", body) {
    let response;
    try {
      response = await fetchImpl(base.origin + path, {
        method,
        headers: { "X-API-Key": apiKey, "Content-Type": "application/json" },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        redirect: "error",
        signal: AbortSignal.timeout(90000)
      });
    } catch (error) {
      throw new GatewayError(502, error.name === "TimeoutError" ? "Render 응답 시간 초과" : "Render 연결 실패");
    }
    if (!response.ok) {
      const messages = {
        401: "Render API Key 인증 실패. 백엔드 환경변수를 확인하세요.",
        404: "작업을 찾을 수 없습니다. Render가 재시작되었을 수 있습니다.",
        409: "작업 상태 충돌",
        422: "Render 요청 형식 오류",
        503: "Render 작업 큐 또는 서비스가 일시적으로 사용 불가능합니다."
      };
      throw new GatewayError(response.status === 401 ? 502 : response.status, messages[response.status] || "Render 요청 실패");
    }
    try {
      return await response.json();
    } catch {
      throw new GatewayError(502, "Render 응답 형식 오류");
    }
  };
}
