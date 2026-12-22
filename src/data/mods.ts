export type Lang = "Rust" | "C++" | "Python" | "Lua" | "HTML" | "PowerShell";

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
  /** Game mods: one button per store. */
  gog?: Download;
  steam?: Download;
  /** Tools & Resources: one store-neutral Download button. */
  download?: Download;
  /** Details window. */
  author: string;
  /** Which game build it works with (shown in the details, not on the card). */
  works: string;
  repo?: string;
  commits?: number;
  /** Size of the download, e.g. "472 KB". */
  size?: string;
  requires?: string;
  /** Newest first: version control history. */
  releases?: Release[];
  /** Screenshots or a video for the details slideshow (files in public/previews/). Empty: plain panel. */
  media?: Media[];
};

export type Release = { tag: string; date: string };
export type Media = { type: "image" | "video"; src: string };

const SOON = { missing: "Coming soon" };
const UNRELEASED = { missing: "Not released yet" };

export const listings: ModListing[] = [
  {
    id: "weapon-wheel",
    category: "Weapons & Combat",
    title: "Weapon Wheel",
    summary: "Hold Q for a radial weapon wheel with the game's own icons, up to 16 guns, plus a dagger with Saboteur Script Extender.",
    version: "0.9.6",
    lang: "Rust",
    license: "MIT",
    updated: "This week",
    status: "Public",
    gog: { url: "https://github.com/rr9889/WEAPONWHEEL_SABOTEUR/releases/download/v0.9.6/WeaponWheel-0.9.6.zip" },
    steam: { url: "https://github.com/rr9889/WEAPONWHEEL_SABOTEUR/releases/download/v0.9.6-steam/WeaponWheel-0.9.6-Steam.zip" },
    author: "rr9889",
    works: "GOG & Steam",
    repo: "https://github.com/rr9889/WEAPONWHEEL_SABOTEUR",
    commits: 3,
    size: "GOG 472 KB · Steam 4.2 MB",
    requires: "Ultimate ASI Loader (included)",
    releases: [{ tag: "v0.9.6-steam", date: "2026-12-22" }, { tag: "v0.9.6", date: "2026-12-16" }],
  },
  {
    id: "skipintro",
    category: "Fixes & Performance",
    title: "Skip Intro & Fast Startup",
    summary: "Fast startup: an animated logo until the living 3D main menu is ready, about 6 seconds instead of 24.",
    version: "1.2.2",
    lang: "C++",
    license: "MIT",
    updated: "3 weeks ago",
    status: "Public",
    gog: { url: "https://github.com/rr9889/SKIPINTRO_SABOTEUR/releases/download/v1.1.0/SKIPINTRO_SABOTEUR-1.1.0.zip" },
    steam: { url: "https://github.com/rr9889/SKIPINTRO_SABOTEUR/releases/download/v1.2.2/SKIPINTRO_SABOTEUR-1.2.2-Steam.zip" },
    author: "rr9889",
    works: "GOG & Steam",
    repo: "https://github.com/rr9889/SKIPINTRO_SABOTEUR",
    commits: 4,
    size: "GOG 1.3 MB · Steam 5.0 MB",
    requires: "Ultimate ASI Loader (included)",
    releases: [{ tag: "v1.2.2", date: "2026-12-22" }, { tag: "v1.1.0", date: "2026-12-01" }, { tag: "v1.0.0", date: "2026-12-01" }],
  },
  {
    id: "steam-modding-base",
    category: "Tools & Resources",
    title: "Steam Modding Base",
    summary: "Base files for modding the Steam version of the game (136 MB zip on Google Drive).",
    version: "1",
    lang: "C++",
    license: "Mixed",
    updated: "Today",
    status: "Public",
    download: { url: "https://drive.google.com/file/d/1xsQ4uySlhDZV6OWgWoTr0RrrqPA5kff1/view?usp=sharing" },
    author: "rr9889",
    works: "Steam",
    size: "136 MB",
    releases: [{ tag: "1", date: "2026-12-22" }],
  },
  {
    id: "keep-disguise",
    category: "Gameplay & Overhauls",
    title: "Keep Disguise",
    summary: "When enemies see through your disguise, Sean keeps the uniform. The alarm still goes off.",
    version: "1.0.0",
    lang: "PowerShell",
    license: "MIT",
    updated: "Today",
    status: "Public",
    gog: { url: "https://github.com/rr9889/Saboteur-Keep-Disguise/releases/download/v1.0.0/Saboteur-Keep-Disguise-1.0.0.zip" },
    steam: { missing: "GOG only for now" },
    author: "rr9889",
    works: "GOG",
    repo: "https://github.com/rr9889/Saboteur-Keep-Disguise",
    commits: 1,
    size: "4 KB",
    releases: [{ tag: "v1.0.0", date: "2026-12-22" }],
  },
  {
    id: "knowledge-base",
    category: "Tools & Resources",
    title: "Reverse-Engineering Knowledge Base & MCP Server",
    summary: "Function names, addresses and research notes for modders, with an MCP server for AI coding assistants.",
    version: "1.0.0",
    lang: "Python",
    license: "MIT",
    updated: "Today",
    status: "Public",
    download: { url: "https://github.com/rr9889/Saboteur-Knowledge-Base" },
    author: "rr9889",
    works: "GOG executable",
    repo: "https://github.com/rr9889/Saboteur-Knowledge-Base",
    commits: 1,
    requires: "Python 3",
    releases: [{ tag: "v1.0.0", date: "2026-12-22" }],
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
    download: { url: "https://github.com/rr9889/saboteur-level-editor" },
    author: "rr9889",
    works: "GOG",
    repo: "https://github.com/rr9889/saboteur-level-editor",
    commits: 1,
    releases: [{ tag: "source", date: "2026-11-10" }],
  },
  {
    id: "sabse",
    category: "Tools & Resources",
    title: "Saboteur Script Extender",
    summary: "Script extender with Lua mods and native plugins.",
    version: "1.0.0",
    lang: "Rust",
    license: "MIT",
    updated: "This week",
    status: "Live-tested",
    download: { url: "https://github.com/rr9889/Saboteur-Script-Extender/releases/download/v1.0.0/Saboteur-Script-Extender-1.0.0.zip" },
    author: "rr9889",
    works: "GOG",
    repo: "https://github.com/rr9889/Saboteur-Script-Extender",
    commits: 1,
    size: "4.2 MB",
    requires: "Ultimate ASI Loader (included)",
    releases: [{ tag: "v1.0.0", date: "2026-12-22" }],
  },
  {
    id: "outfit",
    category: "Characters & Clothing",
    title: "Soldier Uniform Disguises",
    summary: "Replaces Sean’s disguises with the soldier's real uniform: tunic, collar, tie and gear.",
    version: "1.0.0",
    lang: "Python",
    license: "Other",
    updated: "Last month",
    status: "Public",
    gog: { url: "https://github.com/rr9889/Sean-Outfit-Swap/releases/download/v1.0.0/Sean-Outfit-Swap-1.0.0.zip" },
    steam: { missing: "Not tested on Steam" },
    author: "rr9889",
    works: "GOG",
    repo: "https://github.com/rr9889/Sean-Outfit-Swap",
    commits: 2,
    size: "43 MB",
    releases: [{ tag: "v1.0.0", date: "2026-11-01" }],
  },
  {
    id: "bodydrag",
    category: "Gameplay & Overhauls",
    title: "Body Dragging",
    summary: "Drag bodies out of sight.",
    version: "1.1.0",
    lang: "Rust",
    license: "MIT",
    updated: "Last month",
    status: "Public",
    gog: { url: "https://github.com/rr9889/BodyDrag/releases/download/v1.1.0/BodyDrag-1.1.0.zip" },
    steam: { missing: "GOG only for now" },
    author: "rr9889",
    works: "GOG",
    repo: "https://github.com/rr9889/BodyDrag",
    commits: 2,
    size: "263 KB",
    releases: [{ tag: "v1.1.0", date: "2026-10-31" }, { tag: "v1.0.0", date: "2026-10-28" }],
  },
  {
    id: "tourism",
    category: "Cheats & Saves",
    title: "Paris Landmark Teleport",
    summary: "Teleport between Paris landmarks. Requires Saboteur Script Extender.",
    version: "v1",
    lang: "Lua",
    license: "Workshop",
    updated: "This week",
    status: "Fake-host green",
    gog: UNRELEASED,
    steam: UNRELEASED,
    author: "rr9889",
    works: "GOG",
    requires: "Saboteur Script Extender",
  },
  {
    id: "scout",
    category: "Tools & Resources",
    title: "Level Editor Telemetry Scout",
    summary: "Planned telemetry tool for the level editor.",
    version: "phase 1",
    lang: "Rust",
    license: "Workshop",
    updated: "Planned",
    status: "Design",
    download: UNRELEASED,
    author: "rr9889",
    works: "GOG",
  },
];

export const languages: Array<Lang | "All"> = ["All", "Rust", "C++", "Python", "Lua", "HTML"];
