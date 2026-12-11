// letter-after-first-crypto-mistake — make.fun bounty
// u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b
// Writes one short, warm letter to a friend after their first crypto
// mistake to /output/entry.txt (UTF-8, 1-700 characters).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `Dear friend,

I know that sick feeling after you hit send and watched it drop — like you stepped on a trapdoor. I have sat there, refreshing a red chart as if staring could undo it.

Here is what I wish someone had told me: you did not lose because you are bad at this. You bought urgency instead of a reason you could say out loud. Feelings move faster than plans, every time.

So do not chase it tonight. Write why you bought in one sentence, and what would have to be true to buy again. That sentence is worth more than the coin was.

You are still curious enough to start — that counts. Start smaller, slower, reason first. I will be here for the next try.

Love, a friend who has been there`;

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 700;

function validateEntry(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < MIN_CHARS || codePoints > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${codePoints}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (text.includes("\r")) {
    throw new Error("entry must use LF line endings only");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  const readBack = readFileSync(OUT_PATH, "utf8");
  if (readBack !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  console.log(`wrote ${[...readBack].length} chars to ${OUT_PATH}`);
}

main();
