// The Cold-Email Subject Line Formula
// Writes one reusable fill-in cold-email subject-line formula with one filled example to /output/entry.txt for the judge to weigh.
// Gate: UTF-8 text, 1-280 characters, not only white space; task cap 39 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Formula: [Name], noticed [trigger] \u2014 want [outcome] in [timeframe], without [pain]?\nExample: Maya, noticed your Austin clinic added Saturdays \u2014 want weekend slots filled in 14 days, without hiring another receptionist?";

// Refuse anything the gate or the word cap would reject, so the text lands exactly as written.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.trim().length < 1 || entry.length > 280 || wordCount > 39) {
  throw new Error(`entry is ${entry.length} chars / ${wordCount} words; gate needs 1-280 chars, at most 39 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/280 chars, ${wordCount}/39 words)`);
