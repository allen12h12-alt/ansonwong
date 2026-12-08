# ANSON WONG | UNICO — Selected Works

中英双语室内设计作品集，纯静态站点（HTML + CSS + 原生 JS，无构建步骤、无外部依赖）。

## 目录结构

```
index.html            页面结构
style.css             样式
app.js                交互（筛选、双语切换、图库、分享）
data.js               全部作品文案与图片路径（唯一需要改的内容文件）
assets/               图片资源（webp + 肖像 png）
.nojekyll             关闭 GitHub Pages 的 Jekyll 处理
.github/workflows/    推送到 main 后自动部署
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

推送到 `main` 分支即自动部署，无需手动操作：

```powershell
git add -A
git commit -m "更新作品内容"
git push
```

约 1 分钟后生效。进度可在仓库的 Actions 页面查看。

## 说明

- 站点内不含联系电话、邮箱、微信等个人信息，访客通过分享者取得联系。
- 全部路径为相对路径，因此部署在 `https://<用户名>.github.io/<仓库名>/` 这类子路径下也能正常访问。