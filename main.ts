import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "VANILLA-COFFEE SIMMER POT — a cafe-lobby room scent",
  "Into a small saucepan: 750ml water, 3 tbsp coarsely ground coffee",
  "(or 2 tbsp instant), 1 tsp vanilla extract, 1 cinnamon stick,",
  "2 strips of orange peel, 1 tsp brown sugar, a pinch of salt.",
  "1. Bring to a bare simmer on low — lazy wisps of steam, never a",
  "rolling boil, which turns coffee bitter and flat.",
  "2. Hold that whisper 45 minutes, topping up 200ml hot water",
  "whenever the level drops below half.",
  "3. Switch off, lid ajar, let the room take the last of it.",
  "The scent: warm vanilla first, dark roast underneath, cinnamon and",
  "orange keeping it bright — the good hotel lobby, not the candle",
  "aisle. Room scent only; do not drink it or leave the pan alone.",
].join("\n");

const chars = [...recipe].length;
if (chars < 1 || chars > 800) throw new Error(`recipe is ${chars} chars, outside 1-800`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${[...recipe].length} chars`);
