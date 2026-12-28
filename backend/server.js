import { createApp } from "./app.js";
import { createGateway } from "./client.js";

const gateway = createGateway({
  url: process.env.RENDER_URL || "https://llm-api-eo7h.onrender.com",
  apiKey: process.env.API_KEY
});
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
createApp(gateway).listen(port, "127.0.0.1", () => {
  console.log("Research AI backend listening on http://127.0.0.1:" + port);
});
