// One Pan, One Perfect Omelette - make.fun entry.
// Writes one complete omelette recipe to /output/entry.txt (UTF-8, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const RECIPE_LINES: string[] = [
  "MISO BROWN-BUTTER MUSHROOM OMELETTE (serves 1, 20 cm nonstick pan)",
  "3 large eggs, 1 tbsp milk, 1/8 tsp (0.75 g) salt, 1/8 tsp pepper, 20 g butter, 100 g sliced mushrooms, 1 tsp (6 g) miso, 1 grated garlic clove, 30 g grated Gruyere, 1 tsp (5 g) chilli crisp.",
  "1. Medium-high, 4 min: fry mushrooms in 10 g butter until brown.",
  "2. Low, 30 sec: stir in miso, garlic. Tip out; wipe pan.",
  "3. Off heat, 30 sec: whisk eggs, milk, salt, pepper to a foam.",
  "4. Medium, 60 sec: melt 10 g butter until nut-brown.",
  "5. Medium-low, 90 sec: pour in eggs; pull edges in until soft-set, glossy.",
  "6. Low, 30 sec: Gruyere, mushrooms on one half; fold, slide out pale gold. Top with chilli crisp.",
  "Nutty, savoury, molten.",
  "VARIATIONS: 1) Carbonara: 40 g crisp pancetta for mushrooms, 30 g pecorino for Gruyere. 2) Kimchi melt: 40 g kimchi for mushrooms, 30 g mozzarella for Gruyere.",
  "TIPS: 1) Fluffy: foam is air; steam puffs it. 2) Golden: brown butter tints the eggs. 3) Never rubbery: fold while glossy; it sets on the plate.",
];

const RECIPE: string = RECIPE_LINES.join("\n");

// The gate accepts 1 to 1000 characters; fail loudly rather than ship an invalid entry.
const length = [...RECIPE].length;
if (length < 1 || length > 1000) {
  throw new Error(`recipe is ${length} characters; the gate allows 1 to 1000`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, RECIPE, "utf8");
