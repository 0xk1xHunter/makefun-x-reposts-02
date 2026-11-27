// makefun-x-reposts-02 entrypoint: copies POSTS.json to the output dir.
// Node 22, standard library only, no network access.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = resolve(botDir, "POSTS.json");
const destDir = resolve(outputDir);
const destPath = join(destDir, "POSTS.json");

if (!existsSync(sourcePath)) {
  throw new Error(`POSTS.json not found at ${sourcePath}`);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(sourcePath, destPath);
console.log(`Copied ${sourcePath} to ${destPath}`);
