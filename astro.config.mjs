import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';

// custom shiki themes tuned to the warm-ink palette (dark default, light alt)
const warmDark = {
  name: 'warm-ink-dark',
  type: 'dark',
  colors: {
    'editor.background': '#1c1712',
    'editor.foreground': '#f2e2cc',
  },
  tokenColors: [
    { scope: ['comment'], settings: { foreground: '#938064', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: '#c9a277' } },
    { scope: ['string', 'string.*'], settings: { foreground: '#d8b98c' } },
    { scope: ['number', 'constant', 'constant.numeric', 'constant.language'], settings: { foreground: '#e0bc94' } },
    { scope: ['function', 'entity.name.function', 'support.function'], settings: { foreground: '#ebdac6' } },
    { scope: ['type', 'entity.name.type', 'support.type'], settings: { foreground: '#a98f6d' } },
    { scope: ['variable', 'identifier', 'entity.name'], settings: { foreground: '#e8d5ba' } },
    { scope: ['punctuation', 'operator', 'delimiter'], settings: { foreground: '#ab916d' } },
    { scope: ['meta', 'tag'], settings: { foreground: '#b79476' } },
    { scope: ['invalid', 'invalid.illegal'], settings: { foreground: '#d08a7a' } },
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
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    processor: satteri({
      features: { gfm: true, frontmatter: true },
      hastPlugins: [callouts],
    }),
    shikiConfig: {
      theme: warmDark,
      wrap: true,
    },
  },
});
