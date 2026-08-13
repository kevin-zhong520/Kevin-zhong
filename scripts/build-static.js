// 静态站点构建脚本：把根目录的网站文件复制到 dist/
// 用途：Cloudflare Pages 执行 `npm run build` 时生成 dist/ 输出
import { cpSync, mkdirSync, existsSync } from 'node:fs'

const items = ['index.html', 'assets', 'images', '.nojekyll']

mkdirSync('dist', { recursive: true })
for (const item of items) {
  if (existsSync(item)) {
    cpSync(item, `dist/${item}`, { recursive: true })
    console.log(`copied ${item} -> dist/${item}`)
  }
}
console.log('build done: static site copied to dist/')
