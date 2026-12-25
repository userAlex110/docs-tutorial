---
title: docx 打印模板
parent: 两种打印模板
nav_order: 1
---

# docx 打印模板
{: .no_toc }

本章把业务方提供的 Word 样表做成可上传的 `.ftl` 模板。核心工作只有一件：让样表中的每个待填位置，都能对应到表单控件 ID，并写成 `${ID}`。

## 目录
{: .no_toc .text-delta }

1. TOC
{:toc}

## 准备工作

开始前请确认：

- 已创建填表服务，并且表单字段可以正常保存
- 已拿到业务方提供的打印样表，通常是 `.docx`
- 已记录表单中每个需要打印的控件 ID
- 已准备 XML 编辑工具。推荐 [Visual Studio Code 与 XML 插件](visualStudioCode.md)，没有安装 VS Code 时也可以使用 [在线 XML 格式化](https://www.jyshare.com/front-end/710/)

整体流程如下：

1. 在表单中确认控件 ID
2. 在 Word 样表对应位置写入同样的 ID
3. 将文件另存或重命名为 XML
4. 把 ID 替换为 `${ID}`
5. 将文件保存为 `.ftl`
6. [上传打印模板](上传打印模板.md)

## 对照表单 ID 和样表位置

客户提供的样表通常已经规定了版式。你要做的是：审批完成后，把在线表单中的数据填进这些空位。

![业务方提供的打印样表](../images/打印模板/0打印模板.png)

### 1. 查看在线表单中的控件 ID

打开表单设计器，点开对应控件属性。例如姓名控件的 ID 为 `XM`。

![查看姓名控件 ID](../images/打印模板/0对应id.png)

建议先做一张对照表，再改模板：

| 表单名称 | 控件 ID | 样表位置 |
| :--- | :--- | :--- |
| 姓名 | `XM` | 姓名右侧单元格 |
| 学号 | `XH` | 学号右侧单元格 |
| 申请日期 | `SQRQ` | 申请日期右侧单元格 |
| 情况说明 | `QKSM` | 情况说明单元格 |
| 审核员甲 | `SHYJ` | 审核员甲单元格 |
| 审核员乙 | `SHYY` | 审核员乙单元格 |

### 2. 在 Word 样表中写入对应 ID

先把 ID 写进样表空位，后续在 XML 中查找和替换会容易很多。

![在 Word 样表中填入控件 ID](../images/打印模板/0文档打印模板教程.png)

{: .warning }
- 表单 ID 和模板 ID 必须完全一致，包括大小写。
- 保存 Word 时，不要把光标停在某个 ID 上。Word 可能因此写入书签，导致后续字段替换失败。
- 一个 ID 尽量连续输入，不要在中间插入空格、换行或不同字体。Word 常会把看起来完整的 `XM` 拆成多个 XML 片段。

## 将 docx 转为 XML

后续需要直接编辑 Word 内部的 XML。可选两种做法：

1. 在 Word 或 WPS 中另存为 **Word XML 文档 (`*.xml`)**。
2. 复制一份 `.docx`，直接把后缀改成 `.xml`。

![将文件另存为 XML](../images/打印模板/1另存.png)

建议始终保留一份原始 `.docx`，避免改坏后无法回退。

## 编辑 XML 并替换占位符

用 VS Code 或在线工具打开 XML，先格式化，再查找之前写入的 ID。

如果使用在线 XML 格式化：

1. 打开网页并选择 XML 文件。

![选择 XML 文件](https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-1_1763990247229.png)

2. 格式化 XML，便于阅读。

![格式化 XML](https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-2_1763990249443.png)

3. 查找 `XM`，将其改为 `${XM}`。其余 ID 同样改成 `${ID}`。

![把 XM 替换为 ${XM}](https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-4_1763990253214.png)

4. 全部替换完成后复制内容，保存回 XML 文件。

![复制格式化后的内容](https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-5_1763990254913.png)

也可以用记事本打开 XML，粘贴后保存。

<div style="display:flex;gap:12px;align-items:flex-start;">
  <img src="https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-6_1763990256706.png" alt="用记事本打开 XML" style="width:49%;height:auto;">
  <img src="https://fastly.jsdelivr.net/gh/userAlex110/my-images@main/images/2025/11/24/step-7_1763990258867.png" alt="保存 XML 文件" style="width:49%;height:auto;">
</div>

{: .note }
如果搜索 `XM` 找不到，但 Word 里明明写了 `XM`，通常是这个词被拆到了多个 `<w:t>` 节点中。回到 Word，删掉后重新连续输入，再导出一次 XML。

替换时只改占位文本，不要改 XML 标签结构。误删标签后，模板可能无法上传或导出空白文件。

## 保存为 ftl 文件

1. 用记事本或 VS Code 打开已经替换完成的 XML。
2. 选择 **另存为**。
3. 文件名改为 `模板名称.ftl`。
4. 保存类型选择 **所有文件**。
5. 编码选择 **UTF-8**。

![将文件另存为 ftl](../images/打印模板/记事本另存.png)

如果保存后文件名变成 `模板名称.ftl.txt`，说明系统仍按文本文件保存。请重新另存，并确认后缀确实是 `.ftl`。

## 下一步

模板文件准备好后，继续 [上传打印模板](上传打印模板.md)，把 `.ftl` 绑定到当前服务。
