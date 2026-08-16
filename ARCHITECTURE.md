# 项目结构

```
solar-system/
├── index.html          # 构建产物：单文件可双击运行
├── three.min.js        # Three.js 本地库
├── build.js            # 构建脚本：src/ → index.html
├── package.json        # npm scripts（build / test / serve）
├── src/
│   ├── template.html   # HTML 模板（含 {{STYLE}} / {{SCRIPTS}} 占位符）
│   ├── style.css       # 全部样式
│   ├── config.js       # 行星数据配置（含贴图 dataURI）
│   └── main.js         # 场景、控制、特效、动画逻辑
├── test/
│   └── smoke.test.js   # 基础冒烟测试
├── textures/           # 贴图源文件（构建时会内嵌到 config.js）
├── OPTIMIZATION.md     # 优化建议
└── README.md
```

## 开发流程

1. 修改 `src/` 下的源码（不要直接改 `index.html`）。
2. 执行构建：
   ```bash
   npm run build
   ```
   或
   ```bash
   node build.js
   ```
3. 运行测试：
   ```bash
   npm test
   ```
4. 本地预览：
   ```bash
   npm run serve
   ```
   然后访问 http://127.0.0.1:8095

## 模块说明

| 文件 | 职责 |
|---|---|
| `src/template.html` | 页面骨架，构建时注入样式和脚本 |
| `src/style.css` | UI、HUD、按钮、移动端适配 |
| `src/config.js` | 行星数据、贴图、大小/距离/周期等可调参数 |
| `src/main.js` | 渲染器、场景、控制、特效、动画、Bloom |

## Git 提交规范

建议使用 Conventional Commits：

- `feat: 新功能`
- `fix: 修复问题`
- `perf: 性能优化`
- `docs: 文档`
- `refactor: 重构`
- `test: 测试`
- `chore: 构建/工具链`

示例：
```
feat: add click-to-focus
fix: fix loading stuck
perf: add LOD
docs: add architecture doc
```

## 注意事项

- `index.html` 是构建产物，提交前请先 `npm run build` 保持同步。
- 贴图源文件在 `textures/`，构建时由 `src/config.js` 以 dataURI 内嵌，保证双击可用。
