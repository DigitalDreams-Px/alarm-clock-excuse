import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's excuse, in its own voice.
const line =
  "I rang. You snoozed me in your sleep, then woke up mad at me. Rude.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
