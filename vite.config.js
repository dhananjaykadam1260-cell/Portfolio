import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
// Hosts allowed to reach the dev/preview server. A leading dot allows all subdomains,
// so the random trycloudflare.com tunnel address works without editing this file each time.
const allowedHosts = ['.trycloudflare.com']

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts,
  },
  preview: {
    allowedHosts,
  },
})