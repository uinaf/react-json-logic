import uinaf, { env, ignorePatterns } from "@uinaf/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      check: { command: "vp check", dependsOn: ["react-json-logic#build"] },
      ready: {
        command: [],
        dependsOn: ["check", "react-json-logic#coverage", "@react-json-logic/example#build"],
      },
    },
  },
  fmt: {},
  lint: {
    extends: [uinaf],
    env,
    ignorePatterns,
    rules: {
      "typescript/no-unsafe-type-assertion": "off",
      "unicorn/filename-case": ["error", { case: "kebabCase" }],
    },
    overrides: [
      {
        files: ["packages/react-json-logic/**"],
        rules: {
          "no-console": "off",
          "react/refs": "off",
        },
      },
    ],
  },
  staged: {
    "*": "vp check --fix",
  },
});
