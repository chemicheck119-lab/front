import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import pagePaths from "../src/pagePaths.json" with { type: "json" };

const output = resolve(import.meta.dirname, "../dist/pages");
const entry = resolve(output, "index.html");

// GitHub Pages serves static files for direct visits and page refreshes.
for (const path of Object.values(pagePaths)) {
  if (path === "/") continue;
  const directory = resolve(output, path.slice(1));
  await mkdir(directory, { recursive: true });
  await copyFile(entry, resolve(directory, "index.html"));
}
