# Dialog 对话框

## 基本用法

```json
"events": {
                          "rowdbclick": {
                            "actions": [
                              {
                                "actionType": "dialog",
                                "dialog": {
                                  "title": "test",
                                  "body": {
                                    "ctype": "tpl",
                                    "tpl": "test"
                                  }
                                }
                              },
                              {
                                "actionType": "toast",
                                "args": "666"
                              },
                              {
                                "actionType": "toast",
                                "args": "888"
                              }
                            ]
                          }

                        }
```

<!-- @include: ../../../componentsDoc/dialog/src/CDialog.md{2-} -->
