export type Lang = "Rust" | "Python" | "Lua" | "HTML";

export type ModListing = {
  id: string;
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
    title: "saboteur-level-editor",
    summary:
      "Experimental Rust level editor and asset workbench for The Saboteur (2009). Source-only release; no game assets.",
    detail:
      "A workbench for reading placement data, stream cells, and related formats so custom work can be laid out without guessing coordinates from meshes. It does not ship retail files.",
    version: "source",
    lang: "Rust",
    license: "MIT",
    updated: "Last week",
    status: "Public",
  },
  {
    id: "sabse",
    title: "SABSE",
    summary:
      "Script extender for the live game. v1.0 wraps the retail Lua 5.1 runtime with a mod loader, command file, and a native plugin path.",
    detail:
      "Mods run on the game thread through a small Lua surface. Native plugins compile to a 32-bit DLL and stay off the disk-write path during ticks. This is the host for Tourism Mode and the planned sab_scout collector.",
    version: "1.0.0",
    lang: "Rust",
    license: "Workshop",
    updated: "This week",
    status: "Live-tested",
  },
  {
    id: "outfit",
    title: "Sean-Outfit-Swap",
    summary:
      "Sean’s disguises wear the soldier’s real uniform — tunic, collar, tie and gear — instead of a tinted stand-in.",
    detail:
      "A Python pass that retargets disguise presentation so occupied-zone outfits read as the uniforms already in the game, including collar, tie, and kit.",
    version: "workshop",
    lang: "Python",
    license: "Other",
    updated: "3 weeks ago",
    status: "Public",
  },
  {
    id: "bodydrag",
    title: "BodyDrag",
    summary:
      "Body dragging for the GOG build. ASI plugin source, an installer, and the research notes that went with them.",
    detail:
      "Lets Sean haul a downed body instead of leaving it where it fell. Ships as plugin source plus install notes for the GOG executable, not a repacked game archive.",
    version: "1",
    lang: "Rust",
    license: "MIT",
    updated: "3 weeks ago",
    status: "Public",
    caution: "GOG build only. Match the plugin to the executable you actually run.",
  },
  {
    id: "face",
    title: "Face-Covering Investigation",
    summary:
      "A short HTML write-up from 1 November 2026 on how face coverings sit on disguise and character presentation.",
    detail:
      "Research notes, not a gameplay patch. Kept as a readable page so later outfit and disguise work can point at the same observations.",
    version: "2026-11-01",
    lang: "HTML",
    license: "Notes",
    updated: "2 weeks ago",
    status: "Notes",
  },
  {
    id: "tourism",
    title: "Paris Tourism Mode",
    summary:
      "A SABSE mod that cycles Paris landmarks and sky-drops Sean, with vehicle refusal, landing detection, and a Belle recovery route.",
    detail:
      "Commands walk a small stop list and use Object.Teleport with a temporary invincibility window. It does not call the save/load teleport path. Coordinates still need a live readback before the stops are treated as verified.",
    version: "v1",
    lang: "Lua",
    license: "Workshop",
    updated: "This week",
    status: "Fake-host green",
    caution: "Landmark coordinates are not live-verified yet.",
  },
  {
    id: "scout",
    title: "sab_scout",
    summary:
      "Lean runtime telemetry for the level editor: position, yaw, interior changes, and frame hitches.",
    detail:
      "Phase 1 only. Records when Sean moves, turns, crosses an interior, or the frame stalls. Output is newline JSON so a crash still leaves a readable log. Entity census and lighting stay out until the coordinate import is proven.",
    version: "phase 1",
    lang: "Rust",
    license: "Workshop",
    updated: "Planned",
    status: "Design",
  },
];

export const languages: Array<Lang | "All"> = ["All", "Rust", "Python", "Lua", "HTML"];
