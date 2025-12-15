import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/omdb": {
        target: "https://www.omdbapi.com/",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/omdb/, ""),
        secure: false,
      },
    },
  },
});
