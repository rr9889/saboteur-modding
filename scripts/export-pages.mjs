// GitHub Pages build: `npm run build:pages` -> dist-pages/ (static files for https://<user>.github.io/<repo>/).
// The hub is a single page with static data, so it is rendered once by the server build and saved as HTML.
// The base path comes from the repository name: GITHUB_REPOSITORY in Actions, else PAGES_REPO, else "saboteur-modding".
import { spawn, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repo = (process.env.GITHUB_REPOSITORY ?? "").split("/")[1] || process.env.PAGES_REPO || "saboteur-modding";
const BASE = `/${repo}/`;
const PORT = 4789;
const OUT = "dist-pages";

console.log(`export-pages: building for ${BASE}`);
rmSync(".output", { recursive: true, force: true });
const build = spawnSync(process.execPath, [join("node_modules", "vite", "bin", "vite.js"), "build"], {
  env: { ...process.env, GH_PAGES: "1", PAGES_BASE: BASE },
  stdio: "inherit",
});
if (build.status !== 0) process.exit(build.status ?? 1);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(".output", "public"), OUT, { recursive: true });

const server = spawn(process.execPath, [join(".output", "server", "index.mjs")], {
  env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
  stdio: ["ignore", "inherit", "inherit"],
});

async function fetchPage() {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}${BASE}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (i >= 59) throw err;
      await new Promise((r) => setTimeout(r, 500));
    }
  }
}

try {
  const html = await fetchPage();
  if (!html.includes("<html") || html.length < 1000) throw new Error("rendered page looks empty");
  writeFileSync(join(OUT, "index.html"), html);
  writeFileSync(join(OUT, "404.html"), html); // unknown paths show the hub instead of GitHub's 404
  writeFileSync(join(OUT, ".nojekyll"), ""); // serve folders starting with "_" as they are
  console.log(`export-pages: wrote ${OUT}/index.html (${html.length} bytes)`);
} finally {
  server.kill();
}
