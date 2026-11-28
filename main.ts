// The Printer Finally Answers — competition entry.
// You reinstalled my driver four times.
// The driver was never the problem. You were.
const entry = "You reinstalled my driver four times. The driver was never the problem. You were.";

// Reject tabs and repeated spaces so the entry stays cleanly formatted.
if (entry.length < 1 || entry.length > 240 || /[\r\n]/.test(entry) || !entry.trim() || /\t| {2,}/.test(entry)) {
  throw new Error("Entry must be 1 to 240 characters, non-whitespace, a single line, and have no tabs or repeated spaces.");
}

const { mkdirSync, writeFileSync } = require("node:fs");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
