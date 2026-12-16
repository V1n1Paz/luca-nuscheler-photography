import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import { galleryBuild } from './scripts/gallery-build.ts'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    galleryBuild(),
    tanstackRouter({
      routesDirectory: "./src/presentation/routes/",
      generatedRouteTree: "./src/presentation/routes/routeTree.gen.ts",
      routeFileIgnorePattern: '^routeTree\\.gen\\.ts$',
      target: 'react',
      autoCodeSplitting: true,
    }),
    react()],
})
