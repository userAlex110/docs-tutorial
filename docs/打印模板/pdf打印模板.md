---
title: PDF 打印模板
parent: 两种打印模板
nav_order: 2
---

# PDF 打印模板
{: .no_toc }

PDF 打印模板本质上是一份带 Freemarker 变量的 HTML。系统读取 `.ftl` 后渲染页面，再输出 PDF。本章给出编写规范、常用样式和变量写法。

## 目录
{: .no_toc .text-delta }

1. TOC
{:toc}

## 核心流程

1. **编写 HTML**：先做出静态页面，把标题、表格和签字栏排好。
2. **插入变量**：把需要动态填充的位置改成 `${变量名}` 或 Freemarker 标签。
3. **保存为 ftl**：将 `.html` 另存为 `.ftl`，编码使用 UTF-8，然后上传。

可先下载示例模板对照阅读：[境外专家短期来访审批表.ftl]({{ '/assets/resources/expert-approval.ftl' | relative_url }})。

## HTML 编写规范

PDF 渲染环境和普通浏览器不同。下面这些规则不遵守时，常见结果是中文乱码、样式丢失或图片不显示。

### 样式必须内联

系统只接收一个 `.ftl` 文件，不能再引用外部 CSS。

- 把样式写在 `<head>` 的 `<style>` 中
- 或直接写在元素的 `style` 属性中

### 必须指定中文字体

渲染引擎默认不保证中文可用。所有可能出现中文的元素都要指定字体。CSS 中不要写“宋体”这类中文名称，改用英文 family 名。

| 字体 | CSS `font-family` |
| :--- | :--- |
| 宋体 | `SimSun` |
| 新宋体 | `NSimSun`（推荐） |
| 黑体 | `SimHei` |
| 仿宋 | `FangSong` |
| 楷体 | `KaiTi` |

建议直接在 `body` 上设置全局字体：

```css
body { font-family: SimHei; }
```

### 印刷尺寸使用 pt

- `px` 是屏幕单位
- `pt` 是印刷单位，`1pt = 1/72` 英寸

字体、缩进和边距建议使用 `pt`，这样打印结果更接近预期。

| 字号 | 磅值 | 字号 | 磅值 |
| :--- | :--- | :--- | :--- |
| 初号 | 42 | 小三 | 15 |
| 小初 | 36 | 四号 | 14 |
| 一号 | 26 | 小四 | 12 |
| 小一 | 24 | 五号 | 10.5 |
| 二号 | 22 | 小五 | 9 |
| 小二 | 18 | 六号 | 7.5 |
| 三号 | 16 |  |  |

### 图片使用 Base64

模板不能引用外部图片路径。Logo、示意图都要转成 Base64 后写入 HTML。

- 单张图片建议不超过 300KB
- 可使用 [在线图片转 Base64 工具](https://www.sojson.com/image2base64.html)

```html
<img src="data:image/jpeg;base64,/9j/4QMZR..." alt="示意图" />
```

### 慎用 & 转义字符

Freemarker 可能把 `&nbsp;` 这类写法误判为变量。需要空格或特殊字符时，优先使用十进制编码。

| 字符 | 推荐写法 | 避免写法 |
| :--- | :--- | :--- |
| 空格 | `&#160;` | `&nbsp;` |
| `<` | `&#60;` | 直接写 `<` 充当正文 |
| `>` | `&#62;` | 直接写 `>` 充当正文 |
| `&` | `&#38;` | `&amp;` 以外的随意拼接 |

## 样式与布局

### 纸张与页边距

```css
/* A4 纵向 */
@page { size: A4; margin: 2.54cm 3.18cm; }

/* A3 横向 */
@page { size: A3 landscape; margin: 2.54cm 3.28cm; }
```

### 页眉与页码

```css
@page {
    size: A4;
    margin: 2.54cm 3.18cm;
    @bottom-center { content: "第 " counter(page) " 页"; font-family: SimHei; }
    @top-right { content: "No.${FK_ID}"; }
}
```

![页码和页眉效果](../images/打印模板/pdf模板/图片0.png)

更多页眉页脚位置可以参考下图：

![页眉页脚位置示意](../images/打印模板/pdf模板/图片1.jpg)

### 长文本换行

英文、数字或长链接可能撑破单元格。

![超长文本未换行](../images/打印模板/pdf模板/图片2.jpg)

```css
body {
    word-wrap: break-word;
    word-break: break-all;
}
```

![换行处理后的效果](../images/打印模板/pdf模板/图片3.jpg)

### 表格跨页

避免一行被拆到两页：

```css
tr {
    page-break-inside: avoid;
    page-break-after: auto;
}
```

### 可视化辅助排版

如果不熟悉手写 HTML，可以先用 [UEditor 在线编辑器](https://ueditor.baidu.com/website/onlinedemo.html) 排出表格，再切换到源码模式，把 HTML 复制到模板 `body` 中。复制后仍要按本章规范补上字体、页边距和变量。

![使用 UEditor 可视化编辑](../images/打印模板/pdf模板/图片4.jpg)

![复制 HTML 源码](../images/打印模板/pdf模板/图片5.jpg)

首页也提供了 [HTML 生成器](https://udify.app/chat/0KqdE7UhQceLvA2q)，适合先生成一版草稿，再按本规范手工修正。

## 最小可用模板

下面是一份可以继续扩展的骨架：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8" />
    <title>打印模板</title>
    <style type="text/css">
        @page { size: A4; margin: 2.54cm 3.18cm; }
        body { font-family: SimHei; word-wrap: break-word; word-break: break-all; }
        table { width: 100%; border-collapse: collapse; }
        td { border: 1px solid #333; padding: 6pt; }
        tr { page-break-inside: avoid; }
    </style>
</head>
<body>
    <h2 style="text-align:center;">文档书写表单</h2>
    <table>
        <tr>
            <td>姓名</td>
            <td>${XM}</td>
            <td>学号</td>
            <td>${XH}</td>
        </tr>
        <tr>
            <td>申请日期</td>
            <td>${SQRQ}</td>
            <td>申请编号</td>
            <td>${FK_ID}</td>
        </tr>
    </table>
</body>
</html>
```

把其中的 `${XM}`、`${XH}`、`${SQRQ}` 换成你表单里的真实 ID 即可。

## Freemarker 变量

动态内容使用 `${变量名}` 占位。变量名来自表单控件 ID，或系统预置字段。

### 基础字段

- 普通字段：`${XM}`，表示输出 ID 为 `XM` 的值
- 申请编号：`${FK_ID}`，系统自带
- 下拉或联想字段：
  - `${BM}` 输出选项值
  - `${BM_TEXT}` 输出选项显示文本

### 日期格式化

日期默认输出 `yyyy-MM-dd`。需要其他格式时，在字段后追加格式后缀。

| 写法 | 效果示例 |
| :--- | :--- |
| `${DATE_yyyy}` | 2025 |
| `${DATE_mm_CN}` | 十二 |
| `${DATE_yyyy_CN}` | 二〇二五 |

### 明细表循环

数据表格可用 `<#list>` 逐行输出。`grid_0` 需替换成实际表格 ID。

```html
<#list grid_0 as item>
    <tr>
        <td>${item.XH}</td>
        <td>${item.XM}</td>
    </tr>
</#list>
```

### 审批历史循环

```html
<#list APPROVE_HISTORY as history>
    <tr>
        <td>${history.approve_name}</td>
        <td>${history.approve_person}</td>
        <td>${history.approve_opinion}</td>
        <td>${history.approve_result}</td>
        <td>${history.approve_date}</td>
    </tr>
</#list>
```

### 指定节点的最后一次办理信息

适合在固定位置输出某个环节的签字：

- 办理人：`${节点名称_LAST.approve_person}`
- 办理意见：`${节点名称_LAST.approve_opinion}`
- 手写签名：`${节点名称_LAST.SIGNATURE_SRC}`

节点名称必须与流程设计器中的名称一致。

### 系统预置变量

| 变量名 | 说明 |
| :--- | :--- |
| `${CURRENT_USER_NAME}` | 当前打印操作人姓名 |
| `${CREATE_USER_NAME}` | 表单发起人姓名 |
| `${SYSDATE}` | 当前系统日期 |
| `${START_DATE}` | 申请发起日期 |

### 其他常用写法

输出上传的图片附件：

```html
<img style="height:180px;width:120px" src="${uploader_0}" alt="附件图片" />
```

日期加 5 天：

```html
${(国际处审批_LAST.approve_date?date?long + 5 * 86400000)?number_to_date?string.iso}
```

## 保存与上传

1. 确认文件编码为 UTF-8。
2. 将后缀改为 `.ftl`。
3. 按 [上传打印模板](上传打印模板.md) 上传。若界面区分模板类型，选择 PDF 对应类型。
4. 用一条测试申请导出 PDF，逐项核对中文、表格、页码和审批意见。

## 参考资源

- [Freemarker 指令参考](http://freemarker.foofun.cn/ref_directive_if.html)
- [示例模板：境外专家短期来访审批表.ftl]({{ '/assets/resources/expert-approval.ftl' | relative_url }})
- [上传打印模板](上传打印模板.md)
