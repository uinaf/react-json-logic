import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vite-plus/test";

const packageRoot = path.resolve(import.meta.dirname, "..");

const walkFiles = (dir: string): Array<string> => {
  if (!existsSync(dir)) {
    return [];
  }

  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);

    return entry.isDirectory() ? walkFiles(full) : [full];
  });
};

describe("package contract", () => {
  test("ships no CSS in src or dist", () => {
    const cssFiles = [
      ...walkFiles(path.join(packageRoot, "src")),
      ...walkFiles(path.join(packageRoot, "dist")),
    ].flatMap((file) => (file.endsWith(".css") ? [path.relative(packageRoot, file)] : []));

    expect(cssFiles).toEqual([]);
  });

  test("documents every data-rjl-* attribute in README.md", () => {
    const attrPattern = /\bdata-rjl-[a-z][a-z-]*\b/g;

    const srcAttrs = [
      ...new Set(
        walkFiles(path.join(packageRoot, "src"))
          .filter((file) => file.endsWith(".tsx"))
          .flatMap((file) => [...readFileSync(file, "utf8").matchAll(attrPattern)])
          .map((match) => match[0]),
      ),
    ].sort();

    const readme = readFileSync(path.join(packageRoot, "README.md"), "utf8");

    const readmeAttrs = [
      ...new Set([...readme.matchAll(attrPattern)].map((match) => match[0])),
    ].sort();

    expect(srcAttrs.length).toBeGreaterThan(0);
    expect(srcAttrs).toEqual(readmeAttrs);
  });
});
