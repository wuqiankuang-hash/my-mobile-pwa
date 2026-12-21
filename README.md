# 我的探索（Mobile PWA Demo）

一个简洁、无构建依赖的移动端 PWA（渐进式 Web 应用）演示页面，可直接托管在 GitHub Pages，并通过手机浏览器“添加到主屏幕”作为桌面程序打开。

## 文件说明

- `index.html`：页面结构与 iOS / Android PWA 元信息
- `styles.css`：深/浅双色主题样式，适配安全区
- `app.js`：实时时间、运行模式检测、本地随手记（`localStorage`）与 Service Worker 注册
- `manifest.webmanifest`：桌面程序图标、名称与 `standalone` 模式配置
- `sw.js`：轻量离线缓存（network-first 回退缓存）
- `icons/`：桌面程序所需的多种尺寸 PNG 图标

## 后续修改与更新

修改 `index.html`、`styles.css` 或 `app.js` 后，建议同步更新 `sw.js` 中的 `CACHE_NAME` 版本号，然后推送到 `main` 分支即可自动更新线上页面。
