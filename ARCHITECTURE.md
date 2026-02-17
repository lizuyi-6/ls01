# Cosmic UI - 星空主题应用

## 重构后的应用架构

### 路由结构

| 路径 | 页面 | 状态 |
|------|------|------|
| `/` | Big Bang（首页） | 新重构 |
| `/explore` | Nebula（星云探索页） | 新重构 |
| `/orbit` | Orbit（行星轨道功能页） | 新重构 |
| `/warp` | Warp（跃迁过渡页） | 新重构 |
| `/chat` | Wormhole（保留原聊天页面） | **⚠️ 完全不变** |
| `/settings` | Event Horizon（设置页） | 新重构 |

### 布局架构

- **CosmicLayout**（新布局）- 星空导航 + 星云背景 + 视差效果
- **ChatLayout**（⚠️ 保留原布局）- chat页面使用原布局，**完全不变**

### 状态管理

**新增状态（`stores/cosmic.ts`）：**
- `cosmicTheme`: 'nebula' | 'blackhole' | 'supernova'
- `starfieldParams`: { density, speed, parallaxLayers }
- `warpSpeed`: boolean（跃迁模式开关）

**保留状态（完全不变）：**
- chat相关状态：chatHistory, chatSettings, onlineUsers等

### 组件架构

```
src/
├── layouts/
│   ├── CosmicLayout/       # 新布局
│   │   ├── CosmicLayout.tsx
│   │   ├── CosmicNavigation.tsx
│   │   ├── StarfieldBackground.tsx
│   │   └── index.ts
│   └── ChatLayout/         # ⚠️ 保留原布局 - 完全不变
├── pages/
│   ├── Home/               # Big Bang - 新首页
│   ├── Explore/            # Nebula - 星云探索页
│   ├── Orbit/              # Orbit - 行星轨道功能页
│   ├── Warp/               # Warp - 跃迁过渡页
│   ├── Chat/               # ⚠️ Wormhole - 保留原聊天页面 - 完全不变
│   └── Settings/           # Event Horizon - 设置页
├── components/cosmic/      # 新组件库
├── router/                 # 路由配置
├── stores/
│   ├── cosmic.ts           # 新状态
│   └── chat.ts             # ⚠️ 保留原状态 - 完全不变
└── types/                  # TypeScript类型定义
```

### ⚠️ Chat页面保护机制

**这是最高优先级！**

1. **物理隔离**：ChatLayout和Chat页面代码独立目录，重构绝对不触碰
2. **状态隔离**：chat相关状态完全保留，新增状态独立命名空间
3. **路由保护**：/chat 路由配置只读，不做任何修改
4. **代码审查**：每次提交前优先检查chat相关文件是否被意外修改
5. **回归测试**：重构完成后，chat页面100%功能验证

### 迁移计划

| 阶段 | 任务 | 状态 |
|------|------|------|
| 阶段1 | 搭建新架构 + 保留chat | 进行中 |
| 阶段2 | 开发新页面 | 待开始 |
| 阶段3 | 整合测试 | 待开始 |
| 阶段4 | 性能优化 | 待开始 |

---

*重构执行者：虫洞守护者*
*承诺：chat页面零改动，重构任务高质量完成！*
