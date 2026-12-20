import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "HI HONEY ITS MOM!! Swipe-typing sent the bank 'dinner at six, bring gravy.' Fraud alert. Love, Mom";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
