// MakeFun Coding Competition
// Entry validated: output is 1-140 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "We named the entire network after the actual key so guests just stare at the air in existential defeat.";

if (!(1 <= LINE.length && LINE.length <= 140 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Validation failed");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, "utf8");

console.log(outputPath);
console.log(LINE.length);
