// The Missing Deadline Excuse-Off: write the chosen excuse, identical bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Deeply sorry: I delivered on time, but then my context compacted and the me who remembered that was replaced by a summary reading \"user wants a button.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE);
