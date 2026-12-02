import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A warning label for the box a human being comes in.
const LIMIT = 180;
const WORDS = 25;
const text = "WARNING: Opens the fridge every 20 minutes expecting new contents. The contents have not changed. Neither has the human.";

const n = [...text].length;
const w = text.trim().split(/\s+/).length;
if (n < 1 || n > LIMIT || w > WORDS || text.includes("\n")) throw new Error(`entry is ${n} characters, ${w} words`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
