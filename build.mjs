/**
 * 纯静态站打包脚本：把站点文件收拢到 dist/，作为 Vercel 的输出目录。
 * 这样部署结果不再依赖 Vercel 项目设置里的 Output Directory 猜测。
 */
import { cp, mkdir, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");

const entries = [
  "index.html",
  "styles.css",
  "script.js",
  "public",
  "favicon.svg",
  "favicon.ico",
  "favicon-32.png",
  "apple-touch-icon.png",
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const entry of entries) {
  const from = join(root, entry);
  const to = join(dist, entry);
  if (!existsSync(from)) {
    throw new Error(`缺少必需的站点文件：${entry}`);
  }
  await cp(from, to, { recursive: true });
  const info = await stat(to);
  console.log(`copied ${entry}${info.isDirectory() ? "/" : ""}`);
}

if (!existsSync(join(dist, "index.html"))) {
  throw new Error("构建失败：dist/index.html 不存在");
}
console.log("build ok -> dist/index.html");
