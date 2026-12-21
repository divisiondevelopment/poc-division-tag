import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // o barrel do Phosphor entra inteiro no bundle: um import por ícone (…/dist/ssr/Check)
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@phosphor-icons/react",
              message: 'Importe por ícone: import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check".',
            },
            {
              name: "@phosphor-icons/react/ssr",
              message: 'Importe por ícone: import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check".',
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
