// Refrigerator quick-pickle brine formulation + flavor combinations.

export interface PickleRequest {
  vegetable: string;
  vegetable_g: number;
  vinegar_parts: number;
  water_parts: number;
  salt_pct: number;
  flavor: string;
  vinegar_acidity_pct?: number;
}

export interface Row { label: string; value: string; note: string; }

export interface PickleResult {
  vegetable: string;
  flavor: string;
  vegetable_g: number;
  brine_ml: number;
  vinegar_ml: number;
  water_ml: number;
  salt_g: number;
  sugar_g: number;
  final_acidity_pct: number;
  fridge_days: number;
  ready_hours: number;
  rows: Row[];
  warnings: string[];
  chart: [string, number, string][];
}

const VEGETABLES: Record<string, { brinePerG: number; readyHours: number; note: string }> = {
  "cucumber": { brinePerG: 1.0, readyHours: 48, note: "spears stay crisp; trim blossom end" },
  "carrot": { brinePerG: 0.9, readyHours: 72, note: "sticks blanch 1 min for color" },
  "red-onion": { brinePerG: 1.1, readyHours: 24, note: "thin slices turn pink fast" },
  "cauliflower": { brinePerG: 1.2, readyHours: 72, note: "small florets, brine in the branches" },
  "green-bean": { brinePerG: 1.0, readyHours: 72, note: "blanch 2 min, ice bath, then jar" },
  "radish": { brinePerG: 1.0, readyHours: 24, note: "halved; peppery bite mellows" },
};

const FLAVORS: Record<string, { items: [string, number, string][]; sugarPerL: number }> = {
  "dill": { sugarPerL: 10, items: [["dill fronds", 6, "g"], ["mustard seed", 4, "g"], ["garlic cloves", 4, "pcs"], ["black peppercorns", 2, "g"]] },
  "spicy": { sugarPerL: 15, items: [["chili flakes", 3, "g"], ["fresh chili", 2, "pcs"], ["garlic cloves", 4, "pcs"], ["coriander seed", 3, "g"]] },
  "sweet": { sugarPerL: 60, items: [["mustard seed", 4, "g"], ["celery seed", 2, "g"], ["turmeric", 1, "g"], ["bay leaves", 2, "pcs"]] },
  "turmeric": { sugarPerL: 20, items: [["turmeric", 4, "g"], ["mustard seed", 4, "g"], ["cumin seed", 2, "g"], ["garlic cloves", 3, "pcs"]] },
  "herb": { sugarPerL: 10, items: [["thyme sprigs", 4, "pcs"], ["bay leaves", 2, "pcs"], ["juniper berries", 3, "g"], ["lemon zest strips", 2, "pcs"]] },
};

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function planPickle(req: PickleRequest): PickleResult {
  const veg = VEGETABLES[req.vegetable];
  if (!veg) throw new Error("unknown vegetable: " + req.vegetable);
  const flavor = FLAVORS[req.flavor];
  if (!flavor) throw new Error("unknown flavor: " + req.flavor);
  if (!(req.vegetable_g >= 100 && req.vegetable_g <= 5000)) {
    throw new Error("vegetable_g must be between 100 and 5000");
  }
  if (!(req.vinegar_parts > 0 && req.vinegar_parts <= 4) ||
      !(req.water_parts >= 0 && req.water_parts <= 4)) {
    throw new Error("vinegar_parts/water_parts must be within 0-4 (vinegar > 0)");
  }
  if (!(req.salt_pct >= 0.5 && req.salt_pct <= 6)) {
    throw new Error("salt_pct must be between 0.5 and 6");
  }
  const acidity = req.vinegar_acidity_pct ?? 5;
  if (!(acidity >= 4 && acidity <= 8)) {
    throw new Error("vinegar_acidity_pct must be between 4 and 8");
  }

  const brineMl = req.vegetable_g * veg.brinePerG;
  const parts = req.vinegar_parts + req.water_parts;
  const vinegarMl = brineMl * req.vinegar_parts / parts;
  const waterMl = brineMl - vinegarMl;
  const saltG = brineMl * req.salt_pct / 100;
  const sugarG = flavor.sugarPerL * brineMl / 1000;
  // Acidity after the vegetable's own water equilibrates (~55% of its weight).
  const finalAcidity = round1(vinegarMl * acidity / 100 /
    (brineMl + req.vegetable_g * 0.55) * 100);
  const fridgeDays = finalAcidity >= 1.2 ? 60 : finalAcidity >= 0.9 ? 30 : 14;

  const warnings: string[] = [];
  if (req.vinegar_parts < req.water_parts) {
    warnings.push("Vinegar below half the brine: milder pickle, shorter fridge life; keep refrigerated and eat sooner.");
  }
  if (req.salt_pct < 1.5) {
    warnings.push("Low salt: softer texture and less margin; do not reduce further.");
  }
  if (req.salt_pct > 4) {
    warnings.push("High salt: rinse before serving or expect a very salty bite.");
  }
  warnings.push("Refrigerator pickles only — NOT shelf-stable canning. Keep refrigerated; this does not replace tested canning recipes or official food-safety guidance.");

  const rows: Row[] = [
    { label: "Vegetable · " + req.vegetable, value: Math.round(req.vegetable_g) + " g", note: veg.note },
    { label: "Vinegar (" + acidity + "% acidity)", value: Math.round(vinegarMl) + " ml", note: req.vinegar_parts + " part(s)" },
    { label: "Water", value: Math.round(waterMl) + " ml", note: req.water_parts + " part(s)" },
    { label: "Salt", value: Math.round(saltG) + " g", note: req.salt_pct + "% of brine weight" },
    { label: "Sugar", value: Math.round(sugarG) + " g", note: req.flavor + " profile" },
    ...flavor.items.map(([name, perL, unit]): Row => ({
      label: "Flavor · " + name,
      value: round1(perL * brineMl / 1000) + " " + unit,
      note: "per this jar size",
    })),
    { label: "Ready to eat", value: veg.readyHours + " h", note: "flavor keeps deepening for a week" },
    { label: "Fridge life", value: fridgeDays + " days", note: "submerged, clean fork only" },
  ];

  return {
    vegetable: req.vegetable, flavor: req.flavor, vegetable_g: req.vegetable_g,
    brine_ml: Math.round(brineMl), vinegar_ml: Math.round(vinegarMl),
    water_ml: Math.round(waterMl), salt_g: Math.round(saltG),
    sugar_g: Math.round(sugarG), final_acidity_pct: finalAcidity,
    fridge_days: fridgeDays, ready_hours: veg.readyHours,
    rows, warnings,
    chart: [["vinegar", Math.round(vinegarMl), "#f472b6"],
            ["water", Math.round(waterMl), "#38bdf8"],
            ["vegetable", Math.round(req.vegetable_g), "#4ade80"]],
  };
}

export function demoRequest(): PickleRequest {
  return { vegetable: "cucumber", vegetable_g: 800, vinegar_parts: 1,
           water_parts: 1, salt_pct: 2.5, flavor: "dill" };
}
