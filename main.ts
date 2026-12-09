import { mkdirSync, writeFileSync } from "node:fs";

// Late Again: The One-Line Excuse-Off — one sharp, original excuse for
// being late. Why this line: it stacks three classic culprits (alarm,
// bus, motivation) into one shared failure, then lands the punchline by
// framing them as a group project where nobody showed up — relatable,
// self-deprecating, and it sounds like something you'd actually say
// while apologizing at the door.
const ENTRY =
  "Sorry I'm late — my alarm, my bus, and my motivation all agreed today was a group project and none of them showed up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
