// Defend Your Weirdest Food Combo in One Line
// Writes the one-line defense to /output/entry.txt (program/v1 harness).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kimchi folded into vanilla ice cream is fermentation meeting dairy at its logical end, a hot-cold truce in a single spoonful, and the reason my roommate now takes his dinner standing in the hallway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
