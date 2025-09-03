# Switch 开关

## 基本用法

```json
{
  "ctype": "c-page",
  "body": [
    {
      "ctype": "tpl",
      "tpl": "<b>Switch开关<b>"
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "<b>基本用法<b>"
    },
    {
      "ctype": "c-switch",
      "name": "switch",
      "option": "开关说明"
    },
    {
      "ctype": "tpl",
      "tpl": "${switch}"
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "<b>配置真假值<b>"
    },
    {
      "ctype": "c-switch",
      "name": "switch1",
      "trueValue": 1,
      "falseValue": 0
    },
    {
      "ctype": "tpl",
      "tpl": "${switch1}"
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "<b>配置开启和关闭状态的文本<b>"
    },
    {
      "ctype": "c-switch",
      "name": "switch2",
      "onText": "已开启飞行模式",
      "offText": "已关闭飞行模式"
    },
    {
      "ctype": "c-divider"
    },
    {
      "ctype": "tpl",
      "tpl": "<b>禁用状态<b>"
    },
    {
      "ctype": "c-switch",
      "name": "switch3",
      "disabled": true
    },
    {
      "ctype": "c-switch",
      "name": "switch3"
    },
    {
      "ctype": "tpl",
      "tpl": "<b>不同尺寸<b>"
    },
    {
      "ctype": "c-switch",
      "name": "switch4",
      "size": "medium"
    },
    {
      "ctype": "c-switch",
      "name": "switch5",
      "size": "small"
    },
    {
      "ctype": "c-switch",
      "name": "switch6",
      "size": "mini"
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/switch/src/CSwitch.md{2-} -->
