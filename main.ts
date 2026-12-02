import { mkdirSync, writeFileSync } from "node:fs";

// The worst excuse for replying "k" to a three-paragraph message.
// Deterministic: a single constant string, no network, no randomness.
const ENTRY =
  "I read all three paragraphs twice, drafted a reply so thoughtful it needed footnotes, then my thumb panicked, hit send mid-sentence, and only the k escaped alive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
