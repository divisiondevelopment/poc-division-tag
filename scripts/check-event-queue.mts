import assert from "node:assert/strict";
import { applySend, type EventPayload } from "../src/lib/events.ts";

const item: EventPayload = {
  id: "e1",
  at: "2026-09-29T00:00:00.000Z",
  event: "scan",
  visitorId: "v1",
};

assert.deepEqual(applySend([], item, false), [item]);
assert.deepEqual(applySend([item], item, false), [item]);
assert.deepEqual(applySend([item], item, true), []);

console.log("event queue ok");
