import { cp, mkdir, writeFile } from "node:fs/promises";

const out = "pages-dist";
await mkdir(out, { recursive: true });
for (const asset of ["index.html", "city.css", "city.js", "robo-house.html", "sales-data-pipeline.svg", "studio.woff2", "studio-font-license.txt", "site-0.svg", "site-2.svg", "media"]) {
  await cp("public/" + asset, out + "/" + asset, { recursive: true });
}
for (const [route, district] of Object.entries({
  "website-management": "websites", "social-media-management": "clients",
  advertisements: "clients", "modeling-photography": "clients"
})) {
  await mkdir(out + "/" + route, { recursive: true });
  await writeFile(out + "/" + route + "/index.html", '<meta http-equiv="refresh" content="0;url=../#' + district + '"><a href="../#' + district + '">Open portfolio</a>');
}
await writeFile(out + "/.nojekyll", "");
