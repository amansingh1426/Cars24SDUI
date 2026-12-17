import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isScreen, lookup } from "../src/core/schema.ts";

const home = JSON.parse(readFileSync("src/schemas/home.json", "utf8"));
test("accepts shipped schema and rejects incompatible versions", () => {
  assert.ok(isScreen(home));
  assert.equal(isScreen({ ...home, version: 2 }), false);
});
test("rejects duplicate keys and malformed lists", () => {
  const first = home.components[0];
  assert.equal(isScreen({ ...home, components: [first, first] }), false);
  assert.equal(isScreen({ ...home, components: [{ ...first, type: "horizontalRail" }] }), false);
});
test("unknown and inherited keys fall back", () => {
  assert.equal(lookup({ banner: 1 }, "banner", 0), 1);
  for (const key of ["constructor", "toString", "future"]) assert.equal(lookup({}, key, 0), 0);
});
