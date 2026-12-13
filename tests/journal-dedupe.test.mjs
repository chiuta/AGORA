// AGORA — jurnalul de călătorie: reimportul aceluiași fișier nu dublează intrările; intrările distincte se adaugă.
// Rulare: node tests/journal-dedupe.test.mjs   (Playwright, rețea blocată; PW_ROOT dacă playwright nu e instalat local)
import {createRequire} from 'module'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({args: ['--no-sandbox']}); const ctx = await b.newContext({viewport: {width: 390, height: 800}}); await ctx.route(/^https?:/, (r) => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(1500);
const id = await p.evaluate(() => document.querySelector('#jTara option').value);
const f = path.join(os.tmpdir(), 'agora-dedupe-' + process.pid + '.json');
fs.writeFileSync(f, JSON.stringify({entries: [{tara: id, data: '2025-05-05', nota: 'prima'}, {tara: id, data: '2025-05-05', nota: 'prima'}]}));
const count = () => p.evaluate(() => document.getElementById('jCount').textContent);
await p.setInputFiles('#jImportFile', f); await p.waitForTimeout(400);
t('duplicatele din același fișier se importă o singură dată', await count() === '1', await count());
await p.setInputFiles('#jImportFile', f); await p.waitForTimeout(400);
t('reimportul aceluiași fișier nu dublează', await count() === '1', await count());
fs.writeFileSync(f, JSON.stringify({entries: [{tara: id, data: '2025-05-06', nota: 'a doua'}]}));
await p.setInputFiles('#jImportFile', f); await p.waitForTimeout(400);
t('o intrare diferită se adaugă', await count() === '2', await count());
fs.unlinkSync(f);
t('fără pageerror', errs.length === 0, errs);
await b.close(); console.log('\n' + ok + ' reușite, ' + bad + ' eșuate'); process.exit(bad ? 1 : 0);
