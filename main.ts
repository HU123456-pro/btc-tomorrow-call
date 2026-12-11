// BTC Tomorrow: The Sharpest One-Line Call — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Written after BTC lost the $48,000 level near $47,300: one exact close, one
// mechanism (forced long unwinds into thin weekend liquidity), no range to
// hide in.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "BTC closes tomorrow at $46,420: the $48,000 break forces leveraged longs to unwind into thin weekend books, and dip-buyers wait for the flush.";

// The sealed gate accepts only UTF-8 text of 1 to 160 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-160`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
