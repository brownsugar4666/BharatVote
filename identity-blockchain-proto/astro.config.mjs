import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
    // Enable hybrid SSR + static
    output: 'hybrid',

    integrations: [
        react({
            include: ['**/components/**/*.tsx', '**/pages/**/*.tsx'],
            experimentalReactChildren: true,
        }),
        tailwind({
            // Use default Tailwind config
            configFile: './tailwind.config.ts',
            applyAstroPreset: true,
            nesting: true,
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

    // Image optimization
    image: {
        service: { entrypoint: 'astro/assets/services/sharp' },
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
