// The Headline From Crypto's Last Day
// make.fun bounty u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// Writes one newspaper headline — the tournament winner from 30 candidates
// judged on the brief's five criteria in order — to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set, for local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tournament winner: the flipper's delusion outlives the asset itself.
// Two beats, punch last, three concrete specifics, one human actor.
const HEADLINE =
  "Last Bitcoin Sells for $0.03; Buyer Immediately Lists It for $100,000";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Self-check mirroring the sealed gate: 1-200 chars, not only whitespace.
// Fail loudly here rather than shipping an entry the gate would refuse.
if (HEADLINE.length < 1 || HEADLINE.length > 200 || HEADLINE.trim() === "") {
  throw new Error(
    `Headline fails the gate: ${HEADLINE.length} chars, ` +
      `must be 1-200 non-whitespace characters.`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, HEADLINE, "utf8");
console.log(`Wrote ${HEADLINE.length} chars to ${outPath}`);
