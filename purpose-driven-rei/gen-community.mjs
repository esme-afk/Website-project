import { readFileSync, writeFileSync } from 'node:fs';

const SP = new URL('.', import.meta.url).pathname;
const AS = SP + 'assets/';
const jpg = (f) => 'data:image/jpeg;base64,' + readFileSync(AS + f).toString('base64');
const png = (f) => 'data:image/png;base64,' + readFileSync(AS + f).toString('base64');

let h = readFileSync(SP + 'community.page.template.html', 'utf8');
// Photos reference the client's CDNs directly (keeps the pasteable file small);
// only the cream-reversed logo is embedded (no CDN version of it exists).
const CDN = 'https://assets.cdn.filesafe.space/iU4hjZOXaFxmE8OnsXWv/media/';
const map = {
  '__LOGO__':          png('logo-cream.png'),
  '__COMM_BACKDROP__': CDN + '6a7234d90629193ed56d3690.jpg',
  '__COMM_RICARDO__':  'https://files.leadconnectorhq.com/file/6b1756e9173d11fd63591080/ricardo-carillo-headshot-1.png',
  '__COMM_C1__':       CDN + '6a761fff9a9c7792ea93da64.png',
  '__COMM_C2__':       CDN + '6a761fff7a46c6dc5163a89c.png',
  '__COMM_C4__':       CDN + '69dd42271774270f1d8640f9.jpeg',
};
for (const [tok, val] of Object.entries(map)) h = h.split(tok).join(val);
const left = h.match(/__COMM_[A-Z0-9]+__|__LOGO__/g);
if (left) throw new Error('unreplaced tokens: ' + [...new Set(left)].join(', '));
writeFileSync(SP + 'community_body.html', h);
console.log('wrote community_body.html', (h.length / 1024 | 0) + 'KB');
