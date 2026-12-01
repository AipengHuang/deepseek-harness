---
description: "在侧栏和会话首页展示 Ada X 品牌。"
kind: "package-reference"
---

# @adax/dsh-client-ui-brand-ada-x

[English](README.md) | 中文

## 概述

Ada X 的 Web 和桌面工作区在侧栏和会话首页展示金色的 Ada X 图标。展开侧栏后，图标旁会显示 Ada X 名称。

## 目录

- [使用方法](#use-this-package)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)

<a id="use-this-package"></a>
## 使用方法

Web 应用组合中已包含这个插件。它在浏览器中填充 `sidebar.brand.mark`、`sidebar.brand.name` 和 `conversation.hero.brand.mark`，由外壳指定图标尺寸。完整图形保存在[标志文件](src/client/assets/ada-x-mark.svg)中。

<a id="model-experience"></a>
## 模型体验

插件只在浏览器中绘制图形。

#### KV Cache 影响

模型请求的内容保持一致。

<a id="known-limitations-and-deferred-work"></a>
## 已知限制与延期工作

- 浏览器安装图标和原生安装程序图标分别打包。

<a id="dev-note"></a>
### 开发备注

Web 应用组合负责注册此插件。桌面外壳使用同一个浏览器入口渲染。
