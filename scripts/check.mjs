// Build sonrası: her rota üretilmiş mi, iç linkler kırık mı.
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert';
import { routes } from '../src/content.js';
for (const url of Object.values(routes).flatMap(Object.values)) {
  const html = readFileSync(`dist${url}index.html`, 'utf8');
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)"/g))
    assert(existsSync(`dist${href}index.html`), `${url}: kırık link ${href}`);
}
assert(existsSync('dist/404.html'));
console.log('OK');
