import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' permet de mettre le dossier « dist » n'importe où sur le serveur
// (à la racine du domaine ou dans un sous-dossier).
export default defineConfig({
  plugins: [react()],
  base: './'
});
