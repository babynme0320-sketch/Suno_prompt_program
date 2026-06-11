// Zero-dependency bundler: inlines style.css and every <script src> from
// index.html into ONE self-contained HTML file you can double-click anywhere
// (no local server, no relative paths). Run with: npm run build
//
// The modular src/ files stay the source of truth — re-run this after editing
// them to refresh the standalone file.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'suno-standalone.html');

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// 1. Inline the local stylesheet (Google Fonts <link>s stay remote on purpose —
//    they just fall back to system fonts when offline).
const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
html = html.replace(
  /<link rel="stylesheet" href="style\.css"\s*\/>/,
  `<style>\n${css}\n</style>`
);

// 2. Collect every <script src="..."> in document order, then strip those tags.
const scriptSrcs = [];
html = html.replace(/[ \t]*<script src="([^"]+)"><\/script>\n?/g, (_, src) => {
  scriptSrcs.push(src);
  return '';
});

if (scriptSrcs.length === 0) {
  console.error('No <script src> tags found in index.html — aborting.');
  process.exit(1);
}

// 3. Concatenate the JS in the same order and guard any literal </script>
//    inside the code/strings so the inlined block can't be closed early.
const js = scriptSrcs
  .map((src) => `// ===== ${src} =====\n${fs.readFileSync(path.join(ROOT, src), 'utf8')}`)
  .join('\n\n')
  .replace(/<\/script>/gi, '<\\/script>');

// 4. Inject the single combined <script> right before </body>.
html = html.replace(/<\/body>/, `    <script>\n${js}\n    </script>\n  </body>`);

fs.writeFileSync(OUT, html, 'utf8');
console.log(
  `Built ${path.basename(OUT)}  (${scriptSrcs.length} scripts + CSS inlined, ${(html.length / 1024).toFixed(0)} KB)`
);
