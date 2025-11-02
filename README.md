# Comet Browser Landing Page - Netlify 部署版本

这是一个干净的部署文件夹，专门用于 Netlify 部署。

## 📦 包含的文件

- ✅ index.html - 主页面
- ✅ css/ - 样式文件
- ✅ js/ - JavaScript 文件 (包含 i18n.js)
- ✅ images/ - 图片文件夹
- ✅ robots.txt - SEO 爬虫配置
- ✅ sitemap.xml - 网站地图
- ✅ .htaccess - 服务器配置
- ✅ netlify.toml - Netlify 配置

## 🚀 部署步骤

### 方式1: 拖放部署（推荐）

1. 访问 https://app.netlify.com/drop
2. 将整个 `comet-deploy` 文件夹拖放到页面
3. 等待部署完成
4. 获得免费的 .netlify.app 域名

### 方式2: Git 部署

1. 在 GitHub 创建新仓库
2. 上传这个文件夹的内容
3. 在 Netlify 连接 GitHub 仓库
4. 自动部署

## ✅ 已修复的问题

- ❌ 删除了导致错误的 `nul` 文件
- ❌ 移除了 .bat 和不必要的文档
- ✅ 只包含 Web 部署必需文件
- ✅ 添加了 Netlify 优化配置

## 🌐 部署后

部署成功后，您会获得一个类似这样的URL:
`https://your-site-name.netlify.app`

您可以在 Netlify 控制台设置自定义域名。
