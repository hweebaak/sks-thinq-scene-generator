export type Choice = {
  id: string;
  label: string;
  detail: string;
};

export type ApplianceChoice = Choice & {
  category: "Cooking" | "Refrigeration" | "Cleaning";
  fallbackImageUrl?: string;
  imageUrl: string;
  visualKind:
    | "ranges"
    | "rangetops"
    | "cooktops"
    | "wall-ovens"
    | "microwaves"
    | "ventilation"
    | "french-door-and-side-by-side"
    | "refrigerator-columns"
    | "freezer-columns"
    | "wine-refrigerators"
    | "undercounter-refrigeration"
    | "dishwasher"
    | "dishwashers";
};

export type SceneType = {
  id: string;
  label: string;
  tone: string;
};

export type InteriorStyleOption = {
  id: string;
  label: string;
  location: string;
  summary: string;
  promptReference: string;
  fallbackImageUrl?: string;
  imageUrl: string;
  palette: [string, string, string];
};

export const characters = [
  "Adult Male",
  "Adult Female",
  "Elderly Male",
  "Elderly Female",
  "Boy",
  "Girl",
  "Couple",
  "Family",
];

export const characterOptions: Choice[] = characters.map((label) => ({
  id: label.toLowerCase().replaceAll(" ", "-"),
  label,
  detail: "",
}));

export const appliances = [
  "Ranges",
  "Rangetops",
  "Cooktops",
  "Wall Ovens",
  "Microwaves",
  "Ventilation",
  "French Door and Side-by-Side",
  "Refrigerator Columns",
  "Freezer Columns",
  "Wine Refrigerators",
  "Undercounter Refrigeration",
  "Dishwashers",
];

export const applianceOptions: ApplianceChoice[] = [
  {
    id: "ranges",
    label: "Ranges",
    detail: "Professional built-in ranges for premium cooking scenes",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/Country_Range_new_logo_pNkNR2R.original.jpg",
    visualKind: "ranges",
  },
  {
    id: "rangetops",
    label: "Rangetops",
    detail: "Pro rangetop surfaces with refined cooking performance",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSRT480GS_front_new_logo_v2_1440x1280.original.jpg",
    visualKind: "rangetops",
  },
  {
    id: "cooktops",
    label: "Cooktops",
    detail: "Gas or induction cooktops integrated into stone counters",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSIT3601G_SKSIT3601GE_Lifestyle.original.jpg",
    visualKind: "cooktops",
  },
  {
    id: "wall-ovens",
    label: "Wall Ovens",
    detail: "Flush built-in oven stack with black glass",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSCV3012MT_Front_On_1440x1280.original.jpg",
    visualKind: "wall-ovens",
  },
  {
    id: "microwaves",
    label: "Microwaves",
    detail: "Built-in speed oven and microwave cooking integration",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSLV3001S_Front_1440x1280.original.jpg",
    visualKind: "microwaves",
  },
  {
    id: "ventilation",
    label: "Ventilation",
    detail: "Built-in hood or concealed architectural vent",
    category: "Cooking",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSCH3601S_new_logo.original.jpg",
    visualKind: "ventilation",
  },
  {
    id: "french-door-and-side-by-side",
    label: "French Door and Side-by-Side",
    detail: "Built-in French door and side-by-side refrigeration",
    category: "Refrigeration",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSFD4826MT_lifestyle.2e16d0ba.fill-1440x1280.jpg",
    visualKind: "french-door-and-side-by-side",
  },
  {
    id: "refrigerator-columns",
    label: "Refrigerator Columns",
    detail: "Integrated column refrigerators for panel-ready luxury kitchens",
    category: "Refrigeration",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSCR3001P.original.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/SKS_2026_WebImage_SKSCR3611P_panel_kit.width-500.jpg",
    visualKind: "refrigerator-columns",
  },
  {
    id: "freezer-columns",
    label: "Freezer Columns",
    detail: "Integrated column freezers paired into seamless cabinetry",
    category: "Refrigeration",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKS_Website_NewBadgeUpdate_1440x12_ggc09KE.original.format-webp.webp",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/SKSCF3611P_SKSCR3611P_Lifestyle.original.format-webp.webp",
    visualKind: "freezer-columns",
  },
  {
    id: "wine-refrigerators",
    label: "Wine Refrigerators",
    detail: "Column wine refrigeration with cave-like preservation",
    category: "Refrigeration",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSCW181RP.original.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/skscw181rp_18-column-wine-refrigerator.width-500.jpg",
    visualKind: "wine-refrigerators",
  },
  {
    id: "undercounter-refrigeration",
    label: "Undercounter Refrigeration",
    detail: "Convertible undercounter drawers and beverage storage",
    category: "Refrigeration",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSUD2402P_2025.original.jpg",
    visualKind: "undercounter-refrigeration",
  },
  {
    id: "dishwashers",
    label: "Dishwashers",
    detail: "Integrated stainless or panel-ready dishwashers",
    category: "Cleaning",
    imageUrl:
      "https://www.sksappliances.com/media/images/SKSDW2411S_lifestyle_new_logo.original.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/SKSDW2402P.original.jpg",
    visualKind: "dishwashers",
  },
];

export const sceneTypes = [
  "Voice Control",
  "Monitoring",
  "Proactive Alert",
  "Home Q&A",
  "AI Recommendation",
  "Smart Routine",
  "Premium Lifestyle",
  "Entertaining",
];

const sceneToneByLabel: Record<string, string> = {
  "Voice Control": "responsive, effortless, conversational",
  Monitoring: "attentive, calm, quietly observant",
  "Proactive Alert": "timely, reassuring, preventive",
  "Home Q&A": "helpful, knowledgeable, natural",
  "AI Recommendation": "personalized, refined, anticipatory",
  "Smart Routine": "coordinated, seamless, efficient",
  "Premium Lifestyle": "luxurious, composed, sensorial",
  Entertaining: "cinematic, elegant, hospitable",
};

export const sceneTypeOptions: SceneType[] = sceneTypes.map((label) => ({
  id: label
    .toLowerCase()
    .replaceAll("&", "and")
    .replaceAll(" ", "-"),
  label,
  tone: sceneToneByLabel[label],
}));

export const sceneTemplates = {
  "Home Q&A": {
    promptHint: "Customer asks how to use or troubleshoot the appliance.",
    visualHint: "Person near appliance, ThinQ ON nearby, device issue or usage moment.",
  },
  "Proactive Alert": {
    promptHint: "ThinQ ON proactively informs about completion or issue.",
    visualHint: "User in another part of home receiving notification naturally.",
  },
  "Wine Experience": {
    promptHint: "User uses wine cellar via voice and receives wine guidance.",
    visualHint: "Luxury evening mood, wine cellar open, warm lighting.",
  },
} as const;

export const interiorStyleOptions: InteriorStyleOption[] = [
  {
    id: "built-to-entertain",
    label: "Built to Entertain",
    location: "Naperville, Illinois",
    summary: "Rustic white craftsman, warm gatherings, grand casual luxury.",
    promptReference:
      "Inspired by the SKS Show Homes Built to Entertain reference: a rustic white craftsman farmhouse luxury residence in Naperville, Illinois, with grand entertaining flow, warm family gathering energy, custom paneling, brick or stone architectural accents, broad kitchen island, refined millwork, and SKS built-in appliances integrated naturally for hosting.",
    imageUrl:
      "https://www.sksappliances.com/media/images/housebeautiful_tx_2021_03_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/showhome_test_0.width-500.jpg",
    palette: ["#f7f2e8", "#9d8063", "#2f3c35"],
  },
  {
    id: "technicurean-living",
    label: "Technicurean Living",
    location: "Dallas, Texas",
    summary: "Soft contemporary design, natural materials, indoor-outdoor calm.",
    promptReference:
      "Inspired by the SKS Show Homes Technicurean Living reference: a Fisher & Paykel smart design home mood in Dallas, Texas, with natural materials, subtle warm-neutral palette, vaulted ceiling volume, soft architectural lines, leafy views, multifunctional indoor-outdoor lifestyle, quiet modern comfort, and seamless SKS appliance integration.",
    imageUrl:
      "https://www.sksappliances.com/media/images/kipsbay_tx_2021_05_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/kipsbay_tx_2021_01_0.width-500.jpg",
    palette: ["#ece7db", "#a8a18f", "#46554b"],
  },
  {
    id: "countryside-elegance",
    label: "Countryside Elegance",
    location: "Encinitas, California",
    summary: "Tuscan hillside elegance, airy stone, wood, and sunlit openness.",
    promptReference:
      "Inspired by the SKS Show Homes Countryside Elegance reference: an Encinitas hillside luxury residence with Tuscan-inspired warmth, arched architectural cues, natural stone, wood beams or cabinetry, sunlit open-plan kitchen and living space, refined countryside elegance, and built-in SKS appliances placed like part of the architecture.",
    imageUrl:
      "https://www.sksappliances.com/media/images/flower_al_2020_03_opt_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/flower_al_2020_01_paint_0.width-500.jpg",
    palette: ["#f2eadc", "#b88f63", "#5c5948"],
  },
  {
    id: "modern-living",
    label: "Modern Living",
    location: "Orlando, Florida",
    summary: "Clean modern family living, flexible layout, polished practicality.",
    promptReference:
      "Inspired by the SKS Show Homes Modern Living reference: a polished Orlando luxury residence with clean modern lines, flexible multigenerational living, practical open kitchen flow, warm wood cabinetry, bright stone surfaces, uncluttered counters, and SKS built-ins arranged for everyday premium convenience.",
    imageUrl:
      "https://www.sksappliances.com/media/images/tnah_fl_2021_04_opt_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/tnah_fl_2021_01_opt_0.width-500.jpg",
    palette: ["#f4f1ea", "#b7b0a2", "#253b3a"],
  },
  {
    id: "ivy-league-living",
    label: "Ivy League Living",
    location: "Princeton, New Jersey",
    summary: "Refined traditional residence, custom millwork, academic polish.",
    promptReference:
      "Inspired by the SKS Show Homes Ivy League Living reference: a refined Princeton luxury residence with elevated traditional character, custom millwork, composed symmetry, warm wood, marble surfaces, tailored architectural details, and discreet SKS built-in appliances that feel sophisticated rather than flashy.",
    imageUrl:
      "https://www.sksappliances.com/media/images/aspirehouse_nj_2019_03_opt_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/aspirehouse_nj_2019_01_opt_0.width-500.jpg",
    palette: ["#f6f1e6", "#7f6a4d", "#27352f"],
  },
  {
    id: "past-meets-present",
    label: "Past Meets Present",
    location: "Dallas, Texas",
    summary: "Historic character blended with crisp modern luxury.",
    promptReference:
      "Inspired by the SKS Show Homes Past Meets Present reference: a Dallas luxury remodel mood blending traditional residential character with crisp contemporary updates, layered materials, mature architectural details, clean counters, integrated premium appliances, and a believable high-end lived-in warmth.",
    imageUrl:
      "https://www.sksappliances.com/media/images/tnar_lv_2020_03_opt_0.width-500.jpg",
    fallbackImageUrl:
      "https://www.sksappliances.com/media/images/tnar_lv_2020_01_opt_0.width-500.jpg",
    palette: ["#eee6da", "#8e765d", "#232829"],
  },
];

export const stylePreset = `
Luxury premium kitchen interior,
inspired by high-end American residences,
SKS-style built-in kitchen design,
warm natural lighting,
architectural photography,
photorealistic,
elegant composition,
premium materials such as marble, wood, and brushed metal,
clean luxury lifestyle,
ultra-detailed,
high-end editorial quality
`;

export const stylePrefix = `
Photorealistic luxury kitchen scene,
high-end SKS built-in appliances,
premium American residential interior,
warm natural light,
editorial interior photography,
elegant and modern,
marble island,
wood cabinetry,
realistic human proportions,
ThinQ ON visible in a realistic powered location near a wall outlet
`;

export const brandImageRules = `
Brand image rules:
- SKS must always appear as a built-in luxury kitchen style.
- ThinQ ON must always be visible.
- ThinQ ON must be placed where a USB-C powered countertop device could realistically stay connected, such as a kitchen display cabinet corner, counter edge near a backsplash outlet, butler pantry shelf, sideboard, console, living room coffee table near a floor outlet, or side table.
- Do not place ThinQ ON in the exact center of a kitchen island, in the middle of an open counter with no plausible power source, floating by appliances, or anywhere a power cable would be unrealistic.
- Keep the background low-clutter and refined.
- The space must feel like an American luxury residence.
- Avoid low-cost, entry-level, rental, or budget kitchen aesthetics.
`;

export const thinQOnVisualSpec = `
ThinQ ON visual reference rules:
- ThinQ ON must look like a compact white circular smart home hub, not a phone, tablet, speaker tower, router, cube, screen, or black device.
- Form factor: low round puck / short cylinder, flat circular top, softly rounded edge, matte warm-white body.
- Size: small countertop object, roughly the scale of a compact tabletop smart speaker or large coaster, clearly smaller than a dinner plate.
- Side surface: subtle white fabric or fine perforated mesh texture around the cylindrical side.
- Top surface: minimal, clean, with tiny plus and minus touch marks; no large display, no colorful screen, no big logo text.
- Lighting: a very subtle cool white light ring or glow near the lower edge is allowed.
- Placement: always visible, but only in a realistic powered location. Strongly prefer a counter edge near the backsplash, a kitchen display cabinet corner, a butler pantry shelf, a sideboard, a console table, a living room coffee table near a floor outlet, or a side table with plausible access to power.
- Avoid unrealistic placement: never put ThinQ ON in the center of a kitchen island, the middle of a large marble slab, an isolated open counter area, inside an appliance, on top of a cooktop, directly beside a sink, or anywhere with no believable path to power.
- Cable: ThinQ ON is USB-C powered. For sales-quality imagery, the device should look plugged in or plausibly powered while the cable is hidden by camera angle, tucked behind decor, routed behind the device, or barely visible in a discreet way. Do not show a messy, long, dangling, prominent, or distracting cable.
- Camera angle: choose an angle that keeps ThinQ ON clearly visible while hiding most of the cable and implying a nearby outlet, furniture edge, backsplash, or wall access.
- Negative constraints: do not render ThinQ ON as tall, rectangular, black, metallic, transparent, futuristic, oversized, wall-mounted, handheld, or appliance-sized.
`;

export const sksProductVisualSpec = `
SKS product visual reference rules:
- Use SKS-style luxury built-in kitchen appliances inspired by the official SKS product line.
- Overall look: panel-ready or stainless built-in appliances integrated flush with premium cabinetry, precise gaps, professional-grade proportions, refined handles, minimal controls.
- Cooking categories: ranges, rangetops, cooktops, wall ovens, microwaves, and ventilation should follow the SKS Download Library structure and look like premium built-in cooking products.
- Refrigeration categories: French Door and Side-by-Side, Refrigerator Columns, Freezer Columns, Wine Refrigerators, and Undercounter Refrigeration should look integrated, panel-ready or stainless, and architecturally flush with cabinetry.
- Dishwashers: sleek built-in dishwashers hidden under counter or integrated with cabinetry, quiet premium appearance, not freestanding.
- Wall Ovens and Microwaves: built into a vertical cabinet wall, clean stainless/black glass fronts, flush installation, premium control details.
- Ranges, Rangetops, and Cooktops: professional-grade cooking surfaces with refined metal knobs or flush cooktop integration, set into stone counters with appropriate ventilation.
- Ventilation: built-in hood or concealed architectural ventilation, clean and premium, never bulky or cheap.
- Avoid generic budget appliances, plastic-looking finishes, freestanding low-end refrigerators, cluttered retail showroom layouts, mismatched appliance brands, and oversized logos.
`;
