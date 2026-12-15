// Lancer : node test.js
const assert = require('assert');
const { parseInput, baseVersion, status } = require('./parse.js');

const npm = parseInput('{"dependencies":{"react":"^18.2.0","@types/node":"~20.1.0"},"devDependencies":{"vite":"5.0.0","x":"workspace:*"}}');
assert.strictEqual(npm.kind, 'npm');
assert.strictEqual(npm.deps.length, 4);
assert.strictEqual(npm.deps[2].dev, true);

const py = parseInput(`# commentaire
Django==4.2.1
requests>=2.0,<3  # inline
uvicorn[standard]==0.20.0 ; python_version > "3.8"
numpy
-r other.txt
git+https://github.com/a/b.git`);
assert.strictEqual(py.kind, 'pypi');
assert.deepStrictEqual(py.deps.map(d => d.name), ['Django', 'requests', 'uvicorn', 'numpy']);
assert.strictEqual(py.deps[2].spec, '==0.20.0');
assert.strictEqual(py.deps[3].spec, '');

assert.throws(() => parseInput('{ pas du json'));
assert.strictEqual(baseVersion('workspace:*'), null);
assert.strictEqual(baseVersion('>=2.0,<3'), '2.0');

assert.strictEqual(status('^18.2.0', '18.2.0'), 'ok');
assert.strictEqual(status('^18.2.0', '18.3.1'), 'minor');
assert.strictEqual(status('^17.0.2', '18.3.1'), 'major');
assert.strictEqual(status('==4.2', '4.2.0'), 'ok');
assert.strictEqual(status('', '1.0.0'), 'unknown');
assert.strictEqual(status('1.10.0', '1.9.0'), 'ok');
console.log('OK : tous les tests passent');
