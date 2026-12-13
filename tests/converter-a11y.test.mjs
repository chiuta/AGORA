// AGORA — convertorul leu ↔ euro: rezultatul este anunțat (role=status), Enter calculează, valori nefinite sunt respinse.
// Rulare: PW_ROOT=<dir cu playwright> node tests/converter-a11y.test.mjs
import {createRequire} from 'module'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({args: ['--no-sandbox']}); const ctx = await b.newContext({viewport: {width: 1000, height: 800}, locale: 'en-US'}); await ctx.route(/^https?:/, (r) => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(1200);
await p.click('.navitem[data-section="ghid-convertor"]'); await p.waitForTimeout(400);
t('rezultatul are role=status și aria-live', await p.evaluate(() => { const e = document.getElementById('convResult'); return e.getAttribute('role') === 'status' && e.getAttribute('aria-live') === 'polite'; }));
await p.evaluate(() => { document.getElementById('convRate').value = '5'; document.getElementById('convAmount').value = '100'; document.getElementById('convDirection').value = 'ron-eur'; });
await p.evaluate(() => { document.getElementById('convAmount').focus(); });
await p.keyboard.press('Enter');
const r = await p.textContent('#convResult');
t('Enter în câmpul sumă calculează (100 RON la 5 = 20 EUR)', /20/.test(r) && /EUR/.test(r), r);
await p.evaluate(() => { document.getElementById('convRate').focus(); document.getElementById('convRate').value = '0'; });
await p.keyboard.press('Enter');
t('curs 0 → mesaj de eroare, nu un rezultat', !/EUR|RON/.test(await p.textContent('#convResult')), await p.textContent('#convResult'));
t('fără erori JS', errs.length === 0, errs);
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
