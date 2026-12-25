import { defineConfig } from "vitest/config";

import { testDatabaseUrl } from "./tests/integration/test-database.ts";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    projects: [
      {
        extends: true,
        test: { name: "unit", include: ["tests/unit/**/*.test.ts"] },
      },
      {
        extends: true,
        test: {
          name: "integration",
          include: ["tests/integration/**/*.test.ts"],
          globalSetup: ["tests/integration/global-setup.ts"],
          // Every file shares one database.
          fileParallelism: false,
          env: {
            DATABASE_URL: testDatabaseUrl(),
            BETTER_AUTH_SECRET: "test-only-secret-not-used-anywhere-else",
            BETTER_AUTH_URL: "http://localhost:3000",
          },
        },
      },
    ],
  },
});
