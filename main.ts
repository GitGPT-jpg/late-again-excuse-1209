import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// One-line excuse for arriving late: one sentence, under 140 characters.
// Traffic-plus-alarm is the stock excuse everyone has heard, so twist a
// transport excuse into a loop instead: the rescue vehicle meets the
// thing it was rescuing people from. Ground it at a level crossing so
// it still sounds like something a latecomer could actually say.
const line = "Sorry I'm late — my train was cancelled, so I took the replacement bus, which got stuck behind the train at the crossing.";

if (line.length > 140) {
  throw new Error(`Entry too long: ${line.length} chars (limit 140)`);
}

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
