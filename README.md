# 3D 太阳系

一个纯前端、零构建的 Three.js 3D 太阳系演示：

- 太阳 + 八大行星
- 真实星球纹理（Solar System Scope / NASA Blue Marble 风格）
- 地球带真实云层 + 夜景灯光
- 土星环 + 环阴影
- 各行星周围分布卫星
- 小行星带、大气效果、Bloom 辉光
- 椭圆轨道、真实公转/自转、信息面板
- 纹理已内嵌到 HTML，双击即可打开

## 运行

直接双击 `index.html`，或启动本地服务器：

```bash
cd E:\code\solar-system
npm run serve
# 访问 http://127.0.0.1:8095
```

## 开发

```bash
npm run build   # 从 src/ 构建单文件 index.html
npm test        # 运行冒烟测试
npm run serve   # 本地预览
```

详细结构见 [ARCHITECTURE.md](./ARCHITECTURE.md)。

## 操作

| 操作 | 功能 |
|---|---|
| 左键点击 | 聚焦点击的星球/太阳 |
| 左键拖拽 / 触屏拖动 | 旋转视角 |
| 滚轮 | 拉近 / 拉远 |
| 0 | 聚焦太阳 |
| 1-8 | 聚焦水星/金星/地球/火星/木星/土星/天王星/海王星 |
| M | 切换演示 / 真实模式 |
| [ / ] | 调整时间倍率 |
| A | 大气效果开关 |
| O | 轨道线开关 |
| F | 全屏 |
| H | 帮助 |
| R | 重置当前聚焦视角 |
| Space | 暂停 / 继续 |
