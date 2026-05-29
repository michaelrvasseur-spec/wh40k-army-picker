import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite also runs the Vitest test suite (see `test` config below).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
  },
});
