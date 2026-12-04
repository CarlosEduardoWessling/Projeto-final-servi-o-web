import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // URLs relativas para funcionar em qualquer nome de repositório no GitHub Pages.
  base: './',
});
