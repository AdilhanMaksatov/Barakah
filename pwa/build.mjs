import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { Resvg } from "@resvg/resvg-js";

const icon = readFileSync("pwa/mark.svg");
for (const width of [180,192,512]) {
  const png = new Resvg(icon, { fitTo: {mode:"width",value:width} }).render().asPng();
  writeFileSync("dist/icon-"+width+".png",png);
}
for (const file of ["manifest.webmanifest","start.js"]) copyFileSync("pwa/"+file,"dist/"+file);
const html = readFileSync("dist/index.html","utf8").replace('lang="en"','lang="ru"')
  .replace("</head>", `  <meta name="application-name" content="barakah-shell">
    <link rel="manifest" href="/manifest.webmanifest">
    <link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png">
    <link rel="icon" href="/icon-192.png">
    <meta name="theme-color" content="#105749">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Barakah">
    <meta name="mobile-web-app-capable" content="yes">
    <script src="/start.js" defer></script>
  </head>`);
writeFileSync("dist/index.html", html);
const files = ["/", ...Array.from(html.matchAll(/(?:src|href)="(\/[^"]+)"/g), m=>m[1]), "/icon-512.png"];
if (!files.some(file=>file.startsWith("/_expo/"))) throw Error("Missing Expo bundle");
const hash = createHash("sha256");
for (const file of files) hash.update(readFileSync(file==="/"?"dist/index.html":"dist"+file));
const sw = readFileSync("pwa/sw.js","utf8");
writeFileSync("dist/sw.js",sw.replace("__FILES__",JSON.stringify(files))
  .replace("__VERSION__",hash.update(sw).digest("hex").slice(0,20)));
