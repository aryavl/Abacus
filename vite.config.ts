import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths let the built site work on any host, including in a subfolder.
export default defineConfig({ base: './', plugins: [react()] });
