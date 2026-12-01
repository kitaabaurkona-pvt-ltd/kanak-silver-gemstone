// Builds the static GitHub Pages preview into ./out
// Server-only parts (API routes, auth callback, proxy) are moved aside during the build and restored afterwards.
// Usage: BASE_PATH=/repo-name node scripts/build-pages.mjs
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

// copy + delete instead of rename: more reliable on Windows when editors/watchers hold handles
const move = (from, to) => {
  cpSync(from, to, { recursive: true });
  rmSync(from, { recursive: true, force: true });
};

// sitemap/robots are skipped too: a preview should not be indexed (a disallow-all robots.txt is written instead)
const SERVER_ONLY = ["src/app/api", "src/app/auth", "src/proxy.ts", "src/app/robots.ts", "src/app/sitemap.ts"];
const STASH = ".pages-stash";
const basePath = process.env.BASE_PATH ?? "/kanak-silver-gemstone";

rmSync(STASH, { recursive: true, force: true });
mkdirSync(STASH);
const moved = [];
try {
  for (const p of SERVER_ONLY) {
    if (!existsSync(p)) continue;
    const dest = `${STASH}/${p.replaceAll("/", "__")}`;
    move(p, dest);
    moved.push([p, dest]);
  }
  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      PAGES_EXPORT: "1",
      NEXT_PUBLIC_STATIC_PREVIEW: "1",
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? `https://example.github.io${basePath}`,
    },
  });
  writeFileSync("out/.nojekyll", "");
  writeFileSync("out/robots.txt", "User-agent: *\nDisallow: /\n");
  console.log(`\nStatic preview ready in ./out (basePath ${basePath})`);
} finally {
  for (const [p, dest] of moved.reverse()) move(dest, p);
  rmSync(STASH, { recursive: true, force: true });
}
