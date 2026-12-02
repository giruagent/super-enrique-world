import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { defineConfig, type Plugin } from "vite";

function pagesServiceWorker(base: string): Plugin {
  return {
    name: "pages-service-worker",
    apply: "build",
    async closeBundle() {
      const dist = join(process.cwd(), "dist");
      const packageInfo = JSON.parse(
        await readFile(join(process.cwd(), "package.json"), "utf8"),
      ) as { version: string };
      const files: string[] = [];
      async function collect(directory: string) {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
          const path = join(directory, entry.name);
          if (entry.isDirectory()) await collect(path);
          else if (entry.name !== "sw.js")
            files.push(relative(dist, path).split(sep).join("/"));
        }
      }
      await collect(dist);
      const worker = `const CACHE_PREFIX = "sew-shell-";\nconst CACHE_NAME = CACHE_PREFIX + ${JSON.stringify(packageInfo.version)};\nconst BASE = ${JSON.stringify(base)};\nconst SHELL = ${JSON.stringify(files.map((path) => base + path))};\nconst STATIC_SHELL = new Set(SHELL.filter((path) => path !== BASE + "index.html"));\n\nself.addEventListener("install", (event) => {\n  event.waitUntil(caches.open(CACHE_NAME).then(async (cache) => {\n    for (const url of SHELL) {\n      const response = await fetch(url, { cache: "reload" });\n      if (!response.ok) throw new Error("Precache failed: " + url);\n      await cache.put(url, response);\n    }\n    const index = await cache.match(BASE + "index.html");\n    if (index) await cache.put(BASE, index);\n  }));\n});\n\nself.addEventListener("activate", (event) => {\n  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map((key) => caches.delete(key)))));\n});\n\nself.addEventListener("fetch", (event) => {\n  const request = event.request;\n  const url = new URL(request.url);\n  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;\n  if (request.mode === "navigate") {\n    event.respondWith(caches.open(CACHE_NAME).then((cache) => fetch(request).then((response) => {\n      if (response.ok) { const copy = response.clone(); void cache.put(BASE, copy); }\n      return response;\n    }).catch(async () => (await cache.match(BASE)) || Response.error())));\n    return;\n  }\n  // Static build files have one representation, even when the host sends Vary: Origin.\n  const ignoreVary = !url.search && STATIC_SHELL.has(url.pathname);\n  event.respondWith(caches.open(CACHE_NAME).then((cache) => cache.match(request, { ignoreVary }).then((cached) => cached || fetch(request))));\n});\n`;
      await writeFile(join(dist, "sw.js"), worker);
      const html = await readFile(join(dist, "index.html"), "utf8");
      if (!html.includes(base + "manifest.webmanifest"))
        throw new Error("Manifest URL does not use the Pages base path.");
    },
  };
}

export default defineConfig(({ command, isPreview }) => {
  const base = command === "build" || isPreview ? "/super-enrique-world/" : "/";
  return { base, plugins: [pagesServiceWorker(base)] };
});
