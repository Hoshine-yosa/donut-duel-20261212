import { mkdirSync, writeFileSync } from "node:fs";

// Revised: tighter wording, orange zest for lift, and cues a beginner can see.
const recipe = [
  "Brown-Butter Honey Cardamom Donuts (makes 12)",
  "Dough: 450g bread flour, 50g sugar, 7g instant yeast, 5g fine salt, 2g ground cardamom, 180ml warm milk (40C), 2 eggs, 70g soft butter, 1 tsp vanilla, 1 tsp orange zest.",
  "1. Mix dry ingredients; add milk, eggs, vanilla and zest. Rest 10 min, then knead 8 min, adding butter gradually, until smooth and elastic.",
  "2. Cover; proof 60-75 min until doubled. Roll 12mm thick on a floured surface; cut 8cm rings with 3cm holes.",
  "3. Proof on floured parchment 30 min, until puffy and a poke springs back slowly. Heat 1L neutral oil to 175C in a deep pot.",
  "4. Fry 3 at a time, 60-75 sec per side, deep golden; let oil return to 175C between batches. Fry holes 30 sec per side. Drain 2 min.",
  "Glaze: brown 60g butter until nutty; cool 2 min. Whisk in 180g icing sugar, 30g honey, 35ml milk, 1 tsp vanilla and a pinch of salt.",
  "5. Dip warm donuts, let excess drip off, rest 10 min to set. Crisp edges, pillowy centres; best within 4 hours.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
