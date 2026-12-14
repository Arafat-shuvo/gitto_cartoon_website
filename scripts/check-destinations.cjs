const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const source = readFileSync(join(__dirname, '../app.js'), 'utf8');
const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
const catalog = source.match(/^const destinations = \[[\s\S]*?^\];/m);

if (!catalog) {
  console.error('Could not find the destinations array in app.js.');
  process.exit(1);
}

const destinations = runInNewContext(catalog[0] + '\ndestinations', {}, { timeout: 1000 });
const categories = new Set([...html.matchAll(/data-filter="([^"]+)"/g)].map(match => match[1]));
categories.delete('All');

const ids = new Set();
const errors = [];
const textFields = ['name', 'country', 'category', 'type', 'access', 'description', 'initials'];

for (const [index, entry] of destinations.entries()) {
  const label = `Destination ${index + 1}`;
  if (!entry || typeof entry !== 'object') {
    errors.push(`${label}: must be an object`);
    continue;
  }
  if (!Number.isInteger(entry.id) || entry.id <= 0) errors.push(`${label}: id must be a positive integer`);
  else if (ids.has(entry.id)) errors.push(`${label}: duplicate id ${entry.id}`);
  else ids.add(entry.id);

  for (const field of textFields) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) {
      errors.push(`${label}: ${field} must be non-empty text`);
    }
  }
  if (!categories.has(entry.category)) errors.push(`${label}: unsupported category`);
  const url = typeof entry.url === 'string' && URL.canParse(entry.url) ? new URL(entry.url) : null;
  if (!url || url.protocol !== 'https:') errors.push(`${label}: url must be absolute HTTPS`);
  if (typeof entry.color !== 'string' || !/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(entry.color)) {
    errors.push(`${label}: color must be a hexadecimal CSS color`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${destinations.length} destinations.`);
}
