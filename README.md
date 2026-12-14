# ANSON WONG | UNICO — Selected Works

中英双语室内设计作品集，纯静态站点（HTML + CSS + 原生 JS，无构建步骤、无外部依赖）。

## 目录结构

```
index.html            页面结构
style.css             版式与响应式布局
yahei-light.css       中文字形与系统字体回退
app.js                交互（筛选、双语切换、图库、分享）
data.js               空间项目文案与图片路径
assets/               图片资源（webp + 肖像 png）
objects.html          家具与器皿的中英文介绍、类别与照片顺序
objects/              展示页图片、样式与脚本
.nojekyll             关闭 GitHub Pages 的 Jekyll 处理
```

## 本地预览

直接双击 `index.html` 即可查看。若要用服务器模式预览：

```powershell
npx serve .
```

## 更新内容

改 `data.js`：每个项目包含 `titleZh` / `titleEn` / `descriptionZh` / `descriptionEn` / `cover` / `images`。
替换图片时把新图放进 `assets/`，并让路径与 `data.js` 中的写法保持一致（相对路径，区分大小写）。

## 发布流程

GitHub Pages 从 `main` 分支根目录自动发布[作品集](https://allen12h12-alt.github.io/ansonwong/)。提交前检查文件清单，仅加入要公开的网页文件和图片。

```powershell
git add -- index.html style.css yahei-light.css app.js data.js
git diff --cached --stat
git commit -m "更新作品内容"
git push
```

新增图片时，单独将对应文件加入提交。可在[部署记录](https://github.com/allen12h12-alt/ansonwong/actions)查看进度，完成后刷新页面并检查图片及跳转。

## 说明

- 站点内不含联系电话、邮箱、微信等个人信息，访客通过分享者取得联系。
- 网页资源使用相对路径，分享预览图片使用已发布的绝对地址。
- 商城按钮跳转到单独托管的商城。商品、登录、购物车和交易功能均由商城提供，不要将后台配置或凭据放入此仓库。

## 发布前核对

首页首图和人物照在 HTML 中直接引用。更换文件名时请同步修改 index.html 里的 hero-image、portrait 和 data.js 里的 hero、portrait，以免浏览器先下载旧图。
只提交公开作品、文案与样式。保留 .nojekyll，不要把独立商城部署包解压到本仓库。原商城入口是 index.html 中的 shop-button 外链。
发布来源为 main 分支根目录。推送后进入 Actions 查看 Pages 任务是否成功。验证首页的中英文切换、项目图集、人物照和商城外链。商城代码与定价由独立网站维护。

## 家具与器皿

[展示页](https://allen12h12-alt.github.io/ansonwong/objects.html)随作品集发布。编辑 objects.html 中对应的 article 卡片可更新中英文介绍。照片放在 objects/images/ 中，按展示顺序填写 data-photos 文件名，并同步首张图片的链接与封面。沿用唯一的 data-key 可保留单件作品分享链接。新增作品时同步更新页面总数与简介。

提交 objects.html 和新增图片到 main 后，GitHub Pages 自动更新。此页独立展示图片及介绍，不从商城同步内容。
