const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

const valid = {
  id: 1, name: 'Example comic', country: 'Example', category: 'Classic',
  type: 'Archive', access: 'Free', description: 'Example record',
  initials: 'EC', color: '#abcdef', url: 'https://example.org/',
};

function check(t, records) {
  const dir = mkdtempSync(join(tmpdir(), 'destination-check-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'scripts'));
  const checker = join(dir, 'scripts', 'check-destinations.cjs');
  copyFileSync(join(__dirname, 'check-destinations.cjs'), checker);
  writeFileSync(join(dir, 'app.js'), `const destinations = [\n${records.map(record => JSON.stringify(record)).join(',\n')}\n];\n`);
  writeFileSync(join(dir, 'index.html'), '<button data-filter="All"></button><button data-filter="Classic"></button>');
  const result = spawnSync(process.execPath, [checker], { encoding: 'utf8' });
  assert.ifError(result.error);
  return result;
}

test('accepts a valid destination', t => {
  const result = check(t, [valid]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Validated 1 destinations/);
});

const cases = [
  ['fractional ID', [{ ...valid, id: 1.5 }], /positive integer/],
  ['negative ID', [{ ...valid, id: -1 }], /positive integer/],
  ['zero ID', [{ ...valid, id: 0 }], /positive integer/],
  ['duplicate ID', [valid, { ...valid }], /duplicate id 1/],
  ['unsupported category', [{ ...valid, category: 'Other' }], /unsupported category/],
  ['blank name', [{ ...valid, name: ' ' }], /name must be non-empty text/],
  ['HTTP URL', [{ ...valid, url: 'http://example.org/' }], /url must be absolute HTTPS/],
  ['invalid color', [{ ...valid, color: '#not-a-color' }], /color must be a hexadecimal CSS color/],
];

for (const [name, records, error] of cases) {
  test(`rejects ${name}`, t => {
    const result = check(t, records);
    assert.equal(result.status, 1, result.stdout);
    assert.match(result.stderr, error);
  });
}
