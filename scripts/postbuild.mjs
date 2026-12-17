// Copies the self-contained dist/index.html into /2012/ and /2025/ era layers.
// The era is read from the URL path at runtime, so the copies need no changes.
// Media and portraits are relative URLs ("media/…"), so each era layer needs
// its own copy of those folders or the images 404 under /2012/ and /2025/.
import { mkdirSync, copyFileSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
for (const era of ["2012", "2025"]) {
  const dir = join(root, "dist", era);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(root, "dist", "index.html"), join(dir, "index.html"));
  for (const assets of ["media", "portraits"]) {
    const from = join(root, "dist", assets);
    if (existsSync(from)) {
      cpSync(from, join(dir, assets), { recursive: true });
      console.log(`[postbuild] dist/${era}/${assets}/`);
    }
  }
  for (const file of ["favicon.svg"]) {
    const from = join(root, "dist", file);
    if (existsSync(from)) {
      copyFileSync(from, join(dir, file));
      console.log(`[postbuild] dist/${era}/${file}`);
    }
  }
  console.log(`[postbuild] dist/${era}/index.html`);
}
