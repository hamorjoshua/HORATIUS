import test from "node:test";
import assert from "node:assert/strict";
import { initRun, simulateAction, legalActions } from "../src/engine.js";
test("seeded runs replay exactly through JSON and only legal actions advance play", () => {
  for (const seed of [1, 19, 75]) {
    let original = initRun(seed),
      random = seed;
    assert.deepEqual(original, initRun(seed));
    assert.throws(() => simulateAction(original, ["invalid"]));
    for (let turn = 0; turn < 380 && !original.result; turn++) {
      const snapshot = JSON.stringify(original),
        actions = legalActions(original);
      assert.ok(actions.length, "nonterminal position has a move");
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      const a = actions[random % actions.length],
        next = simulateAction(original, a);
      assert.equal(JSON.stringify(original), snapshot);
      assert.deepEqual(next, simulateAction(JSON.parse(snapshot), a));
      original = next;
    }
    assert.ok(["Victory", "Defeat"].includes(original.result));
    assert.deepEqual(legalActions(original), []);
  }
});

test("a disconnected sacrifice reopens the adjacent return path", () => {
  const s = initRun();
  s.phase = "Return";
  s.tokens = [7, 8, 0, 0];
  s.acted = [0, 1];
  s.blockers = [4, 5, 9];
  const breached = simulateAction(s, ["Sacrifice", "N7", "Breach N4"]);
  assert.equal(breached.tokens[0], -1);
  const next = simulateAction(breached, ["Harvest"]);
  assert.equal(next.score, 5);
});
