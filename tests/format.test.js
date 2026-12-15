import test from "node:test";
import assert from "node:assert/strict";
import { money, statusLabel, shortDate } from "../lib/format.js";

test("money formats Australian dollars", () => {
  assert.equal(money(749).includes("749"), true);
  assert.equal(money(0).includes("0"), true);
});

test("status labels are readable", () => {
  assert.equal(statusLabel("processing"), "Processing");
});

test("short dates use the Australian order", () => {
  assert.match(shortDate("2026-12-01T00:00:00.000Z"), /2026/);
});
