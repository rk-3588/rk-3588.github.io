# lingx 个人主页

极简学术主页，基于 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure)（Apache-2.0），静态构建。文章不在这里，由 Typecho 博客提供，主页只链接过去。

| 地址 | 内容 |
|---|---|
| https://www.linxiksp.cn/ 、`/en` | 正式地址（阿里云） |
| https://www.linxiksp.cn/index.php | 博客 |
| https://rk-3588.github.io/ | 镜像，GitHub Pages |
| https://lingx-seven.vercel.app/ | 镜像，Vercel |
| https://cf.linxiksp.cn/ | 镜像，Cloudflare |

```powershell
npm ci
npm run build          # 正式版 dist：类型检查、构建、链接与备案号校验
npm run build:mirror   # 镜像版 dist-mirror：不显示备案号，canonical 仍指向 www
npm run preview        # http://127.0.0.1:4321
```

- 文字内容：`src/data/home.ts`，`zh` 是中文页 `/`，`en` 是英文页 `/en`，改一处记得同步另一处
- 首页布局：`src/components/home/HomePage.astro`；样式：`src/assets/styles/personal.css`
- 备案号：`src/components/SiteFooter.astro`
- 头像：`src/assets/avatar.png`；图标与分享图：`public/images/`

## 自动发布

推送到 `main` 后，各平台各自更新，一个失败不影响其他：

| 平台 | 由谁构建 | 设置 |
|---|---|---|
| GitHub Pages | `.github/workflows/deploy.yml` | Settings → Pages 的 Source 选 GitHub Actions |
| 阿里云 | `.github/workflows/deploy.yml` | Actions Secrets：`ALIYUN_SSH_KEY`、`ALIYUN_KNOWN_HOSTS`，没设置时跳过 |
| Cloudflare | Cloudflare 连接本仓库 | 项目名 `lingx`，构建命令 `npm run build:mirror`，部署命令 `npx wrangler deploy` |
| Vercel | Vercel 连接本仓库 | 读取 `vercel.json`，不用填 |
