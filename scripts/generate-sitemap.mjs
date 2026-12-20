import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const SITE_URL = 'https://rajhrbox.online';
const TODAY = new Date().toISOString().split('T')[0];

function extractMatches(filePath, regex) {
  const content = readFileSync(filePath, 'utf8');
  const found = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    if (match[1]) found.push(match[1]);
  }
  return found;
}

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/categories', priority: '0.9', changefreq: 'weekly' },
  { path: '/countries', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.5', changefreq: 'monthly' },
  { path: '/contact', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/disclaimer', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' },
];

// Extract real published 15 category paths from src/data/categories15.ts
const categoryPaths = extractMatches(
  resolve(rootDir, 'src/data/categories15.ts'),
  /path:\s*'(\/category\/[a-z0-9-]+\/?)'/g
);

// Extract real published country paths from src/data/countries.ts
const countryPaths = extractMatches(
  resolve(rootDir, 'src/data/countries.ts'),
  /path:\s*'(\/country\/[a-z0-9-]+\/?)'/g
);

// Extract real published tool paths from src/data/tools.ts and src/data/catalogueTools.ts
const existingToolPaths = extractMatches(
  resolve(rootDir, 'src/data/tools.ts'),
  /path:\s*'(\/tools\/[a-z0-9-]+)'/g
);
const catalogueToolPaths = extractMatches(
  resolve(rootDir, 'src/data/catalogueTools.ts'),
  /path:\s*'(\/tools\/[a-z0-9-]+)'/g
);

const seen = new Set();
const entries = [];

function addEntry(path, priority, changefreq) {
  if (!path || path.includes('?') || path === '/404' || path === '/saved') return;
  if (seen.has(path)) return;
  seen.add(path);
  entries.push({ loc: `${SITE_URL}${path}`, priority, changefreq });
}

for (const route of staticRoutes) {
  addEntry(route.path, route.priority, route.changefreq);
}
for (const catPath of categoryPaths) {
  addEntry(catPath, '0.85', 'weekly');
}
for (const cPath of countryPaths) {
  addEntry(cPath, '0.8', 'monthly');
}
for (const tPath of [...existingToolPaths, ...catalogueToolPaths]) {
  addEntry(tPath, '0.8', 'monthly');
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (entry) =>
      `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outputPath = resolve(rootDir, 'public/sitemap.xml');
writeFileSync(outputPath, xml, 'utf8');
console.log(
  `Generated public/sitemap.xml with ${entries.length} unique URLs (${staticRoutes.length} static, ${categoryPaths.length} categories, ${countryPaths.length} countries, ${existingToolPaths.length + catalogueToolPaths.length} tools).`
);
