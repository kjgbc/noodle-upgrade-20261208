// One Packet, One Genius Upgrade — make.fun one-liner entry.
// The program writes the single winning sentence to /output/entry.txt
// (harness program/v1 gate: UTF-8 text, 1-180 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Fry the spice sachet in sesame oil until it blooms, then cook the noodles in it — the broth turns glossy, nutty and rich, and a 50-cent packet eats like a ramen bar.";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
// Gate guard: the harness rejects text outside 1-180 characters.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry is ${LINE.length} chars, outside the 1-180 gate`);
  process.exit(1);
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
