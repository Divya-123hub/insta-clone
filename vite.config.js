import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/login": {
        target: "https://apis.ccbp.in",
        changeOrigin: true,
        secure: false,
      },
      "/insta-share": {
        target: "https://apis.ccbp.in",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
