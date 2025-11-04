import HtmlWebpackPlugin from 'html-webpack-plugin';
import path from 'path';

export default {
	entry: './src/index.js',
	output: {
		filename: 'bundle.js',
		path: path.resolve('dist'),
		clean: true,
		assetModuleFilename: '[name][ext]',
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: './src/index.html',
			title: 'Innowise simple calculator',
		}),
	],
	module: {
		rules: [
			{
				test: /\.js$/,
				exclude: /node_modules/,
				use: 'babel-loader',
			},
			{
				test: /\.html$/i,
				loader: 'html-loader',
			},
		],
	},
};
