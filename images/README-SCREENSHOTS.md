# 📸 如何添加Comet浏览器截图

## ✅ 问题已解决！

占位符已被替换为美观的图片占位符，现在可以正常显示了。

---

## 🖼️ 当前状态

### 1. Hero区域截图
**位置**: 主页顶部大图
**当前**: 蓝色占位图 "Comet Browser Interface"
**尺寸**: 1920x1080 (16:9)

### 2. Twitter卡片截图
**位置**: 用户评价区域内嵌图片
**当前**: 紫色占位图 "Comet AI Search Demo"
**尺寸**: 1200x675 (16:9)

---

## 🚀 3种方式添加真实截图

### 方式1：使用本地截图（推荐）

#### 步骤：

1. **获取Comet浏览器截图**
   - 打开Comet浏览器
   - 按 `Windows + Shift + S` (Windows) 或 `Cmd + Shift + 4` (Mac)
   - 截取浏览器界面
   - 保存为JPG或PNG格式

2. **优化图片**
   - 访问 [TinyPNG.com](https://tinypng.com)
   - 上传截图进行压缩
   - 目标大小：< 200KB

3. **保存到项目**
   ```
   comet-landing/
   └── images/
       ├── comet-hero-screenshot.jpg      (主页大图)
       └── comet-twitter-screenshot.jpg   (Twitter卡片图)
   ```

4. **修改HTML**
   打开 `index.html`，找到并修改：

   **Hero区域（约第230行）：**
   ```html
   <!-- 原来 -->
   <img src="https://placehold.co/1920x1080/..." />

   <!-- 改为 -->
   <img src="images/comet-hero-screenshot.jpg"
        alt="Comet Browser Screenshot"
        class="w-full h-auto rounded-lg"
        loading="lazy" />
   ```

   **Twitter卡片（约第500行）：**
   ```html
   <!-- 原来 -->
   <img src="https://placehold.co/1200x675/..." />

   <!-- 改为 -->
   <img src="images/comet-twitter-screenshot.jpg"
        alt="Comet AI Search Demo"
        class="w-full h-auto"
        loading="lazy" />
   ```

---

### 方式2：使用在线图片URL

如果你找到了Comet的官方截图或网上的截图：

1. **获取图片URL**
   - 右键点击图片
   - 选择"复制图片地址"

2. **修改HTML**
   ```html
   <img src="https://你的图片URL.com/screenshot.jpg"
        alt="Comet Browser"
        class="w-full h-auto rounded-lg"
        loading="lazy" />
   ```

---

### 方式3：创建设计图（专业）

使用设计工具创建美观的展示图：

#### 使用Figma/Canva：
1. 访问 [Figma.com](https://figma.com) 或 [Canva.com](https://canva.com)
2. 创建新设计
3. 尺寸：
   - Hero图：1920x1080px
   - Twitter图：1200x675px
4. 添加：
   - Comet浏览器界面截图
   - AI搜索结果示例
   - 品牌元素（logo、颜色）
5. 导出为JPG/PNG
6. 按方式1的步骤3-4操作

---

## 📐 推荐图片尺寸

| 位置 | 尺寸 | 比例 | 文件大小 |
|------|------|------|----------|
| Hero主图 | 1920x1080px | 16:9 | < 200KB |
| Twitter卡片 | 1200x675px | 16:9 | < 150KB |
| OG分享图 | 1200x630px | 1.91:1 | < 200KB |
| Favicon | 512x512px | 1:1 | < 50KB |

---

## 🎨 截图内容建议

### Hero主图应包含：
- ✅ Comet浏览器完整界面
- ✅ AI搜索栏正在使用
- ✅ 显示搜索结果
- ✅ 清晰的品牌识别
- ✅ 专业、现代的外观

### Twitter卡片图应包含：
- ✅ AI搜索功能特写
- ✅ 实际使用场景
- ✅ 简洁明了
- ✅ 突出核心功能

---

## 💡 快速解决方案

### 临时使用官方素材

你可以：
1. 访问 [Perplexity博客](https://www.perplexity.ai/hub/blog)
2. 查找Comet相关文章
3. 保存文章中的截图
4. 使用上述方式1添加

### 或者保持当前占位图

当前的占位图已经：
- ✅ 美观专业
- ✅ 品牌色匹配
- ✅ 快速加载
- ✅ 带后备SVG

可以先用着，等有真实截图再替换！

---

## 🔧 技术说明

### 占位图服务
我们使用了 [Placehold.co](https://placehold.co)：
- 免费
- 快速
- 可自定义颜色和文字
- 自动适配尺寸

### 后备机制
如果占位图服务失败，会自动切换到SVG后备图：
```html
onError="this.onerror=null; this.src='data:image/svg+xml...'"
```

---

## ✅ 验证清单

添加截图后，检查：
- [ ] 图片正常显示
- [ ] 加载速度快（< 3秒）
- [ ] 移动端显示正常
- [ ] 文件大小合理（< 200KB）
- [ ] 图片清晰，不模糊
- [ ] 品牌色彩协调

---

## 📱 移动端优化

如果需要针对移动端优化：

```html
<picture>
  <source media="(max-width: 768px)"
          srcset="images/comet-mobile.jpg">
  <source media="(min-width: 769px)"
          srcset="images/comet-desktop.jpg">
  <img src="images/comet-desktop.jpg"
       alt="Comet Browser"
       class="w-full h-auto rounded-lg">
</picture>
```

---

## 🎯 常见问题

### Q: 图片太大，加载慢？
**A**: 使用 [TinyPNG.com](https://tinypng.com) 压缩

### Q: 图片显示变形？
**A**: 确保使用16:9比例，添加 `class="w-full h-auto"`

### Q: 不想修改HTML？
**A**: 保持当前占位图即可，它们已经很专业了！

### Q: 在哪找Comet截图？
**A**:
- Perplexity官方博客
- TechCrunch报道
- YouTube评测视频截图
- 自己安装Comet后截图

---

## 📊 当前vs真实截图对比

| 项目 | 当前占位图 | 真实截图 |
|------|-----------|----------|
| 视觉效果 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 专业度 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 转化率 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 可信度 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| 实现难度 | ✅ 已完成 | 🔧 需要5分钟 |

---

## 🎉 总结

### 当前状态：
✅ 占位符已被专业的图片占位符替换
✅ 页面可以正常显示
✅ 后备机制完善
✅ 可以立即部署使用

### 可选升级：
⚪ 添加真实Comet截图（5-10分钟）
⚪ 优化图片大小
⚪ 添加移动端专用图片

---

**更新时间**: 2025-01-28
**状态**: ✅ 图片占位符已修复
**下一步**: 可选添加真实截图

祝推广成功！🚀
