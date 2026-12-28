import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "./app.js";
import { createGateway } from "./client.js";

test("gateway authenticates requests without exposing the key in the URL", async () => {
  const gateway = createGateway({
    url: "https://example.com", apiKey: "test-only",
    fetchImpl: async (url, options) => {
      assert.equal(url, "https://example.com/tasks");
      assert.equal(options.headers["X-API-Key"], "test-only");
      assert.equal(options.method, "POST");
      return new Response(JSON.stringify({ status: "pending" }));
    }
  });
  assert.deepEqual(await gateway("/tasks", "POST", { prompt: "test" }), { status: "pending" });
});

test("task submission, polling, deletion and input validation", async () => {
  const id = "12345678-1234-4234-8234-123456789abc";
  const calls = [];
  const server = createApp(async (path, method, body) => {
    calls.push({ path, method, body });
    return path === "/tasks" ? { task_id: id, status: "pending" } :
      { task_id: id, status: "completed", response: "ok" };
  }).listen(0, "127.0.0.1");
  try {
    await new Promise((resolve, reject) => { server.once("listening", resolve); server.once("error", reject); });
    const url = "http://127.0.0.1:" + server.address().port;
    const post = body => fetch(url + "/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    assert.equal((await post({ message: "" })).status, 400);
    const created = await post({ message: "test", system_prompt: "system" });
    assert.equal(created.status, 201);
    assert.equal((await created.json()).task_id, id);
    assert.deepEqual(calls[0].body, { prompt: "test", model: "qwen3:4b", system_prompt: "system" });
    assert.equal((await fetch(url + "/api/tasks/" + id).then(r => r.json())).response, "ok");
    assert.equal((await fetch(url + "/api/tasks/" + id, { method: "DELETE" })).status, 204);
    assert.equal((await fetch(url + "/api/tasks/bad")).status, 400);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
