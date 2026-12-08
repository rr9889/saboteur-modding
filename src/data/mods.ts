export type Lang = "Rust" | "Python" | "Lua" | "HTML";

export const categories = [
  "Animation", "Armour", "Bug Fixes", "Buildings", "Cheats and God Items",
  "Clothing", "Collectibles", "Companions", "Environment",
  "Gameplay Effects and Changes", "Hair and Face Models",
  "Modders resources and tutorials", "Models and Textures", "NPC", "Overhauls",
  "Patches", "Performance", "Perks", "Player Homes", "Quests and Adventures",
  "Saved Games/Characters", "Sounds and Music", "User Interfaces", "Utilities",
  "Vehicles", "Visuals and Graphics", "Weapons",
] as const;
export type Category = typeof categories[number];

export type ModListing = {
  id: string;
  category: Category;
  title: string;
  summary: string;
  detail: string;
  version: string;
  lang: Lang;
  license: string;
  updated: string;
  status: string;
  caution?: string;
};

export const listings: ModListing[] = [
  {
    id: "level-editor",
    category: "Modders resources and tutorials",
    title: "Saboteur Level Editor",
    summary:
      "Level editor and asset tools. Source release.",
    detail:
      "Read placement data and stream cells to plan custom levels.",
    version: "source",
    lang: "Rust",
    license: "MIT",
    updated: "Last week",
    status: "Public",
  },
  {
    id: "sabse",
    category: "Utilities",
    title: "SABSE",
    summary:
      "Script extender with Lua mods and native plugins.",
    detail:
      "Loads Lua 5.1 scripts and 32-bit native plugins. Required by Paris Tourism Mode.",
    version: "1.0.0",
    lang: "Rust",
    license: "Workshop",
    updated: "This week",
    status: "Live-tested",
  },
  {
    id: "outfit",
    category: "Clothing",
    title: "Sean-Outfit-Swap",
    summary:
      "Replaces Sean’s disguises with soldier uniforms.",
    detail:
      "Uses the game’s soldier tunics, collars, ties, and equipment.",
    version: "workshop",
    lang: "Python",
    license: "Other",
    updated: "3 weeks ago",
    status: "Public",
  },
  {
    id: "bodydrag",
    category: "Gameplay Effects and Changes",
    title: "BodyDrag",
    summary:
      "Drag bodies. For the GOG version.",
    detail:
      "Includes ASI plugin source and installation notes.",
    version: "1",
    lang: "Rust",
    license: "MIT",
    updated: "3 weeks ago",
    status: "Public",
    caution: "GOG build only. Match the plugin to the executable you actually run.",
  },
  {
    id: "face",
    category: "Modders resources and tutorials",
    title: "Face-Covering Investigation",
    summary:
      "Research on face coverings and disguises.",
    detail:
      "Notes for outfit and disguise modders. Published 1 November 2026.",
    version: "2026-11-01",
    lang: "HTML",
    license: "Notes",
    updated: "2 weeks ago",
    status: "Notes",
  },
  {
    id: "tourism",
    category: "Cheats and God Items",
    title: "Paris Tourism Mode",
    summary:
      "Teleport between Paris landmarks. Requires SABSE.",
    detail:
      "Includes temporary invincibility, landing detection, and a return to La Belle.",
    version: "v1",
    lang: "Lua",
    license: "Workshop",
    updated: "This week",
    status: "Fake-host green",
    caution: "Landmark coordinates are not live-verified yet.",
  },
  {
    id: "scout",
    category: "Utilities",
    title: "sab_scout",
    summary:
      "Planned telemetry tool for the level editor.",
    detail:
      "Designed to log position, rotation, interior changes, and frame stalls as JSON.",
    version: "phase 1",
    lang: "Rust",
    license: "Workshop",
    updated: "Planned",
    status: "Design",
  },
];

export const languages: Array<Lang | "All"> = ["All", "Rust", "Python", "Lua", "HTML"];
