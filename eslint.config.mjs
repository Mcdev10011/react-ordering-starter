import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";


/** @type {import('eslint').Linter.Config[]} */
export default [
    js.configs.recommended,
    {
        files: ["**/*.{js,jsx}"],
        languageOptions: {
            // union of browser and node as one obj
            globals: { ...globals.browser, ...globals.node}, // allows for autocompletions of global variables like document.
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
    },

    prettier,
];