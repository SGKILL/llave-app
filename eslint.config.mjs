import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ['.next/**', 'out/**', 'node_modules/**', 'public/**', 'next-env.d.ts'],
  },
  {
    rules: {
      // Export estático con images.unoptimized: next/image no aporta nada aquí.
      '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
