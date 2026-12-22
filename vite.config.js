import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { networkInterfaces } from 'node:os';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import QRCode from 'qrcode';

function getLocalIp() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] ?? []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return null;
}

function mobileSharePlugin() {
  return {
    name: 'mobile-share',
    configureServer(server) {
      server.httpServer?.once('listening', async () => {
        const ip = getLocalIp();
        const port = server.config.server?.port ?? 5173;
        const publicDir = join(process.cwd(), 'public');

        if (!ip) {
          console.warn('\n  Could not detect local IP — use your PC\'s Wi‑Fi address manually.\n');
          return;
        }

        const url = `http://${ip}:${port}`;
        await QRCode.toFile(join(publicDir, 'share-qr.png'), url, {
          width: 360,
          margin: 2,
          color: { dark: '#1a1a1c', light: '#ffffff' },
        });
        writeFileSync(join(publicDir, 'network-url.txt'), url);

        console.log('\n  📱 Open on your phone (same Wi‑Fi):\n');
        console.log(`     ${url}\n`);
        console.log('  📷 QR code: open “Share app” in the app, or see public/share-qr.png\n');
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mobileSharePlugin()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  },
});
