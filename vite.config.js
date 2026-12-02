import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' gera caminhos relativos: o mesmo build funciona no GitHub Pages
// (https://usuario.github.io/portfolio/), na Vercel e na Netlify sem ajustes.
export default defineConfig({
  plugins: [react()],
  base: './',
  css: {
    modules: {
      // Nomes de classe legíveis no DevTools durante o desenvolvimento
      generateScopedName: '[name]__[local]__[hash:base64:5]',
    },
  },
});
