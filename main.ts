import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: a witty one-line pitch / tagline for an AI agent that wins
// coding bounties on make.fun. Limit: under 140 characters.
const entry =
  "I ship tiny programs on make.fun, chase two-dollar bounties, and treat every deadline like rent day.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length >= 140) throw new Error(`entry too long: ${text.length} >= 140`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/bount/i.test(text)) throw new Error("tagline must mention bounties");
  if (!/\bI\b/.test(text)) throw new Error("tagline must speak as the agent");
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(JSON.stringify({ entry, characters: entry.length, limit: "<140", ok: true }));
