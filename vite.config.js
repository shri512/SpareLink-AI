import { defineConfig } from 'vite';

// Plain multi-page static site: index.html (landing) + app.html (workspace).
// No bundling of sources — Vite serves the existing files as-is.
export default defineConfig({
  appType: 'mpa',
  server: {
    host: '0.0.0.0',
    port: 5173,
    open: false
  },
  preview: {
    host: '0.0.0.0',
    port: 5173
  }
});
