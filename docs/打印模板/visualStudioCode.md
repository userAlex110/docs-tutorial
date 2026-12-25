---
title: Visual Studio Code 与 XML 插件
parent: 两种打印模板
nav_order: 5
---

# Visual Studio Code 与 XML 插件
{: .no_toc }

制作 docx 打印模板时，Word 导出的 XML 通常很长，也不方便查找。建议使用 Visual Studio Code 搭配 XML Tools 插件完成格式化和替换。

## 目录
{: .no_toc .text-delta }

1. TOC
{:toc}

## 安装 VS Code 和插件

1. 打开 [Visual Studio Code 下载页](https://code.visualstudio.com/download)，安装对应系统的版本。
2. 启动 VS Code，点击左侧扩展图标。
3. 搜索 `XML Tools`，安装作者为 Josh Johnson 的插件。

![安装 XML Tools 插件](../images/打印模板/vscode插件/xml插件.png)

## 打开并格式化 XML

1. 用 VS Code 打开已经转换好的 XML 文件。
2. 按 `Ctrl + Shift + P`，macOS 使用 `Cmd + Shift + P`。
3. 输入并执行 `XML Tools: Format as XML`。

![格式化 XML](../images/打印模板/vscode插件/xml格式化.png)

格式化之后，标签会分层展开，查找控件 ID 会容易很多。

## 替换占位符

1. 按 `Ctrl + F` 打开查找，macOS 使用 `Cmd + F`。
2. 搜索表单控件 ID，例如 `XM`。
3. 将其替换为 `${XM}`。
4. 其余需要打印的 ID 按同样方式改成 `${ID}`。

![查找并替换控件 ID](../images/打印模板/vscode插件/标识符.png)

{: .warning }
替换前先确认搜到的是样表中的占位文本，不是 XML 标签名或样式值。全部替换完成后，再通读一遍，避免漏改。

## 另存为 ftl

1. 按 `Ctrl + Shift + S` 另存为，macOS 使用 `Cmd + Shift + S`。
2. 文件名改为 `模板名称.ftl`。
3. 确认编码为 UTF-8。
4. 保存后检查文件后缀，避免变成 `.ftl.txt`。

完成后继续 [上传打印模板](上传打印模板.md)。
