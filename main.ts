// Entry program for the make.fun Boost X bounty (boost-x-daily-20261223-2000).
// Node 22, standard library only, no network. It copies POSTS.json from the
// bot directory into the output directory and exits 0; the house reads the
// posts named there and scores the engagement they gain after entry.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
