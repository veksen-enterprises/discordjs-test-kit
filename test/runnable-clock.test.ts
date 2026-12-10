import { expect, it } from "vitest";
import { runnable } from "../src/internal/runnable-clock.js";

it("runs a wait shorter than a tick when it's due, not on the next 5ms tick", async () => {
  // Arrange
  const order: string[] = [];
  const done = new Promise<void>((resolve) =>
    setTimeout(() => {
      order.push("4ms timer");
      resolve();
    }, 4),
  );

  // Act
  runnable.setTimeout(() => order.push("1ms wait"), 1);
  await done;

  // Assert
  expect(order).toEqual(["1ms wait", "4ms timer"]);
});
