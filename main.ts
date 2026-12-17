// Cron Job Confessions: a 140-character one-line excuse.
// Node standard library only; writes exactly one line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the asterisks looked like redaction, not an order, and the
// monthly report paid for it 43,200 times (the minutes in a 30-day month).
const line =
  "Sorry, I thought '* * * * *' meant the schedule was censored for privacy, so your monthly report arrived 43,200 times, unredacted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
