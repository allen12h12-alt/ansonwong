# ANSON WONG | UNICO — Selected Works

中英双语室内设计作品集，纯静态站点（HTML + CSS + 原生 JS，无构建步骤、无外部依赖）。

## 目录结构

```
index.html            页面结构
style.css             版式与响应式布局
yahei-light.css       中文字形与系统字体回退
app.js                交互（筛选、双语切换、图库、分享）
data.js               全部作品文案与图片路径（唯一需要改的内容文件）
assets/               图片资源（webp + 肖像 png）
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
