import { availableParallelism } from "node:os";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    maxWorkers: process.env.CI || availableParallelism() <= 4 ? undefined : 4,
  },
});
