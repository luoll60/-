# 皮卡堂工坊｜二次开发恢复包

本包只包含原始压缩包中 `wx6cb51f986c197ffb_unpacked` 这一套程序；未纳入“皮卡备忘录”或小游戏。

## 这份包是什么

这是**从用户提供的微信小程序解包文件中，按原目录结构提取并补充分析索引的恢复包**。原始 JS、HTML、JSON、图片和 SVG 文件均保留原文件名及相对路径；`reconstruction-notes/` 是额外生成的分析资料。

它不是官方开发工程，不能保证直接导入微信开发者工具即可运行。解包文件包含编译后的 JavaScript bundle、微信页面运行时 HTML 壳和资源，并非完整的开发者源代码。

## 页面

入口：`pages/index/index.html`。配置中注册 8 个页面：

- `pages/index/index`
- `pages/outfit/outfit`
- `pages/interaction/interaction`
- `pages/pets/pets`
- `pages/workshop/workshop`
- `pages/workshop/detail/detail`
- `pages/me/me`
- `pages/account/account`

具体标题、页面配置和 HTML 存在性见 `reconstruction-notes/页面与配置索引.md`。

## 目录重点

- `app-config.json`：解包导出的应用配置，不等同于可直接使用的 `app.json`。
- `app-service.js`、`appservice.app.js`、`common.app.js`：应用服务侧打包脚本；其中可能混有微信运行时代码。
- `chunk_*.appservice.js`：应用服务侧分块脚本。
- `page-frame.html`、`webview.app.js`、`chunk_*.webview.js`：页面渲染侧运行时及分块。
- `pages/`、`components/`、`custom-tab-bar/`：解包工具导出的页面/组件 HTML 壳与 JSON 配置。
- `assets/`：图片和 SVG 静态资源。
- `miniprogram_npm/`：导出的 TDesign 组件相关内容。
- `reconstruction-notes/`：页面索引、静态字符串扫描、文件清单及 SHA256。

## 如何开始二次开发

1. 先用 VS Code 打开本目录，保留一份只读备份。
2. 从 `app-config.json` 对照页面路由；从 `pages/`、`components/` 查看页面壳和组件配置。
3. 在 JS bundle 中搜索业务关键词、`wx.request`、`wx.login`、`wx.navigateTo`、`wx.switchTab` 等，追踪业务逻辑与页面跳转。
4. 将需要改造的页面逐个重建为标准小程序工程中的 `.wxml`、`.wxss`、`.js`、`.json`，不要把现有 `.html` 直接改名为 `.wxml`。
5. 对 API 使用自有或已获授权的服务端接口；原有接口可能有鉴权、签名、域名白名单或服务端版本限制。

## 当前恢复边界

- 未发现完整原始 `.wxml`、`.wxss`、页面级源码 `.js` 或 source map 文件。
- 页面 HTML 多为运行时注入样式和页面注册的壳文件；实际模板/样式信息分散在大体积运行时文件及 bundle 中。
- 因此目前完成的是**原样提取 + 结构索引 + 静态扫描**，还不是逐页还原后的可运行小程序工程。
- 后续可以继续针对某个页面做 bundle 模块定位、样式/模板线索提取和标准小程序页面重建，但重建内容需要标记为推断或重新实现。

## 文件完整性

`reconstruction-notes/文件清单.csv` 为提取文件的 SHA256 清单，可用于校验文件是否被修改。
