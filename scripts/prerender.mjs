import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const htmlPath = path.join(distDir, "index.html");
const ssrEntryPath = path.join(ssrDir, "entry-server.js");

async function prerender() {
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing client build output at ${htmlPath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR build output at ${ssrEntryPath}`);
  }

  const template = fs.readFileSync(htmlPath, "utf-8");
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render();

  const marker = '<div id="root"><!--app-html--></div>';
  if (!template.includes(marker)) {
    throw new Error(`Could not find prerender marker "${marker}" in dist/index.html`);
  }

  const finalHtml = template.replace(
    marker,
    `<div id="root">${appHtml}</div>`
  );
  fs.writeFileSync(htmlPath, finalHtml, "utf-8");

  // Clean up temporary SSR bundle directory
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Injected ${appHtml.length} chars of static HTML into dist/index.html`
  );
}

prerender().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});
