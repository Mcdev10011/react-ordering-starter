import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import reactPlugin from "eslint-plugin-react";

/** @type {import('eslint').Linter.Config[]} */
export default [
    js.configs.recommended, {
        ...reactPlugin.configs.flat.recommended,
        settings: {
            react: {
                version: "detect",
            }
        }
    },
    reactPlugin.configs.flat["jsx-runtime"], // fix error of not importing react (we dont need to in new versions of Reactn but eslint needs to be told)
    {
        files: ["**/*.js", "**/*jsx" ],
        languageOptions: {
            // union of browser and node as one obj
            globals: { ...globals.browser, ...globals.node}, // allows for autocompletions of global variables like document.
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        rules: { // rules go here so you dont overwrite the aboves rules
            "react/no-unescaped-entities": "off", // allows you to write single '' inside of your strings instead of &apos
            "react/prop-types": "off",
        }
    },

    prettier,
];