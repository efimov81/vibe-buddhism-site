import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
export default [
  {
    ignores: ["_site/**", "test-results/**", "playwright-report/**", "src/assets/photoswipe/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { files: ["client/*.ts", "tests/*.spec.ts"], languageOptions: { globals: globals.browser } },
  { files: ["src/assets/project-gallery.js"], languageOptions: { globals: globals.browser } },
];
