import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Thank you for writing; I am away recovering from an inbox I have been bravely ignoring, and I will reply properly when I return with actual enthusiasm.";

// One sentence, comfortably under the 200-character gate.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
