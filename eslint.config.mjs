import globals from "globals";
import pluginJs from "@eslint/js";

export default [
  {
    languageOptions: {
      globals: {
        ...globals.node, // Node.js variables (process, require)
        ...globals.jest  // <--- ADD THIS: Jest variables (describe, it, expect)
      }
    }
  },
  
  pluginJs.configs.recommended,

  {
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error",
      "prefer-const": "warn",
      "eqeqeq": "error",
    }
  },
  
  {
    ignores: ["node_modules/", ".git/"]
  }
];