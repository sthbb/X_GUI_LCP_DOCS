# 单选框

## 基本用法

```json
{
  "ctype": "c-radio",
  "name": "IS_DUMMY",
  "optionType": "button",
  "label": "tb_menu_Dum/Seaon",
  "options": [
    {
      "label": "Dummy",
      "value": true
    },
    {
      "label": "Season",
      "value": false
    }
  ],
  "rules": [
    {
      "required": true,
      "message": "Please input Activity name",
      "trigger": "change"
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/radio/src/CRadio.md{2-} -->
