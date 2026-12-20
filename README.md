# 知库导航 KnowLib（爬取与源码还原）

本项目爬取自 `https://knowlib.site/`，同时包含**可二次开发的 Next.js 源码工程**与**完整原始静态资源镜像**。

## 目录结构

- `src/` — 1:1 还原的可编辑 Next.js (App Router + React 19 + Tailwind CSS v4 + TypeScript) 源码
  - `src/app/layout.tsx` — 站点根布局、本地 Inter 字体、SEO 元数据与可选 GA4 配置
  - `src/app/page.tsx` — 首页入口与分类/资源统计
  - `src/app/globals.css` — 完整明暗主题 CSS 变量、极光动效、玻璃拟态与卡片样式
  - `src/components/` — `HomeClient.tsx`、`ThemeProvider.tsx`、`ThemeToggle.tsx`、`AuroraBackground.tsx`
  - `src/data/site-data.json` — 从原站提取的结构化数据（10 个一级分类 / 共 49 个分类 / 506 条夸克网盘资源链接）
  - `src/types/resource.ts` — TypeScript 数据类型定义
- `public/` — 静态资源（`svg-sprite.svg` 包含全部 336 个 SVG 图标、`favicon.ico`）
- `raw-crawl/` — 直接从 `https://knowlib.site/` 爬取的原始静态产物镜像（HTML、CSS、9 个 JS chunks、7 个 Inter woff2 字体、SVG Sprite、`favicon.ico`、`robots.txt`）

## 本地运行（Next.js 源码版）

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 即可预览。如需修改资源或分类，直接编辑 `src/data/site-data.json`。

如需开启 Google Analytics，可在 `.env.local` 中配置 `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`。

## Docker 运行

### 使用 Docker Compose（推荐）

```bash
docker compose up -d --build
```

服务默认监听 `3000` 端口（可通过 `PORT=8080 docker compose up -d --build` 自定义映射端口）。

### 使用 Docker CLI

```bash
docker build -t knowlib .
docker run -d --name knowlib -p 3000:3000 --restart unless-stopped knowlib
```

如需在构建镜像时启用 Google Analytics：

```bash
docker build --build-arg NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX -t knowlib .
```

## 直接预览原始静态镜像

```bash
python3 -m http.server 8080 --directory raw-crawl
```

打开 `http://localhost:8080` 即可离线访问爬取的原始站点。
