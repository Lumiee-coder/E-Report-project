import { defineConfig } from 'vite';

export default defineConfig({
  // base relatif: hasil `npm run build` bisa di-host di sub-folder mana pun
  base: './',
  server: { port: 5173, open: true },
  build: { outDir: 'dist', sourcemap: false },
});
