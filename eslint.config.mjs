import next from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
// `next lint` was removed in Next 16. The React version is stated because
// eslint-plugin-react cannot detect it under ESLint 10.
const config = [{ ignores: ['.next/**', '.open-next/**', 'dist/**', '.claude/**', 'node_modules/**', 'next-env.d.ts', 'app/_archive/**', 'cloudflare-env.d.ts', '.wrangler/**', 'studio/**'] }, ...next, ...ts, { settings: { react: { version: '19.2' } } }]
export default config
