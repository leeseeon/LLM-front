import { createHash, timingSafeEqual } from "node:crypto";

export function createAuth(username, password) {
  if (!username || username.includes(":") || !password || password.length < 16) {
    throw new Error("APP_USER and APP_PASSWORD (at least 16 characters) are required.");
  }
  const hash = value => createHash("sha256").update(value, "utf8").digest();
  const expected = hash(username + ":" + password);
  return (req, res, next) => {
    const header = req.get("authorization") || "";
    const match = /^Basic ([A-Za-z0-9+/]+={0,2})$/i.exec(header);
    if (match && timingSafeEqual(hash(Buffer.from(match[1], "base64").toString("utf8")), expected)) return next();
    res.set("WWW-Authenticate", 'Basic realm="Research AI Studio", charset="UTF-8"');
    res.set("Cache-Control", "no-store");
    return res.status(401).send("Authentication required.");
  };
}
