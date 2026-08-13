# Kevin Zhong · Portfolio

视觉 / AI / 品牌设计师作品集（静态站点）。

## 目录结构
- `index.html` — 网站入口
- `assets/` — JS / CSS
- `images/` — 作品图片
- `.nojekyll` — 跳过 Jekyll 处理
- `package.json` + `scripts/build-static.js` — 供 Cloudflare Pages 等平台执行 `npm run build`（会生成 `dist/`）

## 如何更新网站
1. 在本地 React 源码项目（portfolio-site）修改内容
2. 运行 `pnpm build` 生成 `dist/`
3. 把 `dist/` 里的 `index.html`、`assets/`、`images/`、`.nojekyll` 覆盖到本仓库根目录
4. Commit & Push，Cloudflare Pages 会自动重新部署
