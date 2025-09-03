# 文件导出

## 基本用法

```json
{
  "id": "outputFile",
  "name": "outputFile",
  "ctype": "c-output-file",
  "label": "tb_specife_export",
  "mapField": {
    "RECIPE_ID": "配方编号",
    "PARA_ID": "参数编号",
    "PARA_NAME": "参数名称",
    "PARA_ATTR": "参数属性",
    "PARA_MODE": "参数模式",
    "TARGET": "目标值",
    "LOWER_LIMIT": "参数下限",
    "UPPER_LIMIT": "参数上限",
    "MODEL_ID": "设备型号",
    "EQP_ID": "设备编号",
    "RECIPE_VER": "配方版本",
    "PROD_TYPE": "产品型号",
    "PARA_GROUP": "参数组",
    "PARA_TYPE": "参数类型",
    "PARA_UNITS": "参数单位",
    "UPDATE_USER": "更新用户",
    "UPDATE_TIME": "更新时间"
  },
  "dataSource": {
    "ctype": "api",
    "atype": "restful",
    "method": "post",
    "reqData": {
      "EQP_TYPE": "${EQP_TYPE}",
      "MODEL_ID": "${MODEL_ID}",
      "EQP_ID": "${EQP_ID}",
      "PROD_TYPE": "${PROD_TYPE}",
      "RECIPE_ID": "${RECIPE_ID}",
      "PARA_TYPE": "",
      "PARA_GROUP": "${PARA_GROUP}",
      "PARA_ID": "${PARA_ID}"
    },
    "url": "/api/EqpManagement/GetAllEqpParamScale"
  }
}
```

<!-- @include: ../../../componentsDoc/formitem/outputfile/src/COutputFile.md{2-} -->
