---
layout: post
title: "土豆幸存者：我做的 Roguelite 割草游戏"
date: 2027-01-02 00:20:00 +0800
categories: 项目
excerpt: "受《土豆兄弟》(Brotato) 启发的轻量 Roguelite 割草生存游戏，纯 HTML5 + Three.js 无依赖，支持网页/macOS/Windows。当前版本 v1.5。"
---

> 当前版本：**v1.5**（dcda00e）· [仓库地址](https://github.com/yiencode/potato-survivors)

我做了个小游戏——**土豆幸存者 (Potato Survivors)**，受《土豆兄弟》(Brotato) 启发的轻量 Roguelite 割草生存游戏。纯 HTML5 Canvas 实现，无运行时依赖，还能打包成 macOS / Windows 桌面应用。

## 玩法亮点

- **两种模式**：经典（5 波击杀 Boss 获胜）/ 无尽模式冲分数
- **4 个难度**：轻松 / 普通 / 困难 / 噩梦
- **16 名角色、12 种武器、35 种道具**：升级三选一强化，波间商店购物，重复武器可升级
- **8 种敌人**：杂兵、疾跑、坦克、远程、分裂体、自爆虫、狙击手，还有 Boss「土豆之王」
- **3D 渲染**（Three.js）：立体土豆与敌人、实时阴影与雾效；WebGL 不可用时自动回退 2D
- **8 张随机主题地图 + 动态地图**：昼夜循环、沙尘暴/落叶/雨等粒子天气
- **双人同屏 + 手柄**：支持 1-4 人，手柄按索引分配
- 程序化背景音乐 + 全套音效、本地排行榜、图鉴、存档续玩

## 试玩与下载

- **网页版**：打开仓库 `dist/game.html` 即可玩
- **macOS**：`dist/土豆幸存者.dmg`（已 ad-hoc 签名）
- **Windows**：`dist/土豆幸存者-Windows.zip`（依赖系统 WebView2）

也可以用本地服务器运行源码：

```sh
cd potato-survivors && python3 -m http.server 8080
# 浏览器访问 http://localhost:8080
```

## 版本历史

| 版本 | 日期 | 更新内容 |
| --- | --- | --- |
| v1.5 | 2027-01-02 | 3D 战斗表现强化 |
| v1.4 | 2027-01-02 | Brotato 风格角色选择界面 |
| v1.3 | 2027-01-02 | 3D 化（Three.js）+ 8 张主题地图 + 动态地图 |
| v1.2 | 2027-01-01 | 手柄按索引分配修复（不再串控全部土豆）+ 人数支持 1-4 人 |
| v1.1 | 2027-01-01 | 双人同屏 + 手柄、3 张地图、3 种新敌人 + 精英怪、新角色/武器/道具、新 Logo |
| v1.0 | 2027-01-01 | 完整功能初始版本 |

> 本文会随仓库更新自动同步最新版本。

欢迎来 [GitHub](https://github.com/yiencode/potato-survivors) 提 Issue 或 PR 🥔
