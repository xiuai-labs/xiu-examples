import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { evaluateBalance } from "../account-api-reconcile/check-balance.mjs";

const root = path.resolve(import.meta.dirname, "..");

test("all JSON example files parse cleanly", () => {
  const jsonFiles = [
    "claude-code/settings.example.json",
    "opencode/opencode.example.json",
    "cline/settings.example.json",
    "vercel-ai-sdk/package.json",
    "openai-node/package.json",
  ];
  for (const rel of jsonFiles) {
    const raw = fs.readFileSync(path.join(root, rel), "utf8");
    const parsed = JSON.parse(raw);
    assert.equal(typeof parsed, "object");
  }
});

test("no deprecated brand names or real secrets exist in templates", () => {
  const forbidden = /xiurouter|xiustore|xiubench|xiugeo|sk-ant-|sk-proj-|ghp_|gho_/i;
  const relPath = (p) => path.relative(root, p);
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        if (relPath(full) === "test/validate-templates.test.mjs") continue;
        const text = fs.readFileSync(full, "utf8");
        assert.doesNotMatch(text, forbidden, `Forbidden token found in ${relPath(full)}`);
      }
    }
  };
  walk(root);
});

test("evaluateBalance flags balances below threshold", () => {
  assert.deepEqual(evaluateBalance({ balance_usd: 120.5 }, 50), {
    ok: true,
    balanceUsd: 120.5,
    thresholdUsd: 50,
  });
  assert.deepEqual(evaluateBalance({ data: { balance_usd: 12.25 } }, 50), {
    ok: false,
    balanceUsd: 12.25,
    thresholdUsd: 50,
  });
  assert.deepEqual(evaluateBalance({}, 50), {
    ok: false,
    reason: "missing_numeric_balance",
  });
});
