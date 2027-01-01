import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    dts: {
      generator: "tsgo",
    },
    exports: true,
  },
  run: {
    tasks: {
      build: "vp pack",
      coverage: { command: "vp test run --coverage", dependsOn: ["build"] },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.d.ts", "src/index.ts"],
      thresholds: {
        lines: 97,
        functions: 95,
        branches: 90,
        statements: 97,
      },
    },
  },
});
