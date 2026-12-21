import path from "node:path";//makes us work with paths
import { fileURLToPath } from "node:url";// makes us work with URLs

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

    output: {//This tells Webpack where to save the generated bundle
        filename: "bundle.js",//The generated file will be called bundle.js.
        path: path.resolve(__dirname, "dist"),
        //path.resolve() creates an absolute path to the output directory.
    },
    devtool: "eval-source-map"
    ,
    /*devtool: "eval-source-map" enables source maps, making debugging easier by helping you trace bundled code back to your original source files.*/
    devServer: {
    static: "./dist",//tells the server where your HTML files are.
    watchFiles: ["./src/**/*"],
    /*watchFiles tells the dev server to watch files inside src and reload the page when they change. */
},
    module: {//configures how modules are handled
    rules: [//defines processing rules
        {
            test: /\.(png|svg|jpg|jpeg|gif)$/i,
            type: "asset/resource",
            /*
            type - tell webpack how to process matching files
            asset/resources- emit the image as a separate file and exports its URL
            */
        },
        {
            test: /\.css$/,
            use: ["style-loader", "css-loader"],
        },
    ],
},
};