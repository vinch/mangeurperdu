import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  build: {
    // Navigateurs visés par Vite 6. Par défaut, Vite 8 écrit
    // « @media (width<=720px) », que Safari ignore avant la version 16.4 :
    // un iPhone plus ancien perdrait toute la mise en page mobile. Vaut aussi
    // pour le JavaScript : ne pas réduire à `cssTarget`.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14']
  }
});
