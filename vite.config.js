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
  plugins: [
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
