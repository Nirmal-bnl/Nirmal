import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Fonts are self-hosted (bundled with the site) instead of loaded from Google, so the
// site makes no third-party requests and can run under a strict Content Security Policy.
import '@fontsource/fraunces/400.css';
import '@fontsource/fraunces/500.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/400-italic.css';
import '@fontsource/fraunces/500-italic.css';
import '@fontsource/fraunces/600-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';

import App from './App.jsx';
import './styles.css';

// Clickjacking fallback: if another site loads this page inside a frame, break out of it.
// (The X-Frame-Options / frame-ancestors headers block this on hosts that support headers.)
if (window.top !== window.self) {
  try {
    window.top.location.replace(window.self.location.href);
  } catch {
    document.documentElement.style.display = 'none';
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
