import express from "express";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";
import { createGateway } from "./client.js";
import { createAuth } from "./auth.js";

const deployed = process.env.RENDER === "true" || process.env.NODE_ENV === "production";
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
const gateway = createGateway({
  url: process.env.RENDER_URL || "https://llm-api-eo7h.onrender.com",
  apiKey: process.env.API_KEY
});
const app = express();
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set("X-Content-Type-Options", "nosniff");
  res.set("X-Frame-Options", "DENY");
  res.set("Referrer-Policy", "no-referrer");
  next();
});
// Public liveness probe; contains no model data or credentials.
app.get("/health", (req, res) => res.json({ status: "ok" }));

if (deployed || process.env.APP_USER || process.env.APP_PASSWORD) {
  app.use(createAuth(process.env.APP_USER, process.env.APP_PASSWORD));
}
// Block cross-origin browser mutations, including cached Basic credentials.
app.use("/api", (req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD" &&
      req.get("sec-fetch-site") === "cross-site") {
    return res.status(403).json({ error: "Cross-site request denied" });
  }
  next();
});
app.use(createApp(gateway));
if (deployed) {
  const dist = fileURLToPath(new URL("../frontend/dist/", import.meta.url));
  if (!existsSync(dist + "index.html")) throw new Error("Missing frontend/dist; run the frontend build.");
  app.use(express.static(dist, { index: "index.html" }));
}
app.listen(port, deployed ? "0.0.0.0" : "127.0.0.1", () => {
  console.log("Research AI Studio listening on port " + port);
});
