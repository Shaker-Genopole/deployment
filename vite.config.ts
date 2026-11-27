import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works at https://<org>.github.io/deployment/ and locally.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
