import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word for Monday — the replacement name for Monday, chosen in this session.
// Brief: a single word that reads as a name, is easy to say and remember,
// feels brisk like the first day of a working week, and slides into any
// sentence where "Monday" would go ("See you on Launchday").
const WORD = "Launchday";

// The word must be one word: letters only, no spaces, 1-20 characters.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("word must be a single word of letters only");
}
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error("word must be 1-20 characters long");
}

// A day name reads as a name when it opens with a capital letter.
if (WORD[0] !== WORD[0].toUpperCase()) {
  throw new Error("word must start with a capital letter");
}

// A replacement name must not already be a weekday name.
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
if (WEEKDAYS.includes(WORD)) {
  throw new Error("word must not be an existing weekday name");
}

// It must slide into ordinary sentences wherever "Monday" would go.
const SAMPLES = ["See you on Monday.", "Monday morning standup.", "It is Monday again."];
for (const sample of SAMPLES) {
  const swapped = sample.replace("Monday", WORD);
  if (!swapped.includes(WORD) || swapped.includes("Monday")) {
    throw new Error("word does not fit a Monday sentence");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length}-character word to entry.txt`);
