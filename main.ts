import { mkdirSync, writeFileSync } from "node:fs";

// A thirsty houseplant texts its owner after a week without water —
// that is the whole entry. Fifteen words, eighty-nine characters, one
// dry comparison: parched soil with the crunch of a digestive biscuit.
const LINE =
  "My soil cracked on Wednesday. It now has the structural integrity of a digestive biscuit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
