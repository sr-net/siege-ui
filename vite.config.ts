import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

// https://vitejs.dev/config
export default defineConfig({
  resolve: { tsconfigPaths: true },

  server: { port: 3001 },

  plugins: [vue({ features: { vapor: true, optionsAPI: false } })],
})
