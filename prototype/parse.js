// Analyse d'un package.json ou d'un requirements.txt + comparaison de versions.
// Pas de dépendance : utilisable dans le navigateur (global) et dans Node (tests).

function parseInput(text) {
  text = text.trim();
  if (!text) return { kind: null, deps: [] };
  if (text.startsWith('{')) {
    let json;
    try { json = JSON.parse(text); } catch (e) { throw new Error('JSON invalide : ' + e.message); }
    const deps = [];
    for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      for (const [name, spec] of Object.entries(json[field] || {})) {
        deps.push({ name, spec: String(spec), dev: field !== 'dependencies' });
      }
    }
    return { kind: 'npm', deps };
  }
  const deps = [];
  for (let line of text.split(/\r?\n/)) {
    line = line.replace(/\s#.*$/, '').replace(/^#.*$/, '').trim();
    // Options pip (-r, -e, --index-url…) et URLs : non vérifiables sur PyPI.
    if (!line || line.startsWith('-') || /:\/\//.test(line)) continue;
    const m = line.match(/^([A-Za-z0-9][A-Za-z0-9._-]*)\s*(\[[^\]]*\])?\s*([^;]*)/);
    if (m) deps.push({ name: m[1], spec: m[3].trim(), dev: false });
  }
  return { kind: 'pypi', deps };
}

// Extrait la première version numérique d'une contrainte ("^1.2.3", ">=2.0,<3", "==4.1rc1").
// Renvoie null si rien d'exploitable ("*", "latest", "workspace:*", "git+…").
function baseVersion(spec) {
  if (!spec || /^(workspace|file|link|git|github|http|npm):/.test(spec)) return null;
  const m = spec.match(/\d+(\.\d+)*/);
  return m ? m[0] : null;
}

function compareVersions(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return Math.sign(d);
  }
  return 0;
}

// 'ok' | 'minor' | 'major' | 'unknown'
function status(spec, latest) {
  const cur = baseVersion(spec), last = baseVersion(latest);
  if (!cur || !last) return 'unknown';
  if (compareVersions(cur, last) >= 0) return 'ok';
  return cur.split('.')[0] !== last.split('.')[0] ? 'major' : 'minor';
}

if (typeof module !== 'undefined') module.exports = { parseInput, baseVersion, compareVersions, status };
