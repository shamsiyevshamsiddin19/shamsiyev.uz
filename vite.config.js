import { defineConfig } from 'vite';

export default defineConfig({
  // Three.js va GLTFLoader faqat xona ochilganda alohida yuklanadi.
  build: { chunkSizeWarningLimit: 750 }
});
