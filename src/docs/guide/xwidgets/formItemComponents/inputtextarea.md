# 富文本

## 基本用法

```json
{
  "ctype": "c-input-textarea",
  "name": "ROOT_CAUSE",
  "label": "tb_unlock_reason",
  "rules": [
    {
      "required": true,
      "message": "alert_lock_input_reason",
      "trigger": "change"
    }
  ],
  "autosize": {
    "minRows": 3,
    "maxRows": 6
  }
}
```

<!-- @include: ../../../componentsDoc/formitem/inputtextarea/src/CinputTextarea.md{2-} -->
