# 穿梭框

## 基本用法

```json
{
  "ctype": "c-page",
  "body": [
    {
      "ctype": "c-transfer",
      "filterable": true,
      "filterPlaceholder": "请输入33",
      "titles": ["左边", "右边"],
      "buttonTexts": ["向左", "向右"],
      "format": {
        "noChecked": "${total}",
        "hasChecked": "${checked}/${total}"
      },
      "leftDefaultChecked": [1, 2],
      "rightDefaultChecked": [2, 3],
      "data": [
        { "value": 1, "desc": "Option1" },
        { "value": 2, "desc": "Option2" },
        { "value": 3, "desc": "Option3" },
        { "value": 4, "desc": "Option4" },
        { "value": 5, "desc": "Option5" },
        { "value": 6, "desc": "Option6" },
        { "value": 7, "desc": "Option7" },
        { "value": 8, "desc": "Option8" },
        { "value": 9, "desc": "Option9" },
        { "value": 10, "desc": "Option10" },
        { "value": 11, "desc": "Option11" },
        { "value": 12, "desc": "Option12" },
        { "value": 13, "desc": "Option13" },
        { "value": 14, "desc": "Option14" },
        { "value": 15, "desc": "Option15" },
        { "value": 16, "desc": "Option16" },
        { "value": 17, "desc": "Option17" }
      ],
      "targetOrder": "unshift",
      "propsAlias": {
        "key": "value",
        "label": "desc"
      }
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/transfer/src/CTransfer.md{2-} -->
