import fs from 'node:fs';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
const result = await build({
  configFile: false,
  plugins: [react()],
  build: {
    write: false,
    assetsInlineLimit: 2000000,
    cssCodeSplit: false,
    rolldownOptions: { input: 'src/investor.jsx', output: { format: 'iife' } },
  },
});
const files = [result].flatMap((r) => r.output);
if (files.length !== 2) throw Error('Expected one script and one stylesheet');
const css = files.find((f) => f.fileName.endsWith('.css')).source;
const js = files
  .find((f) => f.type === 'chunk')
  .code.replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(
  '../../LEWAM-Investor.html',
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'"><title>LEWAM · Sandbox</title><style>${css}</style><body><div id="root"></div><script>${js}</script></body></html>`,
);
