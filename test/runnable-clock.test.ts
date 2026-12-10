import { afterEach, expect, it, vi } from "vitest";

// The clock keeps one instance per process under this key; the test loads a fresh one.
const KEY = Symbol.for("discordjs-test-kit.runnable-clock");
const store = globalThis as Record<symbol, unknown>;
const shared = store[KEY];

afterEach(() => {
  store[KEY] = shared;
  vi.unstubAllGlobals();
});

it("wakes when a wait shorter than a tick is due, not on the next 5ms tick", async () => {
  // Arrange: a clock that takes this spy as its setTimeout when it loads
  const delays: number[] = [];
  vi.stubGlobal("setTimeout", (fn: () => void, ms: number) => {
    delays.push(ms);
    return { unref() {} } as unknown as ReturnType<typeof setTimeout>;
  });
  delete store[KEY];
  vi.resetModules();
  const { runnable } = await import("../src/internal/runnable-clock.js");

  // Act
  runnable.setTimeout(() => {}, 1);

  // Assert: the clock arms its timer for the wait, about 1ms away
  expect(delays.at(-1)).toBeLessThanOrEqual(1);
});
