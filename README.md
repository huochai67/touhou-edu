# 幻想乡大学

为 [touhou.edu.kg](https://touhou.edu.kg) 制作的东方 Project 非官方同人门户。学校、新闻、课程和学籍体验均为虚构。原作为 ZUN / 上海アリス幻樂団。

这是 Astro 6 静态站点。站内搜索在本地执行，纪念学生证和选课保存在当前浏览器的 localStorage 中。站点无需数据库或 API 密钥。换浏览器或清除站点数据后，本机记录不会同步。

## 在本机运行

使用 Node.js 24，在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

开发地址通常为 [http://localhost:4321/](http://localhost:4321/)。生产检查和预览可依次执行以下命令。

```sh
npm run check
npm run build
npm run preview
```

构建产物位于 `dist/`。使用 HTTP 服务从域名根路径提供这些文件。直接双击 HTML 文件无法正确加载根路径下的资源。

## 部署到 Cloudflare Pages

1. 在 Cloudflare 控制台进入 Workers & Pages，创建 Pages 项目，选择直接上传。上传 `dist/` 文件夹或其内容打成的 ZIP。打开压缩包第一层应能看到 `index.html`。
2. 在生成的 `pages.dev` 地址验证首页、新闻详情和手机端菜单。
3. 在该 Pages 项目的「自定义域」中添加 `touhou.edu.kg`，检查控制台给出的 DNS 变更并按提示完成绑定。域名和证书显示正常后，用 HTTPS 检查站点。
4. 后续更新时重新构建，再向同一项目上传新的构建产物。

若使用 Git 集成，创建项目时选择连接仓库，构建命令设为 `npm run build`，输出目录为 `dist`，Node.js 版本设为 24。Cloudflare 提供[直接上传文档](https://developers.cloudflare.com/pages/get-started/direct-upload/)和[域名绑定文档](https://developers.cloudflare.com/pages/configuration/custom-domains/)。

## 维护内容

| 文件 | 用途 |
| --- | --- |
| `src/data/bulletins.ts` | 新闻和通知。按日期倒序排列，首页取前两条新闻和前四条通知。每篇文章需要独立的 slug。 |
| `src/data/school.ts` | 导航、学院、课程、校园地点和社团。课程及学院 ID 用于关联本机记录。 |
| `src/data/calendar.ts` | 校历和下载的 ICS 文件。起止日期都包含在活动内。 |
| `src/data/books.ts` | 图书馆书目和阅读导引。 |
| `src/pages/` | 各栏目正文、文章模板、站点地图与 404 页面。 |
| `src/components/Hero.astro` | 幻灯片、触屏和键盘控制。桌面版与手机版使用不同裁切。 |
| `src/styles/global.css` | 颜色、字体、布局与响应式断点。 |
| `public/images/` | 页面使用的本地 WebP 图像。 |
| `astro.config.mjs` | 站点域名。更换时也应检查 robots.txt、页脚、校历和学生证上的域名。 |

校历、课程学期和新闻目前围绕 2026—2027 学年编写。更新学年时请一并检查教学、门户、图书馆等页面中的日期。标题字体仅包含当前使用的字形，新增文字会使用系统的中文字体补齐。

## 素材和使用范围

角色立绘的授权范围限非商业二创，请保留署名及同人说明。背景及人物原图不能作为素材再次分发。站点使用了经过裁切、调色、重绘或合成的页面配图，作者及具体出处见 [ASSETS.md](ASSETS.md) 和站内「关于本站」。
