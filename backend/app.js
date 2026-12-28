import express from "express";
import { GatewayError } from "./client.js";

const DEFAULT_SYSTEM = "너는 유용한 AI Assistant이다.";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function createApp(gateway) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "512kb" }));
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
  });

  app.get("/api/health", (req, res) => res.json({ status: "running", model: "qwen3:4b" }));

  app.post("/api/tasks", async (req, res) => {
    const { message, system_prompt = DEFAULT_SYSTEM } = req.body ?? {};
    if (typeof message !== "string" || !message.trim() || message.length > 32000 ||
        typeof system_prompt !== "string" || system_prompt.length > 8000) {
      return res.status(400).json({ error: "프롬프트 입력 범위를 확인하세요." });
    }
    const task = await gateway("/tasks", "POST", {
      prompt: message.trim(), model: "qwen3:4b", system_prompt
    });
    res.status(201).json({ task_id: task.task_id, status: task.status });
  });

  app.get("/api/tasks/:id", async (req, res) => {
    if (!UUID.test(req.params.id)) return res.status(400).json({ error: "잘못된 작업 ID" });
    const task = await gateway("/tasks/" + req.params.id);
    res.json({
      task_id: task.task_id,
      status: task.status,
      response: task.response,
      error: task.status === "failed" ? "연구실 LLM 추론 실패" : null
    });
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    if (!UUID.test(req.params.id)) return res.status(400).json({ error: "잘못된 작업 ID" });
    await gateway("/tasks/" + req.params.id, "DELETE");
    res.status(204).end();
  });

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err instanceof GatewayError) {
      return res.status(err.status >= 400 && err.status < 600 ? err.status : 502).json({ error: err.message });
    }
    if (err.type === "entity.too.large") return res.status(413).json({ error: "요청이 너무 큽니다." });
    if (err instanceof SyntaxError && err.status === 400) return res.status(400).json({ error: "잘못된 JSON 요청" });
    console.error("Backend request failed:", err.name);
    res.status(500).json({ error: "백엔드 내부 오류" });
  });
  return app;
}
