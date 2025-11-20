import eslintReact from "@eslint-react/eslint-plugin";
import eslintJs from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import reactNativeCss from "eslint-plugin-react-native-css";
import jsonPlugin from "eslint-plugin-jsonc";
import jsonParser from "@eslint/json";


export default defineConfig([
  {
    files: ["**/*.ts", "**/*.tsx"],
    extends: [
      eslintJs.configs.recommended,
      ...tseslint.configs.recommended,
      eslintReact.configs["strict-typescript"],
    ],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "react-native-css": reactNativeCss,
    },
    rules: {
      "indent": ["error", 4, { SwitchCase: 1 }],
      "no-tabs": "error",
      "semi": ["error", "always"],
      "@eslint-react/no-missing-key": "warn",
    },
  },

  {
    files: ["**/*.json", "**/*.jsonc", "**/*.json5"],
    languageOptions: {
      parser: jsonParser,
    },
    plugins: {
      jsonc: jsonPlugin,
    },
    rules: {
      "jsonc/sort-keys": "error",
      "jsonc/sort-array-values": "error",
      "jsonc/indent": ["error", 4],
      "jsonc/no-comments": "off",
      "jsonc/quote-props": ["error", "as-needed"],
      "jsonc/comma-dangle": ["error", "never"],
      "jsonc/key-spacing": "error",
      "jsonc/object-curly-spacing": ["error", "always"],
    },
  },
  {
    ignores: ["node_modules/", "dist/", "android/", "ios/", "build/", "*.d.ts"],
  },
]);