import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  assetsInclude: ['**/*.glb', '**/*.gltf'],
  build: {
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
