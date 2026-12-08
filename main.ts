// The GPS Has No Idea Where You Are — writes one GPS-voice joke line to
// /output/entry.txt. Gate: UTF-8 text of 1 to 200 characters, single line.
// The humour comes from the navigation voice's calm, cheerful confidence
// while it quietly admits the route was invented: no "recalculating" gag.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The punchline: after the pointless out-and-back, both driver and device
// agree to pretend it was intentional — the scenic route all along.
const ENTRY =
  "Continue straight for nine miles, then make a U-turn and continue straight for nine miles, at which point we will both pretend this was the scenic route all along.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
