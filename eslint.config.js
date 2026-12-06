import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'
import preferArrow from 'eslint-plugin-prefer-arrow'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.strictTypeChecked,
            tseslint.configs.stylisticTypeChecked,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            globals: globals.browser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        plugins: {
            '@stylistic': stylistic,
            'prefer-arrow': preferArrow,
        },
        rules: {
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/semi': ['error', 'never'],
            '@stylistic/comma-dangle': ['error', 'never'],
            'curly': ['error', 'all'],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'no-console': 'warn',
            'no-alert': 'warn',
            'no-debugger': 'warn',

            '@stylistic/brace-style': ['error', '1tbs', {
                allowSingleLine: true,
            }],
            '@stylistic/no-multiple-empty-lines': ['error', {
                max: 1,
                maxEOF: 0,
                maxBOF: 0,
            }],
            '@stylistic/eol-last': ['error', 'always'],
            '@stylistic/max-len': 'off',

            'prefer-arrow/prefer-arrow-functions': ['warn'],

            '@typescript-eslint/no-confusing-void-expression': 'off',
            '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
            '@typescript-eslint/restrict-template-expressions': ['error', {
                allowAny: false,
                allowArray: false,
                allowBoolean: true,
                allowNever: false,
                allowNullish: false,
                allowNumber: true,
                allowRegExp: false
            }],
            '@typescript-eslint/no-non-null-assertion': 'error',
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/no-misused-promises': ['error', {
                checksConditionals: true,
                checksVoidReturn: {
                    arguments: false,
                    attributes: false,
                    properties: false,
                    variables: false
                },
                checksSpreads: true
            }],
            '@typescript-eslint/consistent-type-imports': 'error'
        }
    },
])
