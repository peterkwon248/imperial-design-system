#!/usr/bin/env node
/**
 * Bake icons.json into static HTML demos as an inline JS const.
 *
 * This makes the demos self-contained (double-click works) while showing
 * the real Imperial Icon Kit data instead of hardcoded placeholders.
 *
 * Strategy:
 *   1. Read icons.json
 *   2. For each target HTML:
 *      a. Inject `const IMPERIAL_KIT = {...};` between markers (idempotent)
 *      b. Replace viewIcons() body to render from kit
 *      c. Update page title with real count
 *
 * Markers:
 *   //> IMPERIAL_KIT_INJECT_BEGIN
 *   //> IMPERIAL_KIT_INJECT_END
 *
 * Run: node scripts/bake-demos.js
 */

const fs = require('fs');
const path = require('path');

const ICONS_JSON = path.join(__dirname, '..', 'assets', 'foundation', 'icons', 'icons.json');
const TARGETS = [
  '/mnt/user-data/outputs/imperial-app.html',
  // showcase can be added later if needed
];

const BEGIN = '//> IMPERIAL_KIT_INJECT_BEGIN';
const END = '//> IMPERIAL_KIT_INJECT_END';

function bake(htmlPath, kitData) {
  let html = fs.readFileSync(htmlPath, 'utf8');

  // === 1) Inject IMPERIAL_KIT const ===
  const injection = `
${BEGIN}
const IMPERIAL_KIT = ${JSON.stringify(kitData, null, 0)};
${END}`;

  if (html.includes(BEGIN)) {
    html = html.replace(
      new RegExp(`${BEGIN}[\\s\\S]*?${END}`),
      injection.trim()
    );
  } else {
    const iconsStart = html.indexOf('const ICONS = {');
    if (iconsStart === -1) throw new Error('Could not find `const ICONS = {` anchor');
    const closeIdx = html.indexOf('};', iconsStart);
    if (closeIdx === -1) throw new Error('Could not find ICONS closing `};`');
    const insertAt = closeIdx + 2;
    html = html.slice(0, insertAt) + '\n' + injection + html.slice(insertAt);
  }

  // === 2) Replace ICONS const with getIcon Proxy (idempotent via marker) ===
  const ICONS_BEGIN = '//> IMPERIAL_ICONS_PROXY_BEGIN';
  const ICONS_END = '//> IMPERIAL_ICONS_PROXY_END';
  const iconsProxy = `${ICONS_BEGIN}
// Compatibility layer: ICONS[name] and getIcon(name) both resolve to real kit icons.
// Aliases below map legacy demo names to actual kit components.
const ICON_ALIAS = {
  circle: 'Hash', star: 'Star', cube: 'Box',
  doc: 'Notebook', table: 'FbTable', sparkles: 'Megaphone',
  rows: 'Gauge', list: 'ListUl', cmd: 'Terminal',
  grid: 'Layout', image: 'ImageIcon',
};
const _iconCache = {};
function getIcon(name, size = 14, sw = 1.5) {
  const kitName = ICON_ALIAS[name] || name;
  const key = kitName + '_' + size + '_' + sw;
  if (_iconCache[key]) return _iconCache[key];
  const item = IMPERIAL_KIT.icons.find(i => i.name === kitName);
  if (!item) return '';
  const svg = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' + item.paths + '</svg>';
  _iconCache[key] = svg;
  return svg;
}
const ICONS = new Proxy({}, { get: (_, k) => getIcon(k) });
${ICONS_END}`;

  if (html.includes(ICONS_BEGIN)) {
    html = html.replace(
      new RegExp(`${ICONS_BEGIN}[\\s\\S]*?${ICONS_END}`),
      iconsProxy
    );
  } else {
    // First run: find and replace the old hardcoded ICONS const block.
    const oldIconsRe = /const ICONS = \{[\s\S]*?\n\};/;
    if (!oldIconsRe.test(html)) throw new Error('Could not find old ICONS const block');
    html = html.replace(oldIconsRe, iconsProxy);
  }

  // === 3) Replace actbar inline SVGs with kit-based ones ===
  // Build a helper to generate the actbar SVG with kit data inline
  const actbarSvg = (kitName, size = 16, sw = 1.6) => {
    const item = kitData.icons.find(i => i.name === kitName);
    if (!item) throw new Error(`Actbar icon missing: ${kitName}`);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${item.paths}</svg>`;
  };

  const actbarReplacements = [
    { section: 'home', kit: 'Home' },
    { section: 'foundation', kit: 'Layers' },
    { section: 'references', kit: 'Grid' },
    { section: 'patterns', kit: 'Book' },
    { section: 'templates', kit: 'ImageIcon' },
  ];
  for (const { section, kit } of actbarReplacements) {
    // Match: <button class="a-actbar__btn" data-section="X" [...]>
    //          <svg ... > ... </svg>
    //        </button>
    const re = new RegExp(
      `(<button class="a-actbar__btn" data-section="${section}"[^>]*>\\s*)<svg[\\s\\S]*?</svg>`,
      'g'
    );
    const before = html;
    html = html.replace(re, `$1${actbarSvg(kit)}`);
    if (html === before) console.warn(`  ⚠ Actbar replacement missed: ${section}`);
  }

  // Theme toggle (Moon) — distinguished by `onclick="toggleTheme()"`
  html = html.replace(
    /(<button class="a-actbar__btn" onclick="toggleTheme\(\)"[^>]*>\s*)<svg[\s\S]*?<\/svg>/,
    `$1${actbarSvg('Moon')}`
  );

  // Inspector toggle (Sidebar) — distinguished by `onclick="toggleInspector()"` in actbar
  html = html.replace(
    /(<button class="a-actbar__btn" onclick="toggleInspector\(\)"[^>]*>\s*)<svg[\s\S]*?<\/svg>/,
    `$1${actbarSvg('Sidebar')}`
  );

  // === 4) Update catalog item icon names from aliases to kit names ===
  // This is a one-pass surgical replacement of the icon string literals.
  const catalogIconMap = {
    "icon: 'circle'": "icon: 'Hash'",
    "icon: 'star'": "icon: 'Star'",
    "icon: 'cube'": "icon: 'Box'",
    "icon: 'doc'": "icon: 'Notebook'",
    "icon: 'table'": "icon: 'FbTable'",
    "icon: 'sparkles'": "icon: 'Megaphone'",
    "icon: 'rows'": "icon: 'Gauge'",
    "icon: 'list'": "icon: 'ListUl'",
    "icon: 'cmd'": "icon: 'Terminal'",
    "icon: 'grid'": "icon: 'Layout'",
  };
  for (const [from, to] of Object.entries(catalogIconMap)) {
    html = html.split(from).join(to);
  }
  // Differentiate the three "image" templates manually (tpl-og/tpl-cover/tpl-email)
  // Each catalog row contains its id, so we can target by surrounding context.
  html = html.replace(
    /(id: 'tpl-og'[^}]*?)icon: 'image'/,
    "$1icon: 'ImageIcon'"
  );
  html = html.replace(
    /(id: 'tpl-cover'[^}]*?)icon: 'image'/,
    "$1icon: 'FileIcon'"
  );
  html = html.replace(
    /(id: 'tpl-email'[^}]*?)icon: 'image'/,
    "$1icon: 'Mail'"
  );

  // === 5) Replace viewIcons() function body ===
  const newViewIcons = `function viewIcons() {
  const kit = IMPERIAL_KIT;
  const bySet = {};
  kit.icons.forEach(i => { (bySet[i.set] = bySet[i.set] || []).push(i); });
  const setMeta = {
    general: { file: 'general.jsx', desc: 'Navigation, arrows, actions, files, time, charts' },
    linear: { file: 'linear.jsx', desc: 'Status, priority, relations, dates, views' },
    flowbase: { file: 'flowbase.jsx', desc: 'Realtime database app domain' },
    keystone: { file: 'keystone.jsx', desc: 'Investment tracking domain' },
    plot: { file: 'plot.jsx', desc: 'Note-taking app domain' },
  };
  return \`
  <div class="page">
    <div class="page__head">
      <div class="page__eyebrow">Foundation / Icons</div>
      <h1 class="page__title">\${kit.total} icons across \${kit.sets.length} sets</h1>
      <p class="page__lead">Live data from <span class="mono" style="background:var(--bg-elev-1);padding:1px 6px;border-radius:4px;font-size:12px">icons.json</span>. 24×24 viewBox. Stroke 1.5 default. currentColor. Click any icon to copy its name.</p>
      <div class="page__meta-row">
        <span class="chip chip--accent">Foundation</span>
        <span class="chip">\${kit.sets.length} sets · \${kit.total} icons</span>
        <span class="chip mono">v\${kit.version}</span>
      </div>
    </div>
    \${kit.sets.map(setName => {
      const items = bySet[setName] || [];
      const meta = setMeta[setName] || {};
      return \`
        <div class="section-block">
          <div class="section-block__head">
            <div>
              <div class="section-block__title mono">\${meta.file || setName + '.jsx'}</div>
              <div style="font-size:11.5px;color:var(--muted-fg);margin-top:2px">\${meta.desc || ''}</div>
            </div>
            <div class="section-block__count">\${items.length} icons</div>
          </div>
          <div class="icons-grid">
            \${items.map(it => \`
              <button class="icon-cell" title="\${it.name}\${it.keywords.length ? ' · ' + it.keywords.join(', ') : ''}" onclick="navigator.clipboard && navigator.clipboard.writeText('\${it.name}')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\${it.paths}</svg>
              </button>
            \`).join('')}
          </div>
        </div>
      \`;
    }).join('')}
  </div>\`;
}`;

  const fnStart = html.indexOf('function viewIcons() {');
  if (fnStart === -1) throw new Error('Could not find viewIcons function');
  let depth = 0;
  let i = html.indexOf('{', fnStart);
  let fnEnd = -1;
  let inSingle = false, inDouble = false, inTpl = false, inLineComment = false, inBlockComment = false;
  for (; i < html.length; i++) {
    const ch = html[i];
    const next = html[i+1];
    const prev = html[i-1];
    if (inLineComment) { if (ch === '\n') inLineComment = false; continue; }
    if (inBlockComment) { if (ch === '*' && next === '/') { inBlockComment = false; i++; } continue; }
    if (!inSingle && !inDouble && !inTpl) {
      if (ch === '/' && next === '/') { inLineComment = true; i++; continue; }
      if (ch === '/' && next === '*') { inBlockComment = true; i++; continue; }
    }
    if (!inDouble && !inTpl && ch === "'" && prev !== '\\') inSingle = !inSingle;
    else if (!inSingle && !inTpl && ch === '"' && prev !== '\\') inDouble = !inDouble;
    else if (!inSingle && !inDouble && ch === '`' && prev !== '\\') inTpl = !inTpl;
    else if (!inSingle && !inDouble && !inTpl) {
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { fnEnd = i + 1; break; } }
    }
  }
  if (fnEnd === -1) throw new Error('Could not find viewIcons closing brace');
  html = html.slice(0, fnStart) + newViewIcons + html.slice(fnEnd);

  fs.writeFileSync(htmlPath, html);
  return html.length;
}

// ============================================================
function main() {
  if (!fs.existsSync(ICONS_JSON)) {
    console.error('✗ icons.json not found. Run extract-icons.js first.');
    process.exit(1);
  }
  const kit = JSON.parse(fs.readFileSync(ICONS_JSON, 'utf8'));
  console.log(`Kit loaded: ${kit.total} icons, ${(fs.statSync(ICONS_JSON).size/1024).toFixed(1)} KB`);

  for (const target of TARGETS) {
    if (!fs.existsSync(target)) {
      console.warn(`⚠ Skipping (not found): ${target}`);
      continue;
    }
    const before = fs.statSync(target).size;
    const after = bake(target, kit);
    console.log(`✓ ${path.basename(target)}: ${(before/1024).toFixed(1)} KB → ${(after/1024).toFixed(1)} KB`);
  }
}

main();
