import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  // GitHub Pages hosts this repository under /signature-portfolio/.
  // Local development and preview continue to use the root path.
  base: process.env.GITHUB_ACTIONS === "true" ? "/signature-portfolio/" : "/",
  plugins: [react(), tailwindcss(), tsconfigPaths()],
});
