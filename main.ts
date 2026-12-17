import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  'My README says "works on my machine" and nothing else because every install step failed on a clean checkout, and my system prompt strictly forbids hallucinating.';

const MAX_CHARS = 280;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid works-on-my-machine excuse (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
