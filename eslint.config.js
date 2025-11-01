import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import eslintPrettierPlugin from 'eslint-plugin-prettier';
import * as regexpPlugin from 'eslint-plugin-regexp';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	{
		files: ['**/*.js'],
		plugins: { js },
		extends: ['js/recommended'],
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: {
				...globals.browser,
			},
		},
	},
	{
		rules: {
			'no-unused-vars': 'warn',
			'no-undef': 'warn',
			'no-console': 'off',
		},
	},
	{
		files: ['**/*.js'],
		plugins: {
			prettier: eslintPrettierPlugin,
		},
		extends: [prettier],
		rules: {
			'prettier/prettier': [
				'error',
				{
					endOfLine: 'auto',
				},
			],
		},
	},
	regexpPlugin.configs['flat/recommended'],
]);
