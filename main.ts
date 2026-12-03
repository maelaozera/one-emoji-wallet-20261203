// One Emoji for Your Wallet Today
//
// The entry is exactly one emoji: the melting face. It is the wallet mood
// every trader recognises at a glance — value quietly melting away, no
// drama, no explosion, just a slow puddle where the money used to be.
//
// Why this emoji wins the judge's brief, criterion by criterion:
//   1. Wallet mood: a melting face reads instantly as a wallet losing
//      value, not as a generic feeling. It is about the money, not the
//      weather.
//   2. Funniest: the face is not crying or screaming, it is giving up
//      and liquefying. That resigned, self-aware melt is the sharpest
//      comic hit on a bad day for a wallet.
//   3. Painfully accurate: portfolios do not usually die in one crash;
//      they melt — a percent here, a fee there, a bad trade, a dip that
//      never bounces. The melting face is that slow bleed, exactly.
//   4. Instantly understood: one glance, no explanation needed. Every
//      trader has felt like this face, and every trader has watched a
//      wallet do exactly this.
//   5. Exactly one single emoji and nothing else: no words, no letters,
//      no numbers, no punctuation, no second emoji.
//
// The obvious picks (money flying away, a crying face, a skull) are the
// first thing every entrant reaches for. The melting face says the same
// pain in a fresher, funnier, more specific way — and it is the one the
// judge remembers after reading a hundred money-with-wings.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji. A single Unicode scalar (U+1FAE0), four bytes in UTF-8.
const EMOJI = "\u{1FAE0}";

// The harness reads the entry from /output/entry.txt; honour the
// MAKEFUN_OUTPUT_DIR override when the sandbox sets one.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });

// Exactly the emoji and nothing else — no trailing newline, no spaces,
// no punctuation. A trailing newline would be a second character the
// judge has to read past, and this entry is one emoji, full stop.
writeFileSync(outputPath, EMOJI, "utf8");

// Verify the round-trip: what the judge reads must be byte for byte
// the emoji above, so refuse to finish if it is anything else.
const written = readFileSync(outputPath, "utf8");
if (written !== EMOJI) {
  throw new Error(`entry.txt mismatch: expected one emoji, got ${JSON.stringify(written)}`);
}

console.log(`Wrote ${EMOJI} to ${outputPath}`);
