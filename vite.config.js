import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@mdx-js/rollup';
import { validateContent } from './scripts/validate-content.mjs';
import remarkGfm from 'remark-gfm';

// Give each scrollable MDX region a useful name from its actual column headings.
function tableLabels() {
  return (tree) => {
    for (const node of tree.children) {
      if (node.type !== 'table') continue;
      const headers = node.children[0].children.map(cell => cell.children.map(part => part.value).join(''));
      node.data ??= {};
      node.data.hProperties = { ...node.data.hProperties, tableLabel: headers.join(', ') };
    }
  };
}

export default defineConfig({
  build: { manifest: '.prerender/client.json' },
  server: {
    fs: {
      // Vite replaces this array and compiles it before configResolved.
      // Keep its defaults alongside the private workspace directories.
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/.agents/**', '**/.codex/**', '**/.aws/**'
      ]
    }
  },
  plugins: [
    {
      name: 'local-portfolio-boundaries',
      configureServer(server) {
        // Vite's SPA fallback otherwise sends this public directory to React.
        server.middlewares.use((req, _res, next) => {
          req.url = req.url.replace(/^\/profile\/?(?=\?|$)/, '/profile/index.html');
          next();
        });
      }
    },
    { name: 'validate-public-content', apply: 'build', buildStart() { validateContent(); } },
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkGfm, tableLabels]
      })
    },
    react(),
    tailwindcss()
  ]
});
