import js from "@eslint/js";
import globals from "globals";
export default [
  { ignores: ["_site/**", "test-results/**", "playwright-report/**"] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { files: ["src/assets/*.js", "tests/*.spec.js"], languageOptions: { globals: globals.browser } },
];
