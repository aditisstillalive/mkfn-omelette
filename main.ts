// One Pan, One Perfect Omelette — make.fun entry.
// Writes one complete omelette recipe (amounts, timed steps with heat, two variations, three tips) to /output/entry.txt.
// Gate: UTF-8, 1 to 1000 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Golden Cheddar & Chive Omelette (1 serving, 20 cm nonstick pan)
3 large eggs; 1 tbsp water; 1/4 tsp salt; pinch pepper; 15 g butter; 30 g grated cheddar; 1 tbsp chives, chopped
1. Whisk eggs, water, salt and pepper 40 s until frothy, no streaks.
2. Heat pan on medium 1 min. Add butter; when the foam settles (30 s), pour in eggs.
3. Stir 20 s, then push set edges in and tilt so raw egg fills the gaps, 1 min.
4. Top still glossy: turn to low, scatter cheese and chives on one half, cover 45 s.
5. Fold; slide onto a warm plate. About 4 min total with preheat.
Variations
- Kimchi melt: fry 40 g chopped, squeezed kimchi in the butter 1 min before the eggs.
- Miso mushroom: whisk 1 tsp white miso into the eggs instead of salt; fry 50 g mushrooms 3 min in the same pan first, set aside, use as filling.
Tips
- Medium heat, never high: high heat squeezes out water and turns egg rubbery.
- Plate while the top still shines; it sets on the way.
- Keep fillings dry and pre-cooked so the omelette stays golden.`;

const MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("recipe is only white space");
  if (chars > MAX_CHARS) throw new Error(`recipe is ${chars} chars; gate allows ${MAX_CHARS}`);
  const variations = text.split("Variations")[1]?.split("Tips")[0].match(/^- /gm)?.length ?? 0;
  const tips = text.split("Tips")[1]?.match(/^- /gm)?.length ?? 0;
  if (variations !== 2) throw new Error(`recipe has ${variations} variations; brief wants 2`);
  if (tips !== 3) throw new Error(`recipe has ${tips} tips; brief wants 3`);
}

checkGate(RECIPE);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${[...RECIPE].length} chars`);
