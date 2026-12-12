// Boost X entry runner.
// The house reads POSTS.json from the repository itself; this program only
// copies that file into the output directory, exactly and deterministically.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");
copyFileSync(source, target);
process.exitCode = 0;
