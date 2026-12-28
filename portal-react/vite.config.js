import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

const appDir = fileURLToPath(new URL('.', import.meta.url));
const nestedModules = fileURLToPath(new URL('./node_modules/', import.meta.url));
const localApi = new URL(process.env.LEWAM_LOCAL_API || 'http://127.0.0.1:4000');
if (!['localhost', '127.0.0.1'].includes(localApi.hostname) || localApi.protocol !== 'http:') {
  throw new Error('The preview accepts only a local HTTP API.');
}

export default defineConfig(({ command }) => ({
  // Serve the static site and preview from their shared parent so ../docs.html and ../index.html work.
  // Build from this app folder so deployment output is a normal dist/index.html directory.
  root: command === 'serve' ? fileURLToPath(new URL('../', import.meta.url)) : appDir,
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      { find: /^react$/, replacement: `${nestedModules}react` },
      { find: /^react\/jsx-runtime$/, replacement: `${nestedModules}react/jsx-runtime.js` },
      { find: /^react\/jsx-dev-runtime$/, replacement: `${nestedModules}react/jsx-dev-runtime.js` },
      { find: /^react-dom$/, replacement: `${nestedModules}react-dom` },
      { find: /^react-aria-components$/, replacement: `${nestedModules}react-aria-components` },
      { find: /^@untitledui\/icons$/, replacement: `${nestedModules}@untitledui/icons` },
    ],
  },
  build: { outDir: fileURLToPath(new URL('./dist', import.meta.url)), emptyOutDir: true },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/v1/merchant': {
        target: localApi.origin,
        changeOrigin: true,
      },
      '/v1/portal': {
        target: localApi.origin,
        changeOrigin: true,
        configure(proxy, options) {
          const origin = new URL(options.target).origin;
          proxy.on('proxyReq', (proxyReq, request) => {
            const source = request.headers.origin;
            if (source) {
              // Translate only requests from this preview, never trust a foreign origin.
              proxyReq.setHeader('origin', source === `http://${request.headers.host}` ? origin : 'null');
            }
          });
        },
      },
    },
  },
}));
