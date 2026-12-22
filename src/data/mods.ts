export type Lang = "Rust" | "C++" | "Python" | "Lua" | "HTML";

// Consolidated groups. Old names they cover: Gameplay (effects, perks, overhauls, quests, companions),
// Cheats & Saves (cheats/god items, saved games), Characters (clothing, armour, hair/face, NPC, animation),
// World (environment, buildings, player homes, collectibles), Visuals (visuals, models and textures),
// Fixes (bug fixes, patches, performance), Tools (utilities, modders resources and tutorials).
export const categories = [
  "Gameplay & Overhauls", "Cheats & Saves", "Weapons & Combat", "Characters & Clothing",
  "World & Environment", "Vehicles", "Visuals & Graphics", "Audio", "Interface",
  "Fixes & Performance", "Tools & Resources",
] as const;
export type Category = typeof categories[number];

/** A download link, or the reason there is none yet (shown on the disabled button). */
export type Download = { url: string } | { missing: string };

export type ModListing = {
  id: string;
  category: Category;
  title: string;
  summary: string;
  version: string;
  lang: Lang;
  license: string;
  updated: string;
  status: string;
  /** File in public/previews/. No image: the card shows a plain panel. */
  image?: string;
  imageAlt?: string;
  gog: Download;
  steam: Download;
  caution?: string;
};

const SOON = { missing: "Coming soon" };
const UNRELEASED = { missing: "Not released yet" };

export const listings: ModListing[] = [
  {
    id: "weapon-wheel",
    category: "Weapons & Combat",
    title: "Weapon Wheel",
    summary: "Hold Q for a radial weapon wheel with the game's own icons, up to 16 guns, plus a dagger with SABSE.",
    version: "0.9.6",
    lang: "Rust",
    license: "MIT",
    updated: "This week",
    status: "Public",
    image: "weapon-wheel.jpg",
    imageAlt: "The weapon wheel open in game, pump shotgun selected",
    gog: { url: "https://github.com/rr9889/WEAPONWHEEL_SABOTEUR/releases/download/v0.9.6/WeaponWheel-0.9.6.zip" },
    steam: SOON,
  },
  {
    id: "skipintro",
    category: "Fixes & Performance",
    title: "Skip Intro",
    summary: "Fast startup: an animated logo until the living 3D main menu is ready, about 6 seconds instead of 24.",
    version: "1.1.0",
    lang: "C++",
    license: "MIT",
    updated: "3 weeks ago",
    status: "Public",
    image: "skipintro.jpg",
    imageAlt: "The Saboteur logo shown while the game starts",
    gog: { url: "https://github.com/rr9889/SKIPINTRO_SABOTEUR/releases/download/v1.1.0/SKIPINTRO_SABOTEUR-1.1.0.zip" },
    steam: SOON,
  },
  {
    id: "level-editor",
    category: "Tools & Resources",
    title: "Saboteur Level Editor",
    summary: "Level editor and asset tools. Source release.",
    version: "source",
    lang: "Rust",
    license: "MIT",
    updated: "Last week",
    status: "Public",
    gog: { url: "https://github.com/rr9889/saboteur-level-editor" },
    steam: { missing: "Not tested on Steam" },
  },
  {
    id: "sabse",
    category: "Tools & Resources",
    title: "SABSE",
    summary: "Script extender with Lua mods and native plugins.",
    version: "1.0.0",
    lang: "Rust",
    license: "Workshop",
    updated: "This week",
    status: "Live-tested",
    gog: UNRELEASED,
    steam: UNRELEASED,
  },
  {
    id: "outfit",
    category: "Characters & Clothing",
    title: "Sean-Outfit-Swap",
    summary: "Replaces Sean’s disguises with the soldier's real uniform: tunic, collar, tie and gear.",
    version: "1.0.0",
    lang: "Python",
    license: "Other",
    updated: "Last month",
    status: "Public",
    image: "outfit.jpg",
    imageAlt: "Sean wearing soldier uniforms from the mod",
    gog: { url: "https://github.com/rr9889/Sean-Outfit-Swap/releases/download/v1.0.0/Sean-Outfit-Swap-1.0.0.zip" },
    steam: { missing: "Not tested on Steam" },
  },
  {
    id: "bodydrag",
    category: "Gameplay & Overhauls",
    title: "BodyDrag",
    summary: "Drag bodies out of sight.",
    version: "1.1.0",
    lang: "Rust",
    license: "MIT",
    updated: "Last month",
    status: "Public",
    image: "bodydrag.jpg",
    imageAlt: "Sean dragging bodies in game",
    gog: { url: "https://github.com/rr9889/BodyDrag/releases/download/v1.1.0/BodyDrag-1.1.0.zip" },
    steam: { missing: "GOG only for now" },
    caution: "GOG build only. Match the plugin to the executable you actually run.",
  },
  {
    id: "face",
    category: "Tools & Resources",
    title: "Face-Covering Investigation",
    summary: "Research notes on face coverings and disguises for outfit modders.",
    version: "2026-11-01",
    lang: "HTML",
    license: "Notes",
    updated: "Last month",
    status: "Notes",
    gog: { url: "https://github.com/rr9889/Face-Covering-Investigation-2026-11-01" },
    steam: { url: "https://github.com/rr9889/Face-Covering-Investigation-2026-11-01" },
  },
  {
    id: "tourism",
    category: "Cheats & Saves",
    title: "Paris Tourism Mode",
    summary: "Teleport between Paris landmarks. Requires SABSE.",
    version: "v1",
    lang: "Lua",
    license: "Workshop",
    updated: "This week",
    status: "Fake-host green",
    gog: UNRELEASED,
    steam: UNRELEASED,
    caution: "Landmark coordinates are not live-verified yet.",
  },
  {
    id: "scout",
    category: "Tools & Resources",
    title: "sab_scout",
    summary: "Planned telemetry tool for the level editor.",
    version: "phase 1",
    lang: "Rust",
    license: "Workshop",
    updated: "Planned",
    status: "Design",
    gog: UNRELEASED,
    steam: UNRELEASED,
  },
];

export const languages: Array<Lang | "All"> = ["All", "Rust", "C++", "Python", "Lua", "HTML"];
