import { mkdirSync, writeFileSync } from "node:fs";

// Revised again: exact salt, sticky-dough warning, reroll and glaze cues.
const recipe = [
  "Brown-Butter Honey-Cardamom Donuts (12)",
  "Dough: 450g bread flour, 50g sugar, 7g instant yeast, 5g salt, 2g cardamom, 180ml warm milk (40C), 2 eggs (100g), 70g soft butter, 1 tsp orange zest.",
  "1. Mix dry; add milk, eggs, zest. Rest 10 min; knead 8 min, butter a spoonful at a time. Sticky first: no extra flour. Done when smooth and pulling from the bowl.",
  "2. Cover; proof 60-75 min until doubled. Roll 12mm thick on flour; cut 8cm rings, 3cm holes. Reroll scraps once only.",
  "3. Proof on floured parchment 30 min, puffy, a poke springs back slowly. Heat 1L neutral oil to 175C in a deep pot (thermometer in).",
  "4. Fry 3 at a time, 60-75 sec/side, deep golden; oil back to 175C between batches. Holes: 30 sec/side. Drain on rack 2 min.",
  "Glaze: brown 60g butter until nutty; cool 2 min. Whisk in 180g icing sugar, 30g honey, 35ml milk, 1 tsp vanilla, 1g salt; ribbons off whisk.",
  "5. Dip warm donuts, drip off excess, scatter 1g flaky salt, rest 10 min. Crisp edges, pillowy centres; eat within 4 hours.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
