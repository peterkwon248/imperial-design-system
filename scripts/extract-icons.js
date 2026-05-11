#!/usr/bin/env node
/**
 * Imperial Icon Kit — JSX to JSON extractor
 *
 * Reads all 5 .jsx files in ../assets/foundation/icons/
 * Extracts: name, set, paths (HTML-ready SVG inner), keywords
 * Outputs: ../assets/foundation/icons/icons.json
 *
 * Run: node scripts/extract-icons.js
 */

const fs = require('fs');
const path = require('path');

const ICONS_DIR = path.join(__dirname, '..', 'assets', 'foundation', 'icons');
const OUTPUT_FILE = path.join(ICONS_DIR, 'icons.json');

const SETS = [
  { file: 'general.jsx', set: 'general', helpers: ['mk'] },
  { file: 'linear.jsx', set: 'linear', helpers: ['lk', 'lkFill'] },
  { file: 'flowbase.jsx', set: 'flowbase', helpers: ['fk'] },
  { file: 'keystone.jsx', set: 'keystone', helpers: ['kk'] },
  { file: 'plot.jsx', set: 'plot', helpers: ['pk'] },
];

// JSX-specific attribute name → HTML/SVG attribute name
// (camelCase → kebab-case, except a few that map differently)
const ATTR_MAP = {
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  strokeDasharray: 'stroke-dasharray',
  strokeDashoffset: 'stroke-dashoffset',
  strokeMiterlimit: 'stroke-miterlimit',
  strokeOpacity: 'stroke-opacity',
  fillOpacity: 'fill-opacity',
  fillRule: 'fill-rule',
  clipPath: 'clip-path',
  clipRule: 'clip-rule',
  textAnchor: 'text-anchor',
  dominantBaseline: 'dominant-baseline',
  viewBox: 'viewBox', // canonical SVG keeps camelCase
};

/**
 * Find the matching closing bracket index given the opening bracket index.
 * Handles nested [] and string literals "..." / '...' so brackets inside
 * strings don't break counting.
 */
function findMatchingBracket(text, openIdx, openChar = '[', closeChar = ']') {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inTpl = false;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    const prev = text[i - 1];
    if (!inDouble && !inTpl && ch === "'" && prev !== '\\') inSingle = !inSingle;
    else if (!inSingle && !inTpl && ch === '"' && prev !== '\\') inDouble = !inDouble;
    else if (!inSingle && !inDouble && ch === '`' && prev !== '\\') inTpl = !inTpl;
    else if (!inSingle && !inDouble && !inTpl) {
      if (ch === openChar) depth++;
      else if (ch === closeChar) {
        depth--;
        if (depth === 0) return i;
      }
    }
  }
  return -1;
}

/**
 * Transform a JSX element string into valid HTML/SVG element.
 * - Remove `key="..."` or `key={...}` (React-specific)
 * - Convert known camelCase attributes → kebab-case
 */
function jsxToHtml(src) {
  let s = src;

  // Strip `key="..."` and `key={...}` props
  s = s.replace(/\s*key=(?:"[^"]*"|'[^']*'|\{[^}]*\})/g, '');

  // Convert JSX expression attributes to literal values
  // `stroke={c}` / `fill={color}` / etc. → `"currentColor"`
  // Common color-binding identifiers in Imperial's icon kit
  s = s.replace(/=\{(?:c|color|tone|currentColor)\}/g, '="currentColor"');

  // Any other remaining `={...}` (e.g. `strokeWidth={sw}`): drop attribute entirely
  // (the SVG will inherit defaults from the wrapper)
  s = s.replace(/\s+[a-zA-Z-]+=\{[^}]+\}/g, '');

  // Convert camelCase SVG attributes
  for (const [from, to] of Object.entries(ATTR_MAP)) {
    if (from === to) continue;
    const re = new RegExp(`\\b${from}=`, 'g');
    s = s.replace(re, `${to}=`);
  }

  return s.trim();
}

/**
 * Extract keywords from an options block like { keywords: ["a","b"], tone: "..." }
 * Or from a bare array `[...]` (general.jsx pattern).
 */
function extractKeywords(optionsText) {
  if (!optionsText) return [];
  // Pattern: keywords: [ ... ]  inside { ... }
  const m = optionsText.match(/keywords\s*:\s*\[([^\]]*)\]/);
  let arrText;
  if (m) {
    arrText = m[1];
  } else if (optionsText.trim().startsWith('[')) {
    // general.jsx: bare keywords array
    arrText = optionsText.replace(/^\[|\]$/g, '');
  } else {
    return [];
  }
  return arrText
    .split(',')
    .map(s => s.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

/**
 * Parse one .jsx file → array of icon records.
 */
function parseFile(filepath, set, helpers) {
  const content = fs.readFileSync(filepath, 'utf8');
  const icons = [];

  for (const helper of helpers) {
    const re = new RegExp(`const\\s+(\\w+)\\s*=\\s*${helper}\\s*\\(`, 'g');
    let match;
    while ((match = re.exec(content)) !== null) {
      const name = match[1];
      let cursor = match.index + match[0].length;
      while (cursor < content.length && /\s/.test(content[cursor])) cursor++;

      let pathsRaw;
      let afterPaths;

      if (content[cursor] === '[') {
        // Direct array: `helper([...], options)`
        const arrEnd = findMatchingBracket(content, cursor, '[', ']');
        if (arrEnd === -1) continue;
        pathsRaw = content.slice(cursor + 1, arrEnd);
        afterPaths = arrEnd + 1;
      } else if (content[cursor] === 'f' && content.slice(cursor, cursor + 8) === 'function') {
        // Function form (lkFill): `helper(function(c) { return [...]; }, options)`
        const fnStart = cursor;
        const fnBodyStart = content.indexOf('{', fnStart);
        if (fnBodyStart === -1) continue;
        const fnBodyEnd = findMatchingBracket(content, fnBodyStart, '{', '}');
        if (fnBodyEnd === -1) continue;
        const fnBody = content.slice(fnBodyStart + 1, fnBodyEnd);
        // Find the return array inside the function body
        const returnIdx = fnBody.indexOf('return');
        if (returnIdx === -1) continue;
        const arrStartLocal = fnBody.indexOf('[', returnIdx);
        if (arrStartLocal === -1) continue;
        const arrStartGlobal = fnBodyStart + 1 + arrStartLocal;
        const arrEndGlobal = findMatchingBracket(content, arrStartGlobal, '[', ']');
        if (arrEndGlobal === -1) continue;
        pathsRaw = content.slice(arrStartGlobal + 1, arrEndGlobal);
        afterPaths = fnBodyEnd + 1;
      } else {
        continue; // Unknown form
      }

      // Optional second argument: options
      let cursor2 = afterPaths;
      let optionsText = null;
      while (cursor2 < content.length && /\s/.test(content[cursor2])) cursor2++;
      if (content[cursor2] === ',') {
        cursor2++;
        while (cursor2 < content.length && /\s/.test(content[cursor2])) cursor2++;
        if (content[cursor2] === '[') {
          const end = findMatchingBracket(content, cursor2, '[', ']');
          if (end !== -1) optionsText = content.slice(cursor2, end + 1);
        } else if (content[cursor2] === '{') {
          const end = findMatchingBracket(content, cursor2, '{', '}');
          if (end !== -1) optionsText = content.slice(cursor2 + 1, end);
        }
      }

      const keywords = extractKeywords(optionsText);

      // Extract self-closing JSX elements (paths, circles, rects, lines, etc.)
      const elementMatches = pathsRaw.match(/<[a-zA-Z][^<>]*?\/>/gs) || [];
      const pathsHtml = elementMatches.map(jsxToHtml).join('');

      if (!pathsHtml) {
        console.warn(`  ⚠️  No paths extracted for ${name}`);
        continue;
      }

      icons.push({
        name,
        set,
        helper, // tracks origin (lk vs lkFill etc.)
        paths: pathsHtml,
        keywords,
      });
    }
  }

  return icons;
}

// ============================================================
// MAIN
// ============================================================
function main() {
  const all = [];
  for (const { file, set, helpers } of SETS) {
    const filepath = path.join(ICONS_DIR, file);
    if (!fs.existsSync(filepath)) {
      console.error(`✗ Missing: ${filepath}`);
      continue;
    }
    const icons = parseFile(filepath, set, helpers);
    console.log(`${set.padEnd(10)} → ${icons.length} icons`);
    all.push(...icons);
  }

  const output = {
    version: '0.3.0',
    generated: new Date().toISOString(),
    total: all.length,
    sets: SETS.map(s => s.set),
    icons: all,
  };

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));
  console.log(`\n✓ Wrote ${all.length} icons → ${OUTPUT_FILE}`);
  console.log(`  Size: ${(fs.statSync(OUTPUT_FILE).size / 1024).toFixed(1)} KB`);
}

main();
