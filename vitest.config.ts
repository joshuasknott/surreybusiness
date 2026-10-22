import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "server",
          include: ["packages/**/*.test.ts", "apps/business/src/**/*.test.ts"],
          environment: "node",
        },
      },
    ],
  },
});
