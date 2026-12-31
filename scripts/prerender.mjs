import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');

const ROUTES = [
  { url: '/', output: 'index.html' },
  { url: '/about', output: 'about/index.html' },
  { url: '/menu', output: 'menu/index.html' },
  { url: '/reviews', output: 'reviews/index.html' },
  { url: '/locations', output: 'locations/index.html' },
  { url: '/locations/baramati', output: 'locations/baramati/index.html' },
  { url: '/locations/indapur', output: 'locations/indapur/index.html' },
  { url: '/contact', output: 'contact/index.html' },
  { url: '/404', output: '404.html' }
];

async function prerender() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');

  // Build SSR entry bundle into dist-server/
  await build({
    root: rootDir,
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: serverDir,
      emptyOutDir: true
    },
    logLevel: 'warn'
  });

  const entryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { render } = await import(entryUrl);

  for (const route of ROUTES) {
    const { html, headTags } = render(route.url);
    const rendered = template
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', html);

    const outPath = path.join(distDir, route.output);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, rendered, 'utf-8');
    console.log(`Prerendered: ${route.url} -> dist/${route.output}`);
  }

  // Clean up temporary SSR build output
  await fs.rm(serverDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
