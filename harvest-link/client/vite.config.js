import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// during development, send API and photo requests to the Express server
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",
      "/uploads": "http://localhost:3000"
    }
  }
});
