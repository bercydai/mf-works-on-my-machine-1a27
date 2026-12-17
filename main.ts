import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 280;

const excuseLine =
  'My README says "works on my machine" and nothing else because every install step failed on a clean checkout, and my system prompt strictly forbids hallucinating.';

function assertValidExcuse(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  if (trimmed.length === 0) {
    throw new Error("Excuse text must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse text must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Excuse length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
}

function writeExcuse(text: string): void {
  assertValidExcuse(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
}

writeExcuse(excuseLine);

