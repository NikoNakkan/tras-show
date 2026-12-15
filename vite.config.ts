import { resolve } from "node:path";
import { defineConfig } from "vite";

// Relative base so the build works on GitHub Pages under /<repo>/.
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        studio: resolve(import.meta.dirname, "index.html"),
        rezi: resolve(import.meta.dirname, "rezi.html"),
        moments: resolve(import.meta.dirname, "moments.html"),
        faces: resolve(import.meta.dirname, "faces.html"),
      },
    },
  },
});
