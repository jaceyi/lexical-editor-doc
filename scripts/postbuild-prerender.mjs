import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

async function findSSRBundleFile(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      const nested = await findSSRBundleFile(fullPath);
      if (nested) return nested;
      continue;
    }

    if (entry.isFile() && /\.(mjs|js|cjs)$/.test(entry.name)) {
      return fullPath;
    }
  }

  return null;
}

const bundleFile = await findSSRBundleFile(ssrDir);

if (!bundleFile) {
  throw new Error(`Could not find SSR bundle in ${ssrDir}`);
}

const { render } = await import(pathToFileURL(bundleFile).href);
const { appHtml } = await render();

const indexHtmlPath = path.join(distDir, 'index.html');
const indexHtml = await readFile(indexHtmlPath, 'utf8');

const nextHtml = indexHtml.replace(
  '<div id="root"></div>',
  `<div id="root" data-prerendered="true">${appHtml}</div>`,
);

if (nextHtml === indexHtml) {
  throw new Error('Failed to inject prerendered HTML into dist/index.html');
}

await writeFile(indexHtmlPath, nextHtml, 'utf8');
await rm(ssrDir, { recursive: true, force: true });
