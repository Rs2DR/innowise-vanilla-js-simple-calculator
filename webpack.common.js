import FaviconsWebpackPlugin from 'favicons-webpack-plugin';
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

		new FaviconsWebpackPlugin({
			logo: './src/assets/favicon/favicon.png',
			cache: true,
			inject: true,
			favicons: {
				appName: 'Innowise simple calculator',
				background: '#ffffff',
				theme_color: '#ffffff',
				icons: {
					android: true,
					appleIcon: true,
					appleStartup: false,
					favicons: true,
					windows: false,
					yandex: false,
				},
			},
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
