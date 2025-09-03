# 下拉框

## 基本用法

```json
{
  "ctype": "c-input-select",
  "label": "tb_eqp_type_kind",
  "name": "EQP_TYPE",
  "defaultValue": "${route.query.test}",
  "rules": [
    {
      "required": true,
      "message": "Please input Activity name",
      "trigger": "blur",
      "disabled": "${ISEMPTY(EQP_TYPE)}"
    }
  ],
  "clearable": true,
  "labelField": "ENUM_VAL",
  "valueField": "ENUM_VAL",
  "events": {
    "change": {
      "actions": [
        {
          "ctype": "c-action",
          "actionType": "ajax",
          "api": {
            "atype": "restful",
            "url": "/api/EqpManagement/GetAllEqpModel"
          }
        }
      ]
    }
  },
  "dataSource": {
    "ctype": "api",
    "atype": "restful",
    "init": true,
    "sendOn": false,
    "repFormat": {
      "list": "${list}"
    },
    "url": "/api/EqpManagement/GetAllEqpStation"
  }
}
```

<!-- @include: ../../../componentsDoc/formitem/inputselect/src/CInputselect.md{2-} -->
