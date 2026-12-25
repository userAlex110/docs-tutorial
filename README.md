# 网上办事大厅教程文档

[![Deploy to GitHub Pages](https://github.com/userAlex110/docs-tutorial/actions/workflows/pages.yml/badge.svg)](https://github.com/userAlex110/docs-tutorial/actions/workflows/pages.yml)
[![CI](https://github.com/userAlex110/docs-tutorial/actions/workflows/ci.yml/badge.svg)](https://github.com/userAlex110/docs-tutorial/actions/workflows/ci.yml)

面向成都大学网上办事大厅的操作教程站点。项目把填表服务从创建、配置、表单设计，到打印模板和表单显隐控制的完整链路，整理成可检索、可跟做的文档。

**在线阅读：** https://userAlex110.github.io/docs-tutorial

---

## 项目背景

网上办事大厅可以快速搭建审批类服务，但实际配置跨越多个界面：服务向导、表单设计器、流程设计器、打印模板管理和前端脚本。缺少一份按真实操作顺序编写的说明时，常见问题会反复出现，例如控件 ID 与打印字段对不上、模板上传后无法导出、审核角色看到了不该看的内容。

本仓库把这些经验沉淀为结构化教程，目标是让第一次接触系统的人也能独立完成一次完整配置。

## 文档内容

| 章节 | 说明 |
| :--- | :--- |
| [创建填表服务](./docs/000创建填表服务.md) | 三步向导：基本信息、表单设计、流程设计 |
| [服务配置](./docs/001服务配置.md) | 修改服务 / 表单 / 流程，以及上线、授权、删除 |
| [表单设计](./docs/002表单设计.md) | 标题、网格布局、单行文本、基础数据、上传、日期、数据表格 |
| [两种打印模板](./docs/003两种打印模板.md) | docx 与 PDF 方案对比和选型建议 |
| [docx 打印模板](./docs/打印模板/docx打印模板.md) | Word 样表转 XML，再替换为 `${ID}` 占位符 |
| [PDF 打印模板](./docs/打印模板/pdf打印模板.md) | HTML 编写规范、Freemarker 变量与示例模板 |
| [表单控制显隐](./docs/004表单控制显隐.md) | 用 `div` 包裹区域，并在 `onload` 中按角色显隐 |
| [常见问题](./docs/005常见问题.md) | ID、模板、显隐、上线相关排查清单 |

## 技术实现

- **站点生成：** Jekyll + [Just the Docs](https://just-the-docs.github.io/just-the-docs/)
- **托管发布：** GitHub Pages，`main` 分支推送后由 Actions 自动构建部署
- **质量检查：** Pull Request 与 `main` 推送都会执行 Jekyll 构建
- **内容组织：** Markdown Front Matter 控制导航层级；截图按主题放在 `docs/images/`
- **可下载资源：** PDF 示例模板 [`assets/resources/expert-approval.ftl`](./assets/resources/expert-approval.ftl)

这个项目同时覆盖了技术写作、信息架构和静态站点工程：先把业务流程拆成稳定章节，再用统一的 ID 约定、交叉链接和 FAQ 把前后步骤串起来。

## 本地开发

### 环境要求

- Ruby 3.2+
- Bundler

### 安装与预览

```bash
bundle install
bundle exec jekyll serve
```

启动后访问 http://localhost:4000/docs-tutorial/ 。站点路径、搜索和导航配置见 [_config.yml](./_config.yml)。

国内网络如果访问 RubyGems 较慢，可以只在本机改用镜像，不要把镜像地址写进仓库，否则 GitHub CI 可能无法安装依赖：

```bash
bundle config set --local mirror.https://rubygems.org https://gems.ruby-china.com
bundle install
```

## 项目结构

```text
.
├── _config.yml                 # 站点标题、搜索、导航与提示框
├── index.md                    # 首页与学习路径
├── docs/
│   ├── 000创建填表服务.md
│   ├── 001服务配置.md
│   ├── 002表单设计.md
│   ├── 003两种打印模板.md
│   ├── 004表单控制显隐.md
│   ├── 005常见问题.md
│   ├── js-control/             # 显隐脚本补充说明
│   ├── 打印模板/               # docx / PDF / 上传 / 使用
│   └── images/                 # 按主题归档的截图
├── assets/
│   ├── images/
│   └── resources/              # 可下载模板
└── .github/workflows/          # CI 与 Pages 部署
```

## 写作约定

- 正文使用 Markdown，页面标题、排序和父子关系写在 Front Matter 中
- 截图放在 `docs/images/对应主题/`，文件名能看出步骤顺序
- 控件名称、控件 ID、流程节点名称在全站保持一致
- 新增页面后，同步更新首页学习路径和本 README 的目录表
- 文本文件统一使用 LF 换行。规则写在 [`.gitattributes`](./.gitattributes) 和 [`.editorconfig`](./.editorconfig) 中，Windows、macOS、Linux 共用同一套约定

## 相关链接

- [网上办事大厅](https://ehall.cdu.edu.cn/tp_fp/view?m=fp#act=fp/formHome)
- [HTML 生成器](https://udify.app/chat/0KqdE7UhQceLvA2q)
- [问题反馈](https://github.com/userAlex110/docs-tutorial/issues)

## 许可证

本项目文档采用 [MIT License](./LICENSE) 开源。
