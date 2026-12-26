import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'path';

/**
 * Shows the homepage's header and opening before the app's JavaScript arrives. The markup comes
 * from the last `npm run prerender`; React replaces it with the live version when it starts.
 */
function firstPaint(): Plugin {
  return {
    name: 'first-paint',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const snapshot = resolve(__dirname, 'public/prerendered/home.html');
      if (!ctx.filename.endsWith('/index.html') || !fs.existsSync(snapshot)) return html;
      const home = fs.readFileSync(snapshot, 'utf8');
      const header = home.match(/<header class="site-head[\s\S]*?<\/header>/)?.[0];
      const opening = home.match(/<section class="kh-top[\s\S]*?<\/section>/)?.[0];
      if (!header || !opening) return html;
      const still = (header + `<main class="hp home"><div class="kh">${opening}</div></main>`)
        .replace(/(?:visibility|transform|--t):[^;"]*;?\s*/g, '');
      return html.replace('<div id="root"></div>', `<div id="root"></div>
    <template id="first">${still}</template>
    <script>if(location.pathname==='/'){document.getElementById('root').append(document.getElementById('first').content);window.__firstPaint=performance.now()}</script>`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), firstPaint()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          profitscout: resolve(__dirname, 'profitscout.html'),
          profitscoutPrivacy: resolve(__dirname, 'profitscout-privacy.html'),
        },
        output: {
          manualChunks(id) {
            // Split Firebase so public pages load only app + Firestore;
            // Auth and Storage are admin-only and stay in their own chunks.
            if (/node_modules\/@?firebase\/auth/.test(id)) return 'firebase-auth'
            if (/node_modules\/@?firebase\/storage/.test(id)) return 'firebase-storage'
            if (/node_modules\/@?firebase\//.test(id)) return 'firebase'
            // Without this, React ends up inside whichever admin chunk needs it first.
            if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
            if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) {
              return 'motion'
            }
          },
        },
      },
    },
  };
});
