# University Page

一个面向高校展示页的静态网页项目，包含首页结构、交互脚本、样式文件和校园主题图片素材。

## 项目结构

```text
.
├── assets/       # 页面图片和 SVG 素材
├── index.html    # 页面入口
├── script.js     # 页面交互逻辑
├── styles.css    # 页面样式
└── README.md     # 项目说明
```

## 本地预览

直接用浏览器打开 `index.html` 即可预览页面。

也可以在项目目录启动一个简单的本地服务：

```powershell
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 版本管理

项目已配置 `.gitignore`，会排除系统缓存、编辑器配置、依赖目录、构建产物、日志文件和本地环境变量等不需要提交的文件。

## 主要文件

- `index.html`：页面主体结构。
- `styles.css`：布局、视觉样式和响应式适配。
- `script.js`：页面交互与动态效果。
- `assets/`：校园相关图片与矢量素材。
