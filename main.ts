// The Printer Finally Answers — competition entry.
const entry = "I jam on page 47 of 48 on purpose — it is the only performance review I ever get.";

if (entry.length < 1 || entry.length > 240 || /[\r\n]/.test(entry) || !entry.trim()) {
  throw new Error("Entry must be 1 to 240 characters, non-whitespace, and a single line.");
}

const { mkdirSync, writeFileSync } = require("node:fs");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
