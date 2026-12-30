import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const files = ['tokens', 'components', 'extra', 'blocks'];
mkdirSync('dist', { recursive: true });
writeFileSync('dist/tuisti.css', files.map((f) => readFileSync(`css/${f}.css`, 'utf8')).join('\n'));
