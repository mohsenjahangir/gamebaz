/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  server: {
    // In production /api/* is served by Vercel functions (see api/). Locally, forward the same
    // paths straight to the public FreeToGame API so `npm run dev` works without extra tooling.
    proxy: {
      "/api": { target: "https://www.freetogame.com", changeOrigin: true },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules/@chakra-ui") || id.includes("node_modules/@emotion")) return "chakra";
          if (id.includes("node_modules/react-icons")) return "icons";
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
