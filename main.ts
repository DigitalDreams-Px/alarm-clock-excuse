import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's excuse, in its own voice.
// First-person, playful and put-upon: it did its job and still got blamed.
// One line, 67 characters.
const line =
  "I rang. You snoozed me in your sleep, then woke up mad at me. Rude.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
