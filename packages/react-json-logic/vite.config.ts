import uinaf, { env, ignorePatterns } from "@uinaf/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    dts: {
      generator: "tsgo",
    },
    exports: true,
  },
  lint: {
    extends: [uinaf],
    env,
    ignorePatterns,
    rules: {
      "react/refs": "off",
      "no-console": "off",
      "typescript/no-unsafe-type-assertion": "off",
      "unicorn/filename-case": ["error", { case: "kebabCase" }],
    },
  },
  fmt: {},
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
