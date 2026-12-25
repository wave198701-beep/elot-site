# 波动数字电商 · 介绍网站

这是「波动数字电商」的介绍网站。波动数字电商是给网店运营用的 AI 桌面软件，Windows 版，目前是试用阶段，自动采集和操作只支持淘宝、天猫。软件基于 ZCode v4.2.0（Apache-2.0）修改。

网址：<https://wave198701-beep.github.io/elot-site/>

这里只有网站，不是软件的源码仓库。软件源码在 [wave198701-beep/elot](https://github.com/wave198701-beep/elot)。其中 `office-demo/engine/` 是从软件里复制过来的 3D 办公室引擎，供首页演示用。网站是普通的 HTML、CSS 和 JavaScript，没有用框架。

## 直接看

用浏览器打开 `index.html` 就行，不用安装任何东西，也不用启动服务。

## 目录

| 位置 | 内容 |
| --- | --- |
| `index.html` | 页面内容 |
| `style.css` | 样式 |
| `main.js` | 页面交互 |
| `config.js` | 仓库地址和下载地址 |
| `assets/` | 视频、字幕、图片、图标，以及打包好的 3D 演示 `office-demo.js` |
| `office-demo/` | 3D 办公室演示的源码 |
| `build.mjs` | 把 `office-demo/` 打包成 `assets/office-demo.js` 的脚本 |

## 填链接

`config.js` 里放软件仓库、网站仓库和安装包的地址。留空的那一项，页面会显示「还没公开」。改完不用重新打包。

## 重新打包 3D 演示

只有改了 `office-demo/` 里的代码才需要。先装好 Node.js 18 或更新的版本，然后运行：

```sh
npm install
npm run build
```

结果写到 `assets/office-demo.js`，请和源码一起提交。

## 放到网上

任何能放静态文件的地方都可以，把整个目录传上去即可（`node_modules` 不用传）。以 GitHub Pages 为例：

1. 把这个目录推送到 GitHub 仓库。
2. 打开仓库的 Settings → Pages。
3. Source 选 Deploy from a branch，分支选 `main`，目录选 `/ (root)`，保存。

换成你自己的网址时，把 `index.html` 里 `og:url`、`og:image` 和 `canonical` 的地址一起改掉。

## 许可证

网站源码按 [Apache-2.0](LICENSE) 发布。第三方组件、商标和示例数据的说明见 [NOTICE.md](NOTICE.md)。

---

## English

This is the introduction website for 波动数字电商, an AI desktop app for online-shop operators. The app runs on Windows, is at the trial stage and automates Taobao and Tmall only. It is a modified version of ZCode v4.2.0 (Apache-2.0). This is the website only, not the app's source repository; `office-demo/engine/` is a copy of the app's 3D office engine, used for the demo on the page.

- **View:** open `index.html` in a browser. Nothing to install.
- **Links:** `config.js` holds the repository and download addresses. Where one is empty, the page shows "还没公开" (not public yet).
- **Rebuild the 3D demo:** with Node.js 18 or later, run `npm install`, then `npm run build`. The result is `assets/office-demo.js`.
- **Host:** any static host works. On GitHub Pages, deploy the `main` branch from the root folder. Then change the `og:url`, `og:image` and `canonical` addresses in `index.html` to your own.
- **Licence:** [Apache-2.0](LICENSE). See [NOTICE.md](NOTICE.md) for third-party components, trademarks and sample data.
