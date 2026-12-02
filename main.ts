// A neglected houseplant lodges its protest after seven dry days.
// The soil split midweek, and the plant has tallied the damage.
// It states the wreckage matter-of-factly, holding its sharpest word until the end.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Seven days without water. My soil cracked on Wednesday; structurally, I am now a digestive biscuit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
