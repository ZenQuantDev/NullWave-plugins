// Checks plugins.json structure. Does not check signatures (the private key is never in CI).
// An entry whose signature is empty or "TBD" is a pending submission: sha256 and downloadUrl are not checked yet.
import { readFileSync, existsSync, statSync } from 'node:fs';

const file = process.argv[2] ?? 'plugins.json';
// NullWave installs only radio plugins from the store for now (PluginStore.RequireRadioOnly); keep in step with the app.
const KINDS = ['Radio'];
const fail = (m) => { console.error(`ERROR: ${m}`); process.exit(1); };

let doc;
try { doc = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { fail(`not valid JSON: ${e.message}`); }
if (doc.formatVersion !== 1) fail('formatVersion must be 1');
if (!Array.isArray(doc.plugins)) fail('plugins must be an array');
// Rises with every signed list; without it NullWave cannot refuse an old list that is served again.
if ('serial' in doc ? !Number.isSafeInteger(doc.serial) || doc.serial < 1 : existsSync(`${file}.sig`)) fail('serial must be a whole number, 1 or higher');

const seen = new Set();
doc.plugins.forEach((p, i) => {
  const at = `entry ${i}`;
  for (const k of ['id', 'name', 'author', 'version', 'description'])
    if (typeof p[k] !== 'string' || !p[k]) fail(`${at}: missing ${k}`);
  if (!/^[a-z0-9][a-z0-9._-]{0,63}$/.test(p.id) || p.id.endsWith('.')) fail(`${at}: bad id`);
  if (!/^\d+\.\d+\.\d+([-+][0-9A-Za-z.-]+)?$/.test(p.version)) fail(`${at}: version must be SemVer`);
  const key = `${p.id}@${p.version}`;
  if (seen.has(key)) fail(`duplicate ${key}`);
  seen.add(key);
  if (!Array.isArray(p.kinds) || !p.kinds.length || !p.kinds.every((k) => KINDS.includes(k))) fail(`${at}: bad kinds`);
  if (!Array.isArray(p.allowedDomains) || !p.allowedDomains.every((d) => typeof d === 'string' && d.trim())) fail(`${at}: allowedDomains must be a list of websites`);
  const pending = !p.signature || p.signature === 'TBD';
  if (!pending) {
    if (!/^[0-9a-f]{64}$/.test(p.sha256 ?? '')) fail(`${at}: sha256 must be 64 lowercase hex`);
    if (!/^https:\/\/github\.com\/ZenQuantDev\/NullWave-plugins\/releases\/download\//.test(p.downloadUrl ?? ''))
      fail(`${at}: downloadUrl must be a release asset of this repository`);
  }
  if (p.sourceCommit && !/^[0-9a-f]{40,64}$/.test(p.sourceCommit)) fail(`${at}: bad sourceCommit`);
});
if (existsSync(`${file}.sig`) && statSync(`${file}.sig`).size === 0) fail('empty signature file');
console.log(`OK: ${doc.plugins.length} plugin(s)`);
