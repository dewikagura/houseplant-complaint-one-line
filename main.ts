import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — a parched houseplant texts its
// owner after seven days with no water. 15 words, 89 characters, one
// sentence on either side of a dry simile: this file IS the message.
const LINE =
  "My soil cracked on Wednesday. It now has the structural integrity of a digestive biscuit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
