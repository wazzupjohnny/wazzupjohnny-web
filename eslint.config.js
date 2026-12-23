import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';

/** Слои Feature-Sliced Design от верхнего к нижнему. */
const LAYERS = ['app', 'widgets', 'features', 'entities', 'shared'];

/** Слой может импортировать только слои ниже, а срезы — только через их index. */
const layerBoundaries = LAYERS.map((layer, index) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          ...(index > 0
            ? [
                {
                  group: LAYERS.slice(0, index).map((upper) => `@/${upper}/**`),
                  message: `Слой ${layer} не может зависеть от вышележащих слоёв.`,
                },
              ]
            : []),
          {
            group: ['@/{widgets,features,entities}/*/**'],
            message: 'Импортируйте срез через его публичный index.',
          },
        ],
      },
    ],
  },
}));

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  ...layerBoundaries,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      eqeqeq: 'error',
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'playwright-report/**']),
]);
