// 把 office-demo/demo.js（连同 3D 引擎和 three.js）打成一个普通脚本 assets/office-demo.js。
// 用法：npm install && npm run build。页面直接用 <script src> 引用，双击打开 index.html 也能跑。
import { readFile, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

const root = dirname(fileURLToPath(import.meta.url));
const outfile = join(root, "assets", "office-demo.js");
const three = join(dirname(createRequire(import.meta.url).resolve("three")), "..");
const license = (await readFile(join(three, "LICENSE"), "utf8")).trim().replaceAll("©", "(c)");

await build({
  absWorkingDir: root,
  entryPoints: ["office-demo/demo.js"],
  outfile,
  bundle: true,
  minify: true,
  format: "iife",
  target: ["chrome91", "firefox91", "safari15"],
  legalComments: "eof",
  banner: { js: "/*! 3D office demo. Apache-2.0. Includes three.js (MIT), notice at the end of this file. */" },
  footer: { js: `/*! three.js\n${license}\n*/` },
  logLevel: "warning",
});

const kb = (n) => `${Math.round(n / 1024)} KB`;
const gzip = gzipSync(await readFile(outfile)).length;
console.log(`assets/office-demo.js  ${kb((await stat(outfile)).size)}（gzip 后 ${kb(gzip)}）`);
