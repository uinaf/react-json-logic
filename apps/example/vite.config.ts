import uinaf, { env, ignorePatterns } from "@uinaf/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  build: {
    outDir: "dist",
  },
  lint: {
    extends: [uinaf],
    env,
    ignorePatterns,
    rules: {
      "anti-slop/no-runtime-typeof": "off",
      "anti-slop/require-safety-comment-for-type-assertion": "off",
      "typescript/no-unsafe-type-assertion": "off",
      "unicorn/filename-case": ["error", { case: "kebabCase" }],
    },
  },
  fmt: {},
});
