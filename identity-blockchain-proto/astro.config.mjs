import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
    // Static output for deployment
    output: 'static',

    integrations: [
        react({
            include: ['**/components/**/*.tsx', '**/pages/**/*.tsx'],
            experimentalReactChildren: true,
        }),
    ],

    vite: {
        ssr: {
            external: ['face-api.js'], // Don't bundle in SSR
        },
        optimizeDeps: {
            include: ['react', 'react-dom', 'framer-motion'],
        },
    },

    // Build optimization
    build: {
        format: 'file',
        inlineStylesheets: 'auto',
    },

    // Markdown processing
    markdown: {
        syntaxHighlight: 'shiki',
    },
});
