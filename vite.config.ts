import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works at https://<org>.github.io/deployment/ and locally.
// VITE_BUILD_ID changes with every build and is appended to figure URLs, so a new deploy
// is not hidden by the browser cache (GitHub Pages serves max-age=600).
export default defineConfig({
  base: "./",
  define: { "import.meta.env.VITE_BUILD_ID": JSON.stringify(Date.now().toString(36)) },
  plugins: [react()],
});
