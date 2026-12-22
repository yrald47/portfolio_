import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url';

// https://vite.dev/config/

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
    plugins: [react()],
    server: {
        host: true, // Otomatis membuka akses ke jaringan Wi-Fi
    },
    resolve: {
        alias: {
            "@assets": path.resolve(__dirname, "./src/assets"),
        },
    },
});
