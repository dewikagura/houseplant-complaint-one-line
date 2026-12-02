import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — one text message a thirsty
// houseplant sends its owner after a week without water. 15 words,
// 89 characters, one sentence each side of a dry simile: the file IS the text.
const LINE =
  "My soil cracked on Wednesday. It now has the structural integrity of a digestive biscuit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
