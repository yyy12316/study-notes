# YYY 的安全手记 · 网络攻防与渗透测试

[打开网站](https://yyy12316.github.io/study-notes/) · [在线写笔记](https://github.com/yyy12316/study-notes/new/main/security/notes) · [上传笔记](https://github.com/yyy12316/study-notes/upload/main/security/notes) · [上传资源](https://github.com/yyy12316/study-notes/upload/main/security/resources)

## 两条学习路线

[攻防基础 · 6 课](https://yyy12316.github.io/study-notes/#route) · [CTF 入门 · 8 周](https://yyy12316.github.io/study-notes/#ctf) · [完整讲义](security/notes/ctf-roadmap.md) · [资源库](https://yyy12316.github.io/study-notes/#resources)

六篇攻防笔记以虚构的海岛图书馆为例，涵盖授权、HTTP、权限评审、日志、会话和复测。CTF 路线按周整理学习目标与示例推演，支持分周阅读和下载。

只在明确授权的范围内开展评估。不要上传真实的审计记录、令牌、未公开的漏洞或包含敏感信息的报告。

## 发布内容

1. 登录有写入权限的 GitHub 账号，在网站右上角点「上传」。
2. 写新笔记时用 `.md` 后缀命名。已有的 `.md`、`.markdown` 或 UTF-8 编码的 `.txt` 文件可以直接上传到 `security/notes/`。PDF、压缩包、模板等下载文件放在 `security/resources/`。
3. 在 GitHub 点 **Commit changes**，提交到 `main`。若通过分支提交，需要把它合并到 `main`。
4. 在 [Actions](https://github.com/yyy12316/study-notes/actions) 查看发布进度。绿色对勾出现后刷新网页，目录会自动更新。

仓库和网站都公开。请只上传可以公开分享的内容。删除文件不会清除版本历史，文件内不要放密码、令牌或个人隐私。

## 笔记格式

可以直接从一级标题开始，标题缺省时使用文件名。日期默认取文件最近一次提交的北京时间；标签默认取子目录名，直接放在 `security/notes/` 下时默认为「安全随笔」。如需指定日期和标签，请在笔记开头写入下面的可选内容。

```markdown
---
tag: Web 安全
date: 2026-12-19
---
# 如何评审借阅单访问权限

## 哪些用户有权访问这条记录？

这里写下自己的解释。
```

笔记中的相对链接从当前笔记所在目录开始解析。把插图放到笔记旁边，例如用 `![示意图](diagram.png)` 引用。支持 PNG、JPG、GIF、WebP 和 AVIF。原始 HTML 以文本形式显示。资源文件的标题取自文件名，便于直接搜索和下载。

旧版的根目录 notes/ 和 resources/ 仅保留作历史示例，不会出现在新站的列表中。新增内容请使用上方的上传入口。

## 本地预览与维护

仓库自带初始示例的 `catalog.js`，可直接打开 `index.html` 预览。在线版本每次发布都会重建目录，本地新增文件或拉取更新后，在仓库根目录用 Node.js 22 执行：

```sh
node build.mjs
```

使用 `node build.mjs --publish` 在干净的工作目录中生成 `_site/`。发布配置位于 `.github/workflows/pages.yml`，Pages 的 Source 选择 GitHub Actions。发布任务只在 `main` 有新提交或手动触发时运行。

首页文案在 `index.html`，「关于我」在 `assets/app.js`，配色在 `assets/style.css`。示例笔记和资源均可替换。若复制此项目，记得同步修改仓库地址和署名。

分周阅读直接使用 `security/notes/ctf-roadmap.md`。请保留八个「第 N 周 · 主题」二级标题。

Markdown 解析使用随站提供的 [markdown-it](https://github.com/markdown-it/markdown-it) 15.1.1，许可见 [MIT License](assets/markdown-it-LICENSE.txt)。
