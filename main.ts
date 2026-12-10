// Entry: Classic Cinnamon Sugar Donuts recipe (makes 8) — writes the full recipe text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Classic Cinnamon Sugar Donuts (makes 8)

Dough: 250 g plain flour, 7 g instant yeast (2 tsp), 40 g sugar, 120 ml warm milk, 1 egg, 30 g melted butter, 1/2 tsp salt.
Mix flour, yeast, sugar and salt. Add milk, egg and butter; knead 8 minutes until smooth and elastic. Cover and rest 1 hour until doubled in size.
Roll dough 1.5 cm thick. Cut 8 rings with an 8 cm cutter and a 2.5 cm hole. Rest 30 minutes until puffy.
Heat oil to 175-180 C. Fry 2-3 at a time, 60-90 seconds per side, until deep golden. Drain on paper towel.
Toss warm donuts in 80 g sugar mixed with 1 tsp cinnamon. Serve warm - crisp outside, soft and fluffy inside.
Tip: no thermometer? Drop in a scrap of dough - it should sizzle and float up in about 5 seconds.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
