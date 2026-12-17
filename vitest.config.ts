import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Matches the vitest setup used by every sibling distribution package
// (template, comfy-dashboard, maths, english): happy-dom + globals + src glob.
// setupFiles polyfills ResizeObserver/DOM geometry for CodeMirror in happy-dom.

// Same define as vite.config.ts: vitest.config.ts takes precedence over
// vite.config.ts, so without this the __APP_VERSION__ constant (footer
// version display) would be undefined inside tests.
const pkg = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf-8'),
) as { version: string };

export default defineConfig({
    define: {
        __APP_VERSION__: JSON.stringify(pkg.version),
    },
    test: {
        environment: 'happy-dom',
        globals: true,
        include: ['src/**/*.{test,spec}.{ts,tsx}'],
        setupFiles: ['./vitest.setup.ts', fileURLToPath(new URL('../../vitest.setup.ts', import.meta.url))],
        passWithNoTests: true,
    },
});
