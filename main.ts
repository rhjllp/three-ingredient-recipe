// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry
// Writes one line naming three cheap ingredients plus the small trick
// that makes the dish taste like fine dining, to /output/entry.txt,
// and verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "Butter, eggs, parmesan: brown the butter till it smells like hazelnuts, scramble eggs low and slow in it, shower with parmesan — hotel-breakfast luxury.";

// Character gate: at most 160 characters, one line.
// All three ingredients are named before the colon; the trick follows.
// Browned butter is the one move that makes cheap eggs taste expensive.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-160 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: recipe written (" + entry.length + " chars).");
