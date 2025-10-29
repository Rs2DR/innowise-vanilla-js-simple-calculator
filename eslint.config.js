import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
	{
		files: ['**/*.js'],
		plugins: { js },
		extends: ['js/recommended'],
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
			prettier: eslintPluginPrettier,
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
]);
