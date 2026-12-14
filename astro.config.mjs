import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

// custom shiki theme tuned to the fazuh palette (midnight-indigo dark)
const fazuhDark = {
  name: 'fazuh-dark',
  type: 'dark',
  colors: {
    'editor.background': '#0c0d18',
    'editor.foreground': '#fff3de',
  },
  tokenColors: [
    { scope: ['comment'], settings: { foreground: '#b8b9d1', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: '#ffb570' } },
    { scope: ['string', 'string.*'], settings: { foreground: '#85ded1' } },
    { scope: ['number', 'constant', 'constant.numeric', 'constant.language'], settings: { foreground: '#ffb570' } },
    { scope: ['function', 'entity.name.function', 'support.function'], settings: { foreground: '#fff3de' } },
    { scope: ['type', 'entity.name.type', 'support.type'], settings: { foreground: '#85ded1' } },
    { scope: ['variable', 'identifier', 'entity.name'], settings: { foreground: '#fff3de' } },
    { scope: ['punctuation', 'operator', 'delimiter'], settings: { foreground: '#b8b9d1' } },
    { scope: ['meta', 'tag', 'entity.name.tag'], settings: { foreground: '#ffb570' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#ff9e8a' } },
  ],
};

// Obsidian-style callouts: > [!note] text -> <blockquote data-callout="note">

const callouts = {
  name: 'obsidian-callouts',
  element: [
    {
      filter: ['blockquote'],
      visit(node) {
        const kids = node.children || [];
        const first = kids.find((c) => c.type === 'element' && c.tagName === 'p');
        if (!first) return;
        const t = (first.children || []).find((c) => c.type === 'text');
        if (!t) return;
        const m = /^\[!(note|tip|warning|warn|info|success|danger|fail|question|example|quote)\]\s*/i.exec(t.value);
        if (!m) return;
        const type = m[1].toLowerCase();
        const rest = t.value.slice(m[0].length);
        const freshP = rest
          ? {
              type: 'element',
              tagName: 'p',
              properties: {},
              children: [{ type: 'text', value: rest }],
            }
          : null;
        const children = kids.map((c) => (c === first ? freshP : c)).filter(Boolean);
        return {
          type: 'element',
          tagName: 'blockquote',
          properties: Object.assign({}, node.properties, { 'data-callout': type }),
          children,
        };
      },
    },
  ],
};

export default defineConfig({
  site: 'https://amoghu1s1.netlify.app',
  output: 'static',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: satteri({
      features: { gfm: true, frontmatter: true },
      hastPlugins: [callouts],
    }),
    shikiConfig: {
      theme: fazuhDark,
      wrap: true,
    },
  },
});
