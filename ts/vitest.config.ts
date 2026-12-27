import { availableParallelism } from "node:os";
import { defineConfig } from "vitest/config";

const ci = process.env.CI === "true" || process.env.CI === "1";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    maxWorkers: ci ? undefined : Math.min(4, Math.max(1, Math.floor(availableParallelism() / 2))),
  },
});
