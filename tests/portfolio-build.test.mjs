import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";

const artifact = new URL("../pages-dist/", import.meta.url);

test("publishes the city portfolio with its local assets and live links", async () => {
  const html = await readFile(new URL("index.html", artifact), "utf8");
  for (const label of ["ABOUT", "CLIENTS", "WEBSITES", "CONTACT", "AUTOMATIONS"]) {
    assert.ok(html.includes(">" + label + "</button>"), label);
  }
  for (const url of ["https://wayfarefreight.wordpress.com/", "https://jwbadminton.sg/",
    "https://altivonsg.netlify.app/", "https://wa.me/6589950821", "https://www.instagram.com/k4.yden/"]) {
    assert.ok(html.includes(url), url);
  }
  for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!path.startsWith("https://")) await access(new URL(path, artifact));
  }
});

test("packages the isolated public Robo House demo", async () => {
  const html = await readFile(new URL("robo-house.html", artifact), "utf8");
  const js = await readFile(new URL("city.js", artifact), "utf8");
  assert.match(html, /default-src 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /form-action 'none'/);
  assert.match(html, /name:"Pixel"/);
  assert.doesNotMatch(html, /kayden|jensen|hananorii|starhub|localStorage|83 kg|\b(?:\d{1,3}\.){3}\d{1,3}\b/i);
  assert.match(js, /setAttribute\('sandbox', 'allow-scripts'\)/);
  assert.match(js, /referrerPolicy = 'no-referrer'/);
});

test("routes the old website portfolio link to the Websites drawer", async () => {
  const html = await readFile(new URL("website-management/index.html", artifact), "utf8");
  assert.match(html, /url=\.\.\/#websites/);
});
