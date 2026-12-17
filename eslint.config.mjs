import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    // Les photos sont servies telles quelles, sans next/image.
    rules: {
      "@next/next/no-img-element": "off",
      // Les textes sont en français : les apostrophes y sont partout.
      "react/no-unescaped-entities": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**"]),
]);
