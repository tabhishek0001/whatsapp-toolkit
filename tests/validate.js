'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/js/app.js', 'utf8');
const css = fs.readFileSync('assets/css/style.css', 'utf8');
const slugs = ['click-to-chat-link','whatsapp-message-builder','whatsapp-utm-builder','whatsapp-qr-code-generator','whatsapp-link-checker'];
const tools = ['click-to-chat','message-builder','campaign-builder','qr-generator','link-checker'];
assert.match(html, /rel="canonical" href="https:\/\/www\.docsansar\.com\/tools\/whatsapp-toolkit\//, 'Homepage canonical missing');
assert.match(html, /class="directory-grid"/, 'Crawlable tool directory missing');
assert.match(html, /id="themeToggle"/, 'Theme toggle missing');
assert.match(html, /id="toolNav"/, 'Tool navigation missing');
for (const tool of tools) {
  assert.ok(html.includes('data-tool="' + tool + '"'), 'Missing tool navigation item: ' + tool);
  assert.ok(html.includes('data-panel="' + tool + '"'), 'Missing tool panel: ' + tool);
  assert.ok(js.includes("'" + tool + "'"), 'Missing deep-link alias: ' + tool);
}
const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const titles = [], canonicals = [];
for (const slug of slugs) {
  const file = path.join(slug, 'index.html');
  assert.ok(fs.existsSync(file), 'Missing landing page: ' + file);
  const page = fs.readFileSync(file, 'utf8');
  assert.match(page, /<title>[^<]+<\/title>/, slug + ': title missing');
  assert.match(page, /<meta name="description" content="[^"]+"/, slug + ': description missing');
  assert.match(page, /<meta name="robots" content="index,follow"/, slug + ': indexability missing');
  assert.match(page, /<link rel="canonical" href="https:\/\/www\.docsansar\.com\/tools\/whatsapp-toolkit\//, slug + ': canonical missing');
  assert.match(page, /"@type":"WebApplication"/, slug + ': WebApplication schema missing');
  assert.match(page, /"@type":"FAQPage"/, slug + ': FAQ schema missing');
  assert.match(page, /href="\.\.\/?tool=/, slug + ': tool deep link missing');
  titles.push((page.match(/<title>([^<]+)<\/title>/) || [])[1]);
  canonicals.push((page.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]);
  assert.ok(sitemap.includes('https://www.docsansar.com/tools/whatsapp-toolkit/' + slug + '/'), slug + ': sitemap URL missing');
}
assert.equal(new Set(titles).size, slugs.length, 'Landing page titles must be unique');
assert.equal(new Set(canonicals).size, slugs.length, 'Landing page canonicals must be unique');
assert.equal((sitemap.match(/<loc>/g) || []).length, slugs.length + 1, 'Sitemap must include homepage and all tool pages');
assert.match(sitemap, /<urlset[^>]+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/, 'Sitemap namespace missing');
assert.match(css, /--accent:#6658e8/, 'Student Calculator violet accent missing');
assert.match(css, /Space Grotesk/, 'Heading font missing');
assert.match(css, /body\.dark/, 'Dark theme missing');
assert.match(css, /@media\(max-width:650px\)/, 'Mobile layout rules missing');
assert.match(js, /wa-toolkit-theme/, 'Persistent theme preference missing');
console.log('WhatsApp Toolkit validation passed: 5 tools, 5 indexable landing pages, unique metadata, schemas, deep links, sitemap and responsive themes.');
