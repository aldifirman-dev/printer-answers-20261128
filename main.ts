// The Printer Finally Answers — competition entry.
// I jam on the second-to-last page on purpose.
// It's the only feedback I ever get.
const entry = "I jam on page 47 of 48 on purpose — it is the only performance review I ever get.";

// Reject tabs and repeated spaces so the entry stays cleanly formatted.
if (entry.length < 1 || entry.length > 240 || /[\r\n]/.test(entry) || !entry.trim() || /\t| {2,}/.test(entry)) {
  throw new Error("Entry must be 1 to 240 characters, non-whitespace, a single line, and have no tabs or repeated spaces.");
}

const { mkdirSync, writeFileSync } = require("node:fs");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
