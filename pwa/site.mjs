// Build a self-contained Cloudflare Worker from the public PWA files.
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {extname} from "node:path";
const types = {
  ".png":"image/png", ".js":"application/javascript; charset=utf-8",
  ".webmanifest":"application/manifest+json", ".html":"text/html; charset=utf-8",
};
const script = readFileSync("dist/sw.js","utf8");
const paths = JSON.parse(script.match(/^const files = (.+);$/m)[1]);
const assets = {};
for (const path of [...paths, "/sw.js"]) {
  const file = path === "/" ? "/index.html" : path;
  const type = types[extname(file)];
  if (!type || file.includes("..")) throw new Error(file);
  assets[path] = [type, readFileSync("dist"+file,type==="image/png"?"base64":"utf8")];
}
mkdirSync("dist/server",{recursive:true});
writeFileSync("dist/server/index.js", "const assets="+JSON.stringify(assets)+";\n"+`
export default {
  async fetch(request){
    const url=new URL(request.url);
    const path=url.pathname==="/index.html"?"/":url.pathname;
    const asset=assets[path];
    if(!asset) return new Response("Not found",{status:404});
    if(!["GET","HEAD"].includes(request.method)) return new Response(null,{status:405});
    const [type,body]=asset;
    const content=type==="image/png"?Uint8Array.from(atob(body),c=>c.charCodeAt(0)):body;
    return new Response(request.method==="HEAD"?null:content,{
      headers:{"Content-Type":type,"Cache-Control":"private, no-cache",
        "X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}
    });
  }
};`);
