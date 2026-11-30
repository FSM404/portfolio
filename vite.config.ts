import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://FSM404.github.io/portfolio/
export default defineConfig({
  base: "/portfolio/",
  plugins: [react()],
});
