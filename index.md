---
title: 首页
layout: home
nav_order: 0
---

# 网上办事大厅教程
{: .no_toc }

面向师生、业务管理员和开发协助人员的操作手册。本教程把网上办事大厅里最常用的配置流程拆成可跟做的步骤，并配上界面截图、字段约定和常见问题。

[打开网上办事大厅](https://ehall.cdu.edu.cn/tp_fp/view?m=fp#act=fp/formHome){: .btn .btn-blue .mr-2 }
[从创建服务开始](docs/000创建填表服务.md){: .btn .btn-outline }

## 你能在这里完成什么

- 新建一个填表服务，并完成基础配置、上线与授权
- 用标题、网格布局、单行文本、上传文件、日期、数据表格设计表单
- 制作 docx / PDF 打印模板，把在线表单数据导出为正式文件
- 用 JavaScript 按审批角色控制表单区域的显示与隐藏

## 推荐学习路径

按下面顺序阅读，可以少走回头路。后一章默认你已经完成前一章。

| 顺序 | 章节 | 你会学会 |
| :--- | :--- | :--- |
| 1 | [创建填表服务](docs/000创建填表服务.md) | 从零新建服务，走完基本信息、表单设计、流程设计三步 |
| 2 | [服务配置](docs/001服务配置.md) | 修改服务、表单、流程，以及上线、授权、删除 |
| 3 | [表单设计](docs/002表单设计.md) | 用基本控件搭出一张可填写、可绑定基础数据的表单 |
| 4 | [两种打印模板](docs/003两种打印模板.md) | 选择 docx 或 PDF 方案，完成模板制作、上传和导出 |
| 5 | [表单控制显隐](docs/004表单控制显隐.md) | 按审批角色显示对应审核区域 |
| 6 | [常见问题](docs/005常见问题.md) | 排查 ID 不一致、模板替换失败、显隐不生效等问题 |

## 适用对象

- **第一次配置服务的老师或同学**：按截图逐步完成创建、设计和发布
- **业务管理员**：维护已有服务、打印模板和审批流程
- **协助开发的同学**：编写 PDF 模板、Freemarker 变量和表单显隐脚本

## 开始之前

1. 使用有服务配置权限的账号登录[网上办事大厅](https://ehall.cdu.edu.cn/tp_fp/view?m=fp#act=fp/formHome)。
2. 准备好业务方提供的纸质或 Word 样表，后续打印模板会用到。
3. 给每个表单控件设置稳定的 **ID**。名称给人看，ID 给系统和打印模板用。
4. 先在测试状态把流程跑通，再上线给正式用户。

{: .important }
> 表单控件的 ID 一旦用于打印模板或显隐脚本，就不要随意改名。后续章节会反复用到 `XM`、`XH`、`SHYJ`、`SHYY` 这类 ID。

## 制作 HTML 模板

如果需要为 PDF 打印模板编写 HTML，可以使用下面的助手，或直接阅读 [PDF 打印模板](docs/打印模板/pdf打印模板.md) 中的编写规范。

[打开 HTML 生成器](https://udify.app/chat/0KqdE7UhQceLvA2q)

<iframe
 src="https://udify.app/chatbot/0KqdE7UhQceLvA2q"
 style="width: 100%; height: 100%; min-height: 700px"
 frameborder="0"
 allow="microphone">
</iframe>

## 反馈

发现步骤过时、截图不符或表述不清，欢迎提交 [GitHub Issue](https://github.com/userAlex110/docs-tutorial/issues) 或 Pull Request。
