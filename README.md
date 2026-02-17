# Cosmic UI - 星空主题应用 🌌

> 打造沉浸式宇宙体验的现代化UI应用

---

## 📋 项目概述

Cosmic UI 是一个基于 React + TypeScript + Vite 构建的现代化星空主题应用，采用天体命名体系，为用户提供沉浸式的宇宙探索体验。

### 核心特性

- ✨ **星空主题视觉系统** - 深空背景、星云效果、行星元素
- 🪐 **天体命名路由** - Big Bang、Nebula、Orbit、Wormhole、Event Horizon
- 🚀 **高性能动画** - Canvas/WebGL粒子效果、Warp跃迁过渡
- 🛡️ **Chat页面保护** - 完整保留原有聊天功能
- 📱 **响应式设计** - 适配各种设备尺寸

---

## 🌟 天体命名体系

| 路由 | 天体名称 | 描述 | 主题 |
|------|----------|------|------|
| `/` | **Big Bang** | 宇宙起源 - 首页 | 星空主题 ✨ |
| `/explore` | **Nebula** | 星云探索 | 星空主题 ✨ |
| `/orbit` | **Orbit** | 行星轨道功能页 | 星空主题 ✨ |
| `/warp` | **Warp** | 跃迁空间过渡页 | 星空主题 ✨ |
| `/chat` | **Wormhole** | 虫洞通讯（保留） | 原样式 📝 |
| `/settings` | **Event Horizon** | 事件视界设置 | 星空主题 ✨ |

---

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

服务器将在以下地址启动：
- **WSL内部**: http://localhost:5173
- **Windows宿主机**: http://172.20.254.110:5173 (或 http://localhost:5173)

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

---

## 📦 项目结构

```
cosmic-ui/
├── src/
│   ├── components/          # UI组件库（9个组件）
│   │   ├── base/           # 基础组件
│   │   │   ├── StarField/          # 动态星空背景
│   │   │   ├── PlanetCard/         # 带环行星卡片
│   │   │   ├── BlackHoleLoader/    # 黑洞加载动画
│   │   │   ├── StarButton/         # 星光粒子按钮
│   │   │   └── NebulaInput/        # 星云光晕输入框
│   │   └── composite/      # 复合组件
│   │       ├── CosmicLayout/       # 视差滚动布局
│   │       ├── StarMapNavigation/  # 星座连线导航
│   │       ├── OrbitMenu/          # 行星轨道菜单
│   │       └── WarpTransition/     # 跃迁页面过渡
│   ├── layouts/            # 布局组件
│   │   ├── CosmicLayout/   # 星空主题布局
│   │   └── ChatLayout/     # 保留布局（Chat专用）
│   ├── pages/              # 页面组件
│   │   ├── Home/           # Big Bang 首页
│   │   ├── Explore/        # Nebula 探索页
│   │   ├── Orbit/          # Orbit 轨道页
│   │   ├── Warp/           # Warp 跃迁页
│   │   ├── Chat/           # Wormhole 聊天页（保留）
│   │   └── Settings/       # Event Horizon 设置页
│   ├── router/             # 路由配置
│   ├── stores/             # 状态管理
│   ├── styles/             # 全局样式
│   ├── types/              # TypeScript类型
│   ├── utils/              # 工具函数
│   ├── App.tsx             # 应用入口
│   └── main.tsx            # 主入口
├── public/                 # 静态资源
├── index.html              # HTML模板
├── package.json            # 项目配置
├── vite.config.ts          # Vite配置
├── tsconfig.json           # TypeScript配置
├── ARCHITECTURE.md         # 架构文档
├── TEST_REPORT.md          # 测试报告
└── README.md               # 本文档
```

---

## 🛠️ 技术栈

### 核心框架
- **React 18.3** - UI框架
- **TypeScript 5.3** - 类型安全
- **Vite 5.4** - 构建工具
- **React Router 6.30** - 路由管理

### 状态管理
- **Zustand 4.5** - 轻量级状态管理

### 样式与动画
- **CSS3** - 原生CSS动画
- **Canvas API** - 粒子效果渲染
- **Web Animations API** - 高性能动画

---

## 📚 可用脚本

| 命令 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器（端口：5173） |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | 运行代码检查 |
| `npm run type-check` | TypeScript类型检查 |

---

## 🌐 访问地址

### 本地开发（WSL内）

```bash
http://localhost:5173
```

### Windows宿主机访问

```bash
# 方式1 - 通过localhost（WSL2自动转发）
http://localhost:5173

# 方式2 - 通过WSL IP地址
http://172.20.254.110:5173
```

**注意**：如果端口被占用，Vite会自动选择下一个可用端口（如5174、5175等）。

---

## 🎨 设计系统

### 色彩系统

- **深空黑** `#0A0A0F` - 背景基底
- **脉冲蓝** `#00D4FF` - 激活状态
- **等离子紫** `#B829DD` - 星云效果
- **星光金** `#FCD34D` - 核心功能

### 组件库

9个完整实现的UI组件：
1. StarField - 动态星空背景
2. PlanetCard - 带环行星卡片
3. BlackHoleLoader - 黑洞加载动画
4. StarButton - 星光粒子按钮
5. NebulaInput - 星云光晕输入框
6. CosmicLayout - 视差滚动布局
7. StarMapNavigation - 星座连线导航
8. OrbitMenu - 行星轨道菜单
9. WarpTransition - 跃迁页面过渡

---

## 👥 项目团队

| 角色 | 代号 | 负责内容 |
|------|------|----------|
| UI设计师 | 星云设计师 | 设计星空主题视觉系统 |
| 协议架构师 | 虫洞工程师 | 制定通信协议规范 |
| 创意总监 | 星际领航员 | 把控整体创意方向 |
| 前端架构师 | 黑洞工程师 | 开发星空主题UI组件库 |
| 技术负责人 | 虫洞守护者 | 重构应用架构 |
| 测试工程师 | 量子测试员 | 整合测试与性能优化 |

---

## 📄 文档

- [架构文档](./ARCHITECTURE.md) - 应用架构详细说明
- [测试报告](./TEST_REPORT.md) - 完整测试报告
- [设计规范](../space-theme/design/) - 视觉设计系统
- [协议规范](../protocol-specs/) - 通信协议文档
- [创意文档](../creative-docs/) - 创意方向与规范

---

## 🔒 Chat页面保护机制

Chat页面（`/chat`）采用以下保护措施，确保完全保留原有功能：

- ✅ **物理隔离** - 独立的目录和组件
- ✅ **状态隔离** - 独立的状态管理（`chat.ts`）
- ✅ **路由保护** - 使用专用的 `ChatLayout`
- ✅ **代码标记** - 所有文件带有 `PRESERVED_MARKER`

---

## 🚢 版本历史

### v2.0.0 (2025-02-17)

**虫洞守护者架构重构版本**

**新增功能：**
- ✨ 完整的星空主题视觉系统
- 🌌 天体命名路由体系（6个页面）
- 🎨 9个星空主题UI组件
- 🛡️ Chat页面完整保留
- 📊 完整的架构与测试文档

**技术升级：**
- 升级到 React 18.3
- 升级到 Vite 5.4
- 升级到 TypeScript 5.3
- 引入 Zustand 状态管理

---

## 📝 许可证

MIT License - 详见 [LICENSE](./LICENSE) 文件

---

## 🌟 Star History

如果这个项目对你有帮助，请给它一个 Star！

---

**Cosmic UI** - 探索无限宇宙，发现星空之美 🚀✨
