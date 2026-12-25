import js from "@eslint/js";
import eslintPluginAstro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: ["dist/**", ".astro/**", "node_modules/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs["flat/recommended"],
  ...eslintPluginAstro.configs["flat/jsx-a11y-recommended"],
  {
    rules: {
      // Safari removes implicit list semantics when list-style: none is used;
      // allow explicit role="list" on <ul>/<ol> to preserve VoiceOver support.
      "astro/jsx-a11y/no-redundant-roles": [
        "error",
        {
          ul: ["list"],
          ol: ["list"],
        },
      ],
    },
  },
];
