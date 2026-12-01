import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content Security Policy: the browser may only load scripts, styles, fonts and images
// from this site itself. Blocks injected scripts (XSS), third-party trackers and
// data being sent to other servers.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

// Headers for hosts that let us set them (also mirrored in public/_headers,
// vercel.json and public/.htaccess).
const SECURITY_HEADERS = {
  'Content-Security-Policy': `${CSP}; frame-ancestors 'none'`,
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

// Also put the CSP in a <meta> tag in the built page, so it applies even on hosts
// that can't send custom headers (e.g. GitHub Pages). Only for production builds,
// because the dev server injects inline styles for hot reloading.
const cspMeta = {
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml(html) {
    return html.replace(
      '<meta charset="UTF-8" />',
      `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`
    );
  },
};

export default defineConfig({
  plugins: [react(), cspMeta],
  build: {
    sourcemap: false, // don't publish readable source code
  },
  server: {
    headers: {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  preview: {
    headers: SECURITY_HEADERS,
  },
});
