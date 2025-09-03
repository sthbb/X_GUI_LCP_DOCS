# 时间选择器

## 基本用法

```json
{
  "ctype": "c-datetime-select",
  "label": "frm_item_strip_original_dateRange",
  "name": "dateTimeRange",
  "shortcuts": [
    {
      "text": "前一个月",
      "value": [
        "${DATETOSTR(NOW(), 'YYYY-MM-DD HH:mm:ss')}",
        "${DATETOSTR(NOW(), 'YYYY-MM-DD HH:mm:ss')}"
      ]
    },
    {
      "text": "上周",
      "value": ["2023-11-03 15:00:00", "2023-11-13 15:00:00"]
    }
  ]
}
```

<!-- @include: ../../../componentsDoc/formitem/date/src/CDateTimeSelect.md{2-} -->
