// Planet Earth v2.0 Patch Notes — one-line entry for the Make.fun bounty.
// The patch note jokes that rain now politely waits a full day after a car
// wash before resuming, as if the weather shipped a courtesy fix.
// Deterministic: the same single line is written on every run.
const entry = "Fixed: rain now waits 24 hours after a car wash before resuming.";

const fs = require("node:fs");
const path = require("node:path");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
