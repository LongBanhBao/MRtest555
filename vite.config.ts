import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: './',
  assetsInclude: ['**/*.glb', '**/*.gltf'],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /three\.core\.js$/, priority: 2 },
            { name: 'three-renderer', test: /node_modules[\\/]three[\\/]/ },
          ],
        },
      },
    },
  },
});
