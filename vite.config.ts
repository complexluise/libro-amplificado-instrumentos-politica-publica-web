import { svelte } from "@sveltejs/vite-plugin-svelte";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// base './' => rutas relativas: sirve en cualquier subpath de un servidor estático.
// No se usa el build IIFE: DuckDB-WASM necesita http y workers (se cargan desde jsDelivr).
export default defineConfig({
  base: "./",
  plugins: [svelte()],
  resolve: {
    alias: { $lib: fileURLToPath(new URL("./src/lib", import.meta.url)) },
    // En tests, Svelte en su build de navegador (en SSR las runes no son reactivas).
    ...(process.env.VITEST ? { conditions: ["browser"] } : {}),
  },
  build: { outDir: "dist", chunkSizeWarningLimit: 2500 },
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
