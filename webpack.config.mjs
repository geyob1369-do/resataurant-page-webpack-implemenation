import path from "node:path";//makes us work with paths
import { fileURLToPath } from "node:url";// makes us work with URLs
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";

const __filename = fileURLToPath(import.meta.url);
//fileURLToPath() -- changes url to path
//import.meta.url -- gives us the current js module
const __dirname = path.dirname(__filename);
// path.dirname -- extracts the directory from a file path

export default { //export instructions for webpack
    entry: "./src/index.js",/*This tells Webpack:
    "Start analyzing my application from src/index.js.
    it starts discovering dependency graph .. to find the dependence b/n modules"
    */
    mode:"development",
   output: {
    filename: "bundle.js", // Sets the name of the generated JavaScript bundle.
    path: path.resolve(__dirname, "dist"), // Sets the absolute output directory.
    module: true, // Tells Webpack to generate the output bundle as an ES module.
    clean: true, // Clears old files from dist before generating new output.
},

module: {
    rules: [ // Defines rules for processing different types of files.
        {
            test: /\.(png|svg|jpg|jpeg|gif)$/i, // Matches image files with these extensions.
            type: "asset/resource", // Emits each image as a separate file and exports its URL.
        },
        {
    test: /\.css$/,
    use: [MiniCssExtractPlugin.loader, "css-loader"],
},
    ],
},
    devtool: "eval-source-map"
    ,
    /*devtool: "eval-source-map" enables source maps, making debugging easier by helping you trace bundled code back to your original source files.*/
    devServer: {
    static: "./dist",//tells the server where your HTML files are.
    watchFiles: ["./src/index.html"],
    /*watchFiles tells the dev server to watch files inside src and reload the page when they change. */
},
plugins: [
    new HtmlWebpackPlugin({
        template: "./src/index.html", //tells HtmlWebpackPlugin which HTML file to use when generating output HTML.
         scriptLoading: "module",
    }),
    new MiniCssExtractPlugin({
    filename: "styles.css",
}),
],
   
};