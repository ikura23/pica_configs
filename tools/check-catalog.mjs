// Validate the repository as data. Never run a source script in CI.
import { readFileSync, readdirSync } from 'node:fs';
import { Script } from 'node:vm';
import { strict as assert } from 'node:assert';

const root = new URL('../', import.meta.url);
const files = new Set(readdirSync(root));
const entries = JSON.parse(readFileSync(new URL('index.json', root), 'utf8'));
assert(Array.isArray(entries) && entries.length > 0, 'Expected a non-empty index');
const keys = new Set();
const names = new Set();
const errors = [];
for (const [i, entry] of entries.entries()) {
  try {
    const { name, key, version, fileName, url } = entry;
    assert(typeof name === 'string' && name.trim(), 'Missing name');
    assert(typeof key === 'string' && /^[A-Za-z_]\w*$/.test(key), 'Invalid key');
    assert(!keys.has(key), 'Duplicate key: ' + key);
    keys.add(key);
    assert(typeof version === 'string' && version.trim(), 'Missing version');
    assert(typeof fileName === 'string' && /^[\w.-]+\.js$/.test(fileName),
      'Expected a local .js filename');
    assert(!url, 'Use fileName only: url would override the checked file');
    assert(!names.has(fileName), 'Duplicate fileName');
    names.add(fileName);
    assert(files.has(fileName), 'Missing file or incorrect case');
    const js = readFileSync(new URL(fileName, root), 'utf8');
    const declaration = js.split(/\r?\n/).find(line => line.trim().startsWith('class '));
    assert.match(declaration ?? '', /^class [\w$]+ extends ComicSource\b/);
    new Script('(() => {\n' + js + '\n})()', { filename: fileName });
    // This catalog uses literal key and version fields. QuickJS checks runtime values separately.
    const body = js.slice(js.indexOf(declaration));
    for (const field of ['key', 'version']) {
      const fieldPattern = new RegExp('^\\s*' + field + '\\s*=\\s*([\\x22\\x27])([^\\x22\\x27]+)\\1', 'm');
      assert.equal(body.match(fieldPattern)?.[2], entry[field], field + ' mismatch');
    }
  } catch (error) {
    errors.push('#' + (i + 1) + ' ' + entry?.fileName + ': ' + error.message);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Validated ' + entries.length + ' entries.');
}
