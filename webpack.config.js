const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (env, argv) => ({
  entry: './src/main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    publicPath: '',
    filename: 'bundle.js',
  },
  devtool: argv.mode === 'production' ? false : 'eval-source-map',
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
      },
    ],
  },
  plugins: [new MiniCssExtractPlugin({filename: 'styles.css'})],
  // faustroll.js holds the whole book: the bundle is large on purpose.
  performance: {hints: false},
  devServer: {
    // index.html, img/ and the files it loads from node_modules/ live at the repo root.
    static: {directory: __dirname, watch: false},
  },
});
