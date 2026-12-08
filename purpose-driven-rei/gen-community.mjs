import { readFileSync, writeFileSync } from 'node:fs';

const SP = new URL('.', import.meta.url).pathname;
const AS = SP + 'assets/';
const jpg = (f) => 'data:image/jpeg;base64,' + readFileSync(AS + f).toString('base64');
const png = (f) => 'data:image/png;base64,' + readFileSync(AS + f).toString('base64');

let h = readFileSync(SP + 'community.page.template.html', 'utf8');
const map = {
  '__LOGO__':          png('logo-cream.png'),
  '__COMM_BACKDROP__': jpg('comm-backdrop.jpg'),
  '__COMM_RICARDO__':  jpg('comm-ricardo.jpg'),
  '__COMM_C1__':       jpg('comm-c1.jpg'),
  '__COMM_C2__':       jpg('comm-c2.jpg'),
  '__COMM_C4__':       jpg('comm-c4.jpg'),
};
for (const [tok, val] of Object.entries(map)) h = h.split(tok).join(val);
const left = h.match(/__COMM_[A-Z0-9]+__|__LOGO__/g);
if (left) throw new Error('unreplaced tokens: ' + [...new Set(left)].join(', '));
writeFileSync(SP + 'community_body.html', h);
console.log('wrote community_body.html', (h.length / 1024 | 0) + 'KB');
