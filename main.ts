// One-line excuse for missing a 9 AM call.
// Revision: anchored the mishap at 8:55 so it reads as a believable
// five-minutes-before timing slip, dropped the repeated "missed", and
// sharpened the generic "live performance" into "the encore was live" —
// the shower rehearsal becomes the show, the call its forgotten encore.
// Still no alarm, traffic, or oversleeping clichés.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed the 9 AM call — my 8:55 shower rehearsal of my update ran long; I forgot the encore was live.";

function validateExcuse(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`Excuse must be 1-120 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Excuse must be a single line");
  }
}

validateExcuse(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

console.log(`Wrote ${excuse.length}-character excuse to ${join(outputDir, "entry.txt")}`);
