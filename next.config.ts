import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Lets phones on the same Wi-Fi open the dev server (npm run dev) at this
  // Mac's address with scripts working. Only affects development. Add the
  // Mac's address here when it changes (System Settings > Wi-Fi > Details).
  allowedDevOrigins: ['192.168.0.198', '192.168.1.94'],
};

export default nextConfig;
