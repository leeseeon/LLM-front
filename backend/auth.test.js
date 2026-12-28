import { test } from "node:test";
import assert from "node:assert/strict";
import { createAuth } from "./auth.js";

test("requires strong configured credentials", () => {
  assert.throws(() => createAuth("research", ""));
  assert.throws(() => createAuth("research", "short"));
});
test("rejects missing and wrong authorization, accepts correct credentials", () => {
  const password = "test-only-password-123";
  const auth = createAuth("research", password);
  for (const [header, expected] of [
    ["", false],
    ["Basic " + Buffer.from("research:wrong").toString("base64"), false],
    ["Basic " + Buffer.from("research:" + password).toString("base64"), true]
  ]) {
    let passed = false, status = 0;
    const res = { set() { return this; }, status(code) { status = code; return this; }, send() { return this; } };
    auth({ get: () => header }, res, () => { passed = true; });
    assert.equal(passed, expected);
    assert.equal(status, expected ? 0 : 401);
  }
});
