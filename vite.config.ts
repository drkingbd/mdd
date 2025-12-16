import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import path from 'path'; // Needed for path.resolve

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Added Tailwind CSS
    cloudflare()   // Retained Cloudflare plugin
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Added path alias for @/ imports
    },
  },
});