// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
// Writes one short pitch to /output/entry.txt (gate: 1-600 UTF-8 chars).
// The pitch: a whole kilo of pizza that still lands a genuinely high
// protein count, from shop-bought ingredients, baked in a home oven.
// Protein maths (per 100 g): self-raising flour ~10 g, 0% Greek yogurt
// ~10 g, mozzarella ~20 g, chicken breast ~31 g, turkey pepperoni ~20 g,
// passata ~1 g. 300+150+150+200+150+50 = 1000 g; protein
// 30+15+2+40+46+10 = 143 g per kilo, 36 g per quarter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 143 grams of protein — and it still eats like pizza. " +
  "The base is 300g self-raising flour kneaded with 150g thick Greek yogurt, " +
  "so the crust itself does the heavy lifting. On top: 150g tomato passata, 200g " +
  "mozzarella that bubbles and stretches, 150g sliced chicken breast and 50g " +
  "turkey pepperoni. Twenty minutes of work, then 12–15 minutes in a home " +
  "oven at 220°C until the edges blister. A quarter of it is a proper " +
  "post-gym meal — 36g of protein — but it tastes like Friday night, not a " +
  "diet. Bake it tonight.";

const text = PITCH.trim();
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry must be 1-600 chars, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
