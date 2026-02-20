import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// Vite configuration for the FitTrack Pro React frontend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});

