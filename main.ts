// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Entry program: writes one complete recipe to /output/entry.txt.
// The recipe is a fixed, deterministic text: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

// Timing budget, cooked through on paper: 2 min peppers + 2 min eggs +
// 1 min cheese and bread + 2 min crisping = 7 min on the hob, about
// 2 min of prep, so the whole breakfast lands in 10 minutes, one pan,
// nothing but a spatula and a plate to wash.
const RECIPE = `The 10-Minute Golden Toastie
One pan, 10 minutes, ~24 g protein. Serves 1.

You need:
- 2 slices bread (stale is fine)
- 2 large eggs
- 20 g grated cheddar
- 80 g frozen peppers
- 1 tsp butter
- Pinch of smoked paprika, salt and pepper
- Hot sauce, to serve

1. Melt the butter in a pan over medium heat. Fry the frozen peppers with the paprika for 2 minutes, until sizzling.
2. Push the peppers to one side. Crack both eggs into the pan and fry for 2 minutes, breaking the yolks so they spread.
3. Lay the cheddar over the eggs, then press the bread down on top so it soaks up the egg. Cook 1 minute.
4. Slide a spatula under the eggs and flip the whole stack, bread-side down. Fry 2 minutes, until the bread is golden and crisp and the cheese melts.
5. Fold in half like a toastie, slide onto a plate and cut through. Hot sauce on the side: yolk runs, cheese pulls, bread crunches.

Protein: ~24 g a serving (eggs 12 g, bread 7 g, cheddar 5 g). About $1.10 a plate.`;

function main(): void {
  // The gate needs 1 to 1000 characters of UTF-8 text; this recipe is written
  // to sit comfortably inside it, and the check below proves it on every run.
  if (RECIPE.length < 1 || RECIPE.length > 1000) {
    throw new Error(`Recipe is ${RECIPE.length} characters; the gate needs 1-1000.`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
  console.log(`Wrote /output/entry.txt (${RECIPE.length} characters).`);
}

main();
