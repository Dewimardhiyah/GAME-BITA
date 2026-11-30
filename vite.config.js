import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// host: true -> bisa dibuka dari HP lewat alamat "Network" di terminal
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
});
