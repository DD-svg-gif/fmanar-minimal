# FMANAR — Italian Minimal rebuild

独立新版：保留原站页面布局，增加 137 款意式极简产品及 526 张相册图片的映射。在分类下方点击 **BESPOKE MINIMALIST** 可浏览全部新增产品；其下设 Living Room、Dining Room、Bedroom、Office Room、Lounge Chairs、Other 六个子分类，分别展示对应的新产品。手机端同步提供子分类入口。

**上线前必须上传新增图片到阿里云，并配置 `VITE_MINIMAL_OSS_BASE_URL`。** 详见 [新版交付说明](docs/新版交付说明.md)。

新仓库首次提交后的 `Assemble independent FMANAR site` 工作流会从原站固定提交复制未改动的源码和公共素材，运行类型检查与生产构建，再将完整项目提交到本仓库。它只写入这个新仓库，不修改原站或域名。工作流成功后可导入新的 Vercel 项目。

```sh
npm ci
npm run dev
npm run build
```

以下为原项目开发说明，保留供参考。

# Website Builder

https://www.sassuolo.cn/帮我做一个和这个一样的网站

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://fmanar.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/73693f35-7b84-4220-bc36-62c5cb3d517e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

