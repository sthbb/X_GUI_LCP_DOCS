# Tabs 选项卡

选项卡容器组件

## 基本用法

```json
{
  "ctype": "c-page",
  "body": [
    {
      "ctype": "c-tabs",
      "activeKey": 1,
      "defaultKey": 2,
      "draggable": true,
      "showTip": true,
      "showTipClassName": "popClass",
      "tabsMode": "line",
      "editable": true,
      "closable": true,
      "tabs": [
        {
          "title": "Tab 1",
          "tab": "Content 1",
          "iconPosition": "right",
          "icon": "edit"
        },
        {
          "title": "Tab 2",
          "tab": "Content 2",
          "icon": "edit"
        },
        {
          "title": "Tab 3",
          "tab": "Content 3"
        },
        {
          "title": "Tab 4",
          "tab": "Content 4"
        },
        {
          "title": "Tab 5",
          "tab": "Content 5"
        }
      ],
      "style": {
        "padding": "20px",
        "border": "1px solid red",
        "margin": "20px"
      }
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/nTabs/src/CTabs.md{2-} -->
