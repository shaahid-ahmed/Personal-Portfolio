import coreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  { ignores: ['.next/**', 'out/**', 'node_modules/**', '.claude/**', '.impeccable/**'] },
  ...coreWebVitals,
];

export default config;
