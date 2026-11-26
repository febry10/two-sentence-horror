import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "I've been leaving the front door unlocked for my husband, who works nights and always forgets his keys. " +
  "This morning I found his keys on the kitchen table, next to a note in his handwriting: Don't let me in tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, ENTRY, { encoding: "utf8", mode: 0o644 });
console.log(ENTRY);
process.exit(0);
