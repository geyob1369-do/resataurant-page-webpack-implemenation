
import { merge } from "webpack-merge";
import common from "./webpack.common.js";

export default merge(common, {
    mode: "development",

    devtool: "eval-source-map",//Controls source map generation.

    devServer: {//Provides a local development server.
        static: "./dist",
        watchFiles: ["./src/**/*"],
    },
});
