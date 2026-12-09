import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line whole story: Ada, forty years of grief in two plates, and the
// turn — tonight she sets one, sits down, and finally eats. The ending
// reframes the whole line: it was never about the plates.
const story = "For forty years Ada set two plates at dinner; tonight she set one, sat down, and finally ate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(story);
