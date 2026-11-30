import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// host: true -> bisa dibuka dari HP lewat alamat "Network" di terminal
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // path relatif agar aman di WebView Capacitor
});
