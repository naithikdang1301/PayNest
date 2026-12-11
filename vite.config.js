import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages par site "username.github.io/PayNest/" par chalti hai.
  // Agar repo ka naam alag hai to yahan wahi naam likho (case bhi same).
  base: "/PayNest/",
});
