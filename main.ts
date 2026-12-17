// The Cold-Email Subject Line Formula
// A reusable fill-in subject-line formula plus one filled example, together
// under 40 words, written to /output/entry.txt for the pairwise judge.
// Gate: UTF-8 text of 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// The formula stacks four openers a busy stranger respects: their name, a
// noticed trigger, a timed outcome, and the pain they get to skip.
const formula =
  "Formula: [Name], noticed [trigger] — want [outcome] in [timeframe], without [pain]?";
const example =
  "Example: Maya, noticed your Austin clinic added Saturdays — want weekend slots filled in 14 days, without hiring another receptionist?";
const entry = formula + "\n" + example;

const words = entry.trim().split(/\s+/).length;
if (entry.trim().length < 1 || entry.length > 280 || words >= 40) {
  throw new Error(`entry is ${entry.length} chars / ${words} words; needs 1-280 chars and under 40 words`);
}

// Formula first, filled example second: the judge sees both halves at a glance.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/280 chars, ${words}/39 words)`);
