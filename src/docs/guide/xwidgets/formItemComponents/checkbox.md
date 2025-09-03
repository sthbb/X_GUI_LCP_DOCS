# 复选框

## 基本用法

```json
{
  "ctype": "c-page",
  "body": [
    {
      "ctype": "tpl",
      "tpl": "基本用法："
    },
    {
      "ctype": "c-checkboxs",
      "name": "checkBox1",
      "labelField": "label",
      "valueField": "value",
      "options": [
        {
          "label": "TARGET_Label",
          "value": "a"
        },
        {
          "label": "SUPER_Label",
          "value": "b"
        },
        {
          "label": "TARGET_Label",
          "value": "c"
        },
        {
          "label": "SUPER_Label",
          "value": "d"
        }
      ]
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "显示全选："
    },
    {
      "ctype": "c-checkboxs",
      "name": "checkBox1",
      "labelField": "label",
      "valueField": "value",
      "checkAll": true,
      "options": [
        {
          "label": "TARGET_Label",
          "value": "a"
        },
        {
          "label": "SUPER_Label",
          "value": "b"
        },
        {
          "label": "TARGET_Label",
          "value": "c"
        },
        {
          "label": "SUPER_Label",
          "value": "d"
        }
      ]
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "按钮模式："
    },
    {
      "ctype": "c-checkboxs",
      "name": "checkBox1",
      "labelField": "label",
      "valueField": "value",
      "optionType": "button",
      "options": [
        {
          "label": "TARGET_Label",
          "value": "a"
        },
        {
          "label": "SUPER_Label",
          "value": "b"
        },
        {
          "label": "TARGET_Label",
          "value": "c"
        },
        {
          "label": "SUPER_Label",
          "value": "d"
        }
      ]
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "按列显示："
    },
    {
      "ctype": "c-checkboxs",
      "name": "checkBox1",
      "labelField": "label",
      "valueField": "value",
      "columnsCount": 3,
      "options": [
        {
          "label": "复选框一",
          "value": "a"
        },
        {
          "label": "复选框二",
          "value": "b"
        },
        {
          "label": "复选框三",
          "value": "e"
        },
        {
          "label": "复选框四",
          "value": "f"
        },
        {
          "label": "复选框五",
          "value": "g"
        },
        {
          "label": "TARGET_Label",
          "value": "c"
        },
        {
          "label": "SUPER_Label",
          "value": "d"
        }
      ]
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "展示多行："
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "分组显示："
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "自定义选项渲染："
    },
    {
      "ctype": "c-divider"
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/formitem/checkbox/src/CCheckbox.md{2-} -->
