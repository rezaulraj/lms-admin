import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [
    react(),
    svgr(), // Add this plugin
  ],
  server: {
    port: 3001, // Change this to your desired port
  },
});
