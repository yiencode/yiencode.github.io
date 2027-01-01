# yiencode.github.io

我的个人博客，基于 Jekyll + GitHub Pages。

在线访问：<https://yiencode.github.io>

## 写一篇文章

在 `_posts/` 目录新建文件，文件名格式：`YYYY-MM-DD-标题.md`，例如：

```
_posts/2027-01-15-my-new-post.md
```

文件开头需要 front matter：

```yaml
---
layout: post
title: "文章标题"
date: 2027-01-15 10:00:00 +0800
categories: 编程
excerpt: "一句话摘要，显示在首页列表里。"
---

正文用 Markdown 写……
```

提交并推送后，GitHub Pages 会自动构建，约 1 分钟后上线。

## 本地预览（可选）

```bash
gem install jekyll bundler   # 只需一次
bundle exec jekyll serve     # 需要 Gemfile，或直接用 jekyll serve
# 打开 http://127.0.0.1:4000
```

## 修改站点信息

编辑 `_config.yml`：标题、描述、作者、导航等。
