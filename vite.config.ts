import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from "@tanstack/router-plugin/vite"
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      routesDirectory: "./src/presentation/routes/",
      generatedRouteTree: "./src/presentation/routes/routeTree.gen.ts",
      routeFileIgnorePattern: '^routeTree\\.gen\\.ts$',
      target: 'react',
      autoCodeSplitting: true,
    }),
    react()],
})
