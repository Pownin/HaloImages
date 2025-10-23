// make-manifest.mjs
import fs from "fs";

const dir = "./images";
const files = fs.readdirSync(dir)
  .filter(f => !f.startsWith("."))
  .sort((a,b) => a.localeCompare(b, undefined, { numeric:true, sensitivity:"base" }));

function titleFromFilename(name) {
  const base = name.replace(/\.[^.]+$/, "");
  return base
    .replace(/[_-]+/g, " ")
    .replace(/\b([a-z])/g, m => m.toUpperCase());
}

const manifest = {
  base: "https://cdn.jsdelivr.net/gh/<YOUR_USER>/HaloImages@main/images/",
  images: files.map(f => ({ file: f, title: titleFromFilename(f) }))
};

fs.writeFileSync("manifest.json", JSON.stringify(manifest, null, 2));
console.log(`Wrote manifest.json with ${files.length} items`);
