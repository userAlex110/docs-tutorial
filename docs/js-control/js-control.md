---
title: 显隐脚本说明
parent: 表单控制显隐
nav_order: 1
---

# 显隐脚本说明
{: .no_toc }

本页补充 [表单控制显隐](../004表单控制显隐.md) 中的脚本写法。默认读者已经完成 `div` 包裹，并且表单可以正常打开。

## 目录
{: .no_toc .text-delta }

1. TOC
{:toc}

## 脚本放在哪里

把代码写在表单的 **onload** 事件中。用户打开申请页、待办页或查看页时，这段脚本都会执行，因此必须覆盖所有角色分支，不能只写审核员甲的情况。

系统页面已经引入 jQuery，因此可以直接使用 `$("#SHYJ").show()` 这类写法。

## 读取当前节点

```javascript
var nodeName = Util.getActinstName();
```

`Util.getActinstName()` 返回当前流程节点名称。申请人填写时，通常不会等于“审核员甲”或“审核员乙”，所以示例把这种情况放到 `else` 分支，恢复全部显示。

{: .important }
比较时使用全等 `===`，并且字符串必须与流程设计器中的节点名称完全一致。节点若叫“审核人甲”，脚本里就不能写成“审核员甲”。

## 按角色显示

```javascript
var nodeName = Util.getActinstName();

if (nodeName === "审核员甲") {
    $("#SHYJ").show();
    $("#SHYY").hide();
} else if (nodeName === "审核员乙") {
    $("#SHYJ").hide();
    $("#SHYY").show();
} else {
    $("#SHYJ").show();
    $("#SHYY").show();
}
```

建议始终保留 `else`。否则某个未考虑到的节点打开表单时，页面可能停留在上一次隐藏后的状态。

## 按字段值显示

如果要根据某个控件的值决定是否显示另一块区域，可以读取字段后再判断。下面假设选择控件 ID 为 `SQLX`，值为 `特殊申请` 时显示 `TSXX`：

```javascript
function toggleByType() {
    var value = $("#SQLX").val();
    if (value === "特殊申请") {
        $("#TSXX").show();
    } else {
        $("#TSXX").hide();
        $("#TSXX").find("input, textarea, select").val("");
    }
}

toggleByType();
$("#SQLX").on("change", toggleByType);
```

这类场景除了 `onload` 里执行一次，还要监听字段变化，否则申请人改选项后页面不会更新。

## 隐藏时清空数据

隐藏不会自动清空字段。如果业务要求“看不见的内容也不提交旧值”，在隐藏后清空该区域内的输入：

```javascript
function hideAndClear(selector) {
    $(selector).hide();
    $(selector).find("input, textarea, select").val("");
}
```

清空前先确认这些字段对当前角色确实不需要。审批意见被误清空后，办理人需要重新填写。

## 调试方法

1. 在脚本中临时加入 `console.log(Util.getActinstName());`，确认当前节点名称。
2. 在 Console 中执行 `$("#SHYJ").length`，结果为 `0` 表示页面上找不到这个 ID。
3. 执行 `$("#SHYJ").hide()`，如果区域立刻消失，说明包裹成功，问题更可能出在角色判断。
4. 修改脚本后必须保存表单，并重新打开申请页，旧页面不会自动加载新脚本。

## 编写时注意

- ID 区分大小写，`#SHYJ` 和 `#shyj` 不是同一个元素。
- 不要把脚本写进 `beforeSubmit` 才做首次显隐，用户打开页面时会先看到不该看的内容。
- 一个页面里的显隐规则尽量集中在 `onload`，避免多处脚本互相覆盖。
