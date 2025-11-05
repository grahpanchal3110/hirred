import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],  // ⬅️ tailwindcss() plugin add karo
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});