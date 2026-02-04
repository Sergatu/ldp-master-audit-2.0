import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        salsa: resolve(__dirname, 'salsa.html'),
        bachata: resolve(__dirname, 'bachata.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
