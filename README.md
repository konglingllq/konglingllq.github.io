# Kong Ling · 个人主页（GitHub Pages）

> **已部署**：https://konglingllq.github.io/ （仓库 `konglingllq/konglingllq.github.io`）

一个纯手写的个人主页模板：**无框架、无构建步骤、零依赖**，克隆后改几个占位信息就能部署到 GitHub Pages。

![占位说明](assets/avatar.svg)

## ✨ 功能特性

- **深浅色主题**：跟随系统 + 手动切换，选择持久化到 localStorage，首屏无闪烁
- **响应式布局**：桌面 / 平板 / 手机（390px）全适配，移动端抽屉式导航
- **项目筛选**：按 Web 应用 / 开源工具 / 创意实验一键过滤，带入场动画
- **本地化细节**：滚动显现动画、导航区块高亮、3D 资料卡跟随、贡献热力图（示意数据）、一键复制邮箱、回到顶部
- **无障碍**：跳转链接、ARIA 标签、键盘焦点环、`prefers-reduced-motion` 降级
- **SEO**：Open Graph 标签、JSON-LD Person 结构化数据、语义化标签
- **性能**：CSS/JS 未压缩合计约 51KB（HTML 另约 46KB），无外部请求，图标全部内联 SVG

## 📁 目录结构

```
personal-homepage/
├── index.html          # 页面结构（占位内容已用 TODO 标注）
├── reading/
│   ├── how-to-read-a-book.html  # 读书笔记：《如何阅读一本书》精华总结（单文件、可交互）
│   └── claude-code-12-tips.html # 学习笔记：Claude Code 12 条实践 · 完整对照（单文件、可交互）
├── .nojekyll           # 跳过 GitHub Pages 的 Jekyll 处理
└── assets/
    ├── css/style.css   # 全部样式（设计 Token 在文件开头，改主题色从这里入手）
    ├── js/main.js      # 全部交互（原生 JS，注释齐全）
    ├── avatar.svg      # 头像占位图（可换成你的照片）
    └── favicon.svg     # 站点图标
```

## 📚 读书笔记

- **[《如何阅读一本书》精华总结](https://konglingllq.github.io/reading/how-to-read-a-book.html)** —— 四层阅读法、分析阅读 15 条规则、四周学习路径与自测清单；单文件 HTML，无外部依赖，可离线打开。
- **[Claude Code 12 条实践 · 完整对照](https://konglingllq.github.io/reading/claude-code-12-tips.html)** —— Boris Cherny 的 12 条实践逐条对照（英文原句、要点、落地建议），含提示词对照与来源索引；单文件 HTML，无外部依赖。

## 🚀 部署到 GitHub Pages

### 方式 A：用户/组织主站（已采用）

1. 仓库 `konglingllq.github.io` 已通过 GitHub App 创建并推送（public，默认分支 `main`）
2. 用户主站仓库的 Pages 由 GitHub 自动启用，推送后 1~3 分钟内生效
3. 本地更新后重新发布：

   ```bash
   cd personal-homepage
   git add .
   git commit -m "update: 内容更新"
   git push origin main
   ```

### 方式 B：项目仓库子站

1. 把文件推送到任意仓库的 `main` 分支
2. 仓库 **Settings → Pages → Build and deployment**，Source 选 `Deploy from a branch`，分支选 `main` / `(root)`
3. 访问 `https://yourname.github.io/仓库名/`

> 提示：方式 B 部署在子路径下时，页面内都是相对路径引用（`assets/...`、`#锚点`），无需改动即可正常工作；
> 仅 `<head>` 里 `og:url` 与 JSON-LD 的地址仍是根域名占位，建议顺手替换成实际访问地址。

## ✏️ 把占位信息换成你自己的

在 `index.html` 里搜索 `TODO(占位)`，逐项替换（已完成的项已勾选）：

| 占位项 | 状态 | 位置 |
|---|---|---|
| 项目卡片（9 个真实仓库） | ✅ 已换成 @konglingllq 的真实项目 | `project-grid`（私有仓库未放链接，公开仓库可点击） |
| 联系邮箱 | ✅ 已设为 993716263@qq.com | 联系区 `data-email`、`mailto:` |
| GitHub 链接 | ✅ 已指向 @konglingllq | 全站（X / LinkedIn 已按要求移除） |
| 名字 / 简介 | ⬜ 待替换（当前为 Kong Ling 占位） | `<title>`、Hero、`<meta>`、JSON-LD |
| 头像 | ⬜ 待替换（当前为 SVG 占位图） | `assets/avatar.svg` |
| 经历时间线 | ⬜ 待替换（教育与职业一段为占位） | 4 条 `tl-item` |
| 坐标 | ⬜ 待替换 | Hero 资料卡、关于区 |

## 🛠 本地预览

任选其一：

```bash
# Python
python3 -m http.server 4173

# Node
npx serve .
```

然后打开 `http://127.0.0.1:4173`。直接双击 `index.html`（file:// 协议）也能基本运行。

## 📄 License

MIT —— 随意使用、修改与分发。
