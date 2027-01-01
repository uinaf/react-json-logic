import { defineConfig } from "vite-plus";

export default defineConfig({
  build: {
    outDir: "dist",
  },
  run: {
    tasks: {
      build: { command: "vp build", dependsOn: ["react-json-logic#build"] },
    },
  },
});
