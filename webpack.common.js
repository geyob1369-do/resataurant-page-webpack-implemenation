import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    entry: {
        app: "./src/index.js",
    },

    output: {//Where Webpack puts the generated files.
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
        module: true,
        clean: true,
    },

    module: {//How Webpack processes different file types.
        rules: [
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: "asset/resource",
            },
            {
                test: /\.css$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    "css-loader",
                ],
            },
        ],
    },

    plugins: [//How Webpack extends its build process.
        new HtmlWebpackPlugin({//Generates HTML using your template.
            template: "./src/index.html",
            scriptLoading: "module",
        }),

        new MiniCssExtractPlugin({//Extracts CSS into separate files.
            filename: "styles.css",
        }),
    ],
};
