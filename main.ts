// Defend Your Weirdest Food Combo in One Line
// Writes the one-line defense to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output, program/v1 harness).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kimchi folded into vanilla ice cream is fermentation meeting dairy at its logical end, a hot-cold truce in a single spoonful, and the reason my roommate now takes his dinner standing in the hallway.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${OUT_DIR}/entry.txt`);
